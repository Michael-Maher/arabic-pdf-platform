#!/usr/bin/env python3
"""
Arabic PDF Platform - Backend API
FastAPI server for PDF processing with LibreOffice integration
"""

from fastapi import FastAPI, File, UploadFile, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import shutil
import subprocess
import os
import uuid
from pathlib import Path
import asyncio
from typing import Dict, List
import json
from datetime import datetime
import tempfile

app = FastAPI(
    title="Arabic PDF Platform API",
    description="Backend API for Arabic PDF processing with LibreOffice integration",
    version="1.0.0"
)

# CORS middleware for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configuration
UPLOAD_DIR = Path("uploads")
OUTPUT_DIR = Path("outputs")
TEMP_DIR = Path("temp")

# Create directories
for dir_path in [UPLOAD_DIR, OUTPUT_DIR, TEMP_DIR]:
    dir_path.mkdir(exist_ok=True)

# Job storage (in production, use Redis or database)
jobs: Dict[str, Dict] = {}

class LibreOfficeConverter:
    """LibreOffice headless converter for Arabic PDF processing"""

    @staticmethod
    def is_libreoffice_available() -> bool:
        """Check if LibreOffice is installed and available"""
        try:
            result = subprocess.run(
                ["libreoffice", "--version"],
                capture_output=True,
                text=True,
                timeout=10
            )
            return result.returncode == 0
        except (subprocess.TimeoutExpired, FileNotFoundError):
            return False

    @staticmethod
    def convert_pdf_to_docx(input_path: str, output_dir: str) -> str:
        """
        Convert PDF to DOCX using LibreOffice headless mode
        Preserves Arabic text order and RTL direction
        """
        try:
            # LibreOffice command for PDF to DOCX conversion
            cmd = [
                "libreoffice",
                "--headless",
                "--convert-to", "docx",
                "--outdir", output_dir,
                input_path
            ]

            # Set environment variables for better Arabic support
            env = os.environ.copy()
            env["LANG"] = "ar_SA.UTF-8"
            env["LC_ALL"] = "ar_SA.UTF-8"

            # Run conversion
            result = subprocess.run(
                cmd,
                capture_output=True,
                text=True,
                timeout=60,  # 60 second timeout
                env=env
            )

            if result.returncode != 0:
                raise Exception(f"LibreOffice conversion failed: {result.stderr}")

            # Find the generated DOCX file
            input_name = Path(input_path).stem
            output_file = os.path.join(output_dir, f"{input_name}.docx")

            if not os.path.exists(output_file):
                raise Exception("Converted file not found")

            return output_file

        except subprocess.TimeoutExpired:
            raise Exception("Conversion timeout - file may be too large or complex")
        except Exception as e:
            raise Exception(f"Conversion failed: {str(e)}")

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "Arabic PDF Platform API",
        "libreoffice_available": LibreOfficeConverter.is_libreoffice_available()
    }

@app.post("/api/convert/pdf-to-word")
async def convert_pdf_to_word(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...)
):
    """
    Upload PDF file and start conversion to Word format
    Returns job ID for tracking progress
    """

    # Validate file type
    if not file.content_type.startswith('application/pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")

    # Check LibreOffice availability
    if not LibreOfficeConverter.is_libreoffice_available():
        raise HTTPException(
            status_code=500,
            detail="LibreOffice not available. Please install LibreOffice for PDF conversion."
        )

    # Generate unique job ID
    job_id = str(uuid.uuid4())

    # Save uploaded file
    input_file_path = UPLOAD_DIR / f"{job_id}_{file.filename}"

    try:
        with open(input_file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")

    # Create job record
    jobs[job_id] = {
        "id": job_id,
        "status": "processing",
        "filename": file.filename,
        "input_path": str(input_file_path),
        "output_path": None,
        "created_at": datetime.now().isoformat(),
        "completed_at": None,
        "error": None,
        "progress": 0
    }

    # Start background conversion
    background_tasks.add_task(process_pdf_conversion, job_id)

    return {
        "job_id": job_id,
        "status": "processing",
        "filename": file.filename,
        "message": "PDF conversion started. Use job_id to check progress."
    }

async def process_pdf_conversion(job_id: str):
    """Background task to process PDF conversion"""

    try:
        job = jobs[job_id]
        job["progress"] = 10

        # Create output directory for this job
        job_output_dir = OUTPUT_DIR / job_id
        job_output_dir.mkdir(exist_ok=True)

        job["progress"] = 30

        # Convert PDF to DOCX
        output_file = LibreOfficeConverter.convert_pdf_to_docx(
            job["input_path"],
            str(job_output_dir)
        )

        job["progress"] = 90

        # Update job status
        job["status"] = "completed"
        job["output_path"] = output_file
        job["completed_at"] = datetime.now().isoformat()
        job["progress"] = 100

        # Clean up input file
        os.remove(job["input_path"])

    except Exception as e:
        # Update job with error
        job = jobs[job_id]
        job["status"] = "failed"
        job["error"] = str(e)
        job["completed_at"] = datetime.now().isoformat()

        # Clean up input file on error
        if os.path.exists(job["input_path"]):
            os.remove(job["input_path"])

@app.get("/api/jobs/{job_id}/status")
async def get_job_status(job_id: str):
    """Get job status and progress"""

    if job_id not in jobs:
        raise HTTPException(status_code=404, detail="Job not found")

    job = jobs[job_id]

    return {
        "id": job["id"],
        "status": job["status"],
        "filename": job["filename"],
        "progress": job["progress"],
        "created_at": job["created_at"],
        "completed_at": job["completed_at"],
        "error": job["error"]
    }

@app.get("/api/jobs/{job_id}/download")
async def download_converted_file(job_id: str):
    """Download the converted Word document"""

    if job_id not in jobs:
        raise HTTPException(status_code=404, detail="Job not found")

    job = jobs[job_id]

    if job["status"] != "completed":
        raise HTTPException(status_code=400, detail="Job not completed yet")

    if not job["output_path"] or not os.path.exists(job["output_path"]):
        raise HTTPException(status_code=404, detail="Converted file not found")

    # Get original filename and create DOCX name
    original_name = Path(job["filename"]).stem
    download_filename = f"{original_name}_converted.docx"

    return FileResponse(
        path=job["output_path"],
        filename=download_filename,
        media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    )

@app.get("/api/jobs")
async def list_jobs():
    """List all jobs (for dashboard)"""

    job_list = []
    for job in jobs.values():
        job_list.append({
            "id": job["id"],
            "filename": job["filename"],
            "status": job["status"],
            "progress": job["progress"],
            "created_at": job["created_at"],
            "error": job["error"]
        })

    # Sort by creation time (newest first)
    job_list.sort(key=lambda x: x["created_at"], reverse=True)

    return {"jobs": job_list}

@app.delete("/api/jobs/{job_id}")
async def delete_job(job_id: str):
    """Delete a job and cleanup files"""

    if job_id not in jobs:
        raise HTTPException(status_code=404, detail="Job not found")

    job = jobs[job_id]

    # Clean up files
    if job["output_path"] and os.path.exists(job["output_path"]):
        os.remove(job["output_path"])

    # Remove output directory
    job_output_dir = OUTPUT_DIR / job_id
    if job_output_dir.exists():
        shutil.rmtree(job_output_dir)

    # Remove job from memory
    del jobs[job_id]

    return {"message": "Job deleted successfully"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)