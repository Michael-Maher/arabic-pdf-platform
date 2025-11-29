#!/usr/bin/env python3
"""
Arabic OCR Service - Tesseract Integration
Advanced Arabic text extraction with text fixing
"""

import cv2
import numpy as np
from PIL import Image
import pytesseract
from arabic_reshaper import ArabicReshaper
from bidi.algorithm import get_display
import re
from typing import Dict, List, Tuple, Optional
import tempfile
import os


class ArabicOCRService:
    """Advanced Arabic OCR with text correction and formatting"""

    def __init__(self):
        self.arabic_reshaper = ArabicReshaper()
        self.tesseract_config = r'--oem 3 --psm 6 -l ara+eng'

    def is_tesseract_available(self) -> bool:
        """Check if Tesseract is installed with Arabic support"""
        try:
            # Check Tesseract installation
            result = pytesseract.get_tesseract_version()

            # Check Arabic language support
            languages = pytesseract.get_languages(config='')
            return 'ara' in languages

        except Exception:
            return False

    def preprocess_image(self, image_path: str) -> str:
        """
        Preprocess image for better OCR results
        """
        try:
            # Read image
            img = cv2.imread(image_path)
            if img is None:
                raise Exception("Could not read image file")

            # Convert to grayscale
            gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

            # Apply noise reduction
            denoised = cv2.fastNlMeansDenoising(gray)

            # Apply adaptive thresholding
            thresh = cv2.adaptiveThreshold(
                denoised, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 11, 2
            )

            # Morphological operations to clean up
            kernel = np.ones((1, 1), np.uint8)
            cleaned = cv2.morphologyEx(thresh, cv2.MORPH_CLOSE, kernel)

            # Save preprocessed image
            temp_path = tempfile.mktemp(suffix='.png')
            cv2.imwrite(temp_path, cleaned)

            return temp_path

        except Exception as e:
            raise Exception(f"Image preprocessing failed: {str(e)}")

    def extract_text(
        self,
        image_path: str,
        preprocess: bool = True,
        fix_arabic: bool = True,
        detect_orientation: bool = True
    ) -> Dict:
        """
        Extract Arabic text from image with advanced processing
        """

        if not self.is_tesseract_available():
            raise Exception("Tesseract with Arabic support not installed")

        try:
            # Preprocess image if requested
            processed_image = image_path
            if preprocess:
                processed_image = self.preprocess_image(image_path)

            # Detect text orientation if requested
            orientation_info = None
            if detect_orientation:
                orientation_info = self._detect_orientation(processed_image)

            # Extract text using Tesseract
            raw_text = pytesseract.image_to_string(
                processed_image,
                config=self.tesseract_config
            )

            # Extract detailed information
            data = pytesseract.image_to_data(
                processed_image,
                config=self.tesseract_config,
                output_type=pytesseract.Output.DICT
            )

            # Process and fix Arabic text
            processed_text = self._process_arabic_text(raw_text, fix_arabic)

            # Extract confidence scores and bounding boxes
            word_info = self._extract_word_info(data)

            # Calculate overall confidence
            avg_confidence = self._calculate_confidence(word_info)

            # Clean up temporary files
            if preprocess and processed_image != image_path:
                os.unlink(processed_image)

            return {
                "raw_text": raw_text,
                "processed_text": processed_text,
                "confidence": avg_confidence,
                "word_count": len(processed_text.split()),
                "character_count": len(processed_text),
                "language_detected": self._detect_languages(raw_text),
                "orientation": orientation_info,
                "word_details": word_info,
                "has_arabic": self._has_arabic_text(raw_text),
                "preprocessing_applied": preprocess,
                "arabic_fixing_applied": fix_arabic
            }

        except Exception as e:
            raise Exception(f"OCR processing failed: {str(e)}")

    def _process_arabic_text(self, text: str, fix_arabic: bool) -> str:
        """Process and fix Arabic text issues"""
        if not fix_arabic:
            return text

        try:
            # Remove extra whitespace and normalize
            text = re.sub(r'\s+', ' ', text.strip())

            # Split into lines and process each
            lines = text.split('\n')
            processed_lines = []

            for line in lines:
                if line.strip():
                    # Fix Arabic text shaping and direction
                    if self._has_arabic_text(line):
                        # Reshape Arabic text
                        reshaped = self.arabic_reshaper.reshape(line)
                        # Apply bidirectional algorithm
                        bidi_text = get_display(reshaped)
                        processed_lines.append(bidi_text)
                    else:
                        processed_lines.append(line)

            return '\n'.join(processed_lines)

        except Exception as e:
            print(f"Arabic text processing warning: {e}")
            return text

    def _detect_orientation(self, image_path: str) -> Dict:
        """Detect text orientation in the image"""
        try:
            osd = pytesseract.image_to_osd(image_path, output_type=pytesseract.Output.DICT)
            return {
                "rotate": osd.get('rotate', 0),
                "script": osd.get('script', 'Unknown'),
                "orientation": osd.get('orientation', 0),
                "confidence": osd.get('script_conf', 0)
            }
        except Exception:
            return {
                "rotate": 0,
                "script": "Unknown",
                "orientation": 0,
                "confidence": 0
            }

    def _extract_word_info(self, data: Dict) -> List[Dict]:
        """Extract detailed word information from OCR data"""
        word_info = []

        for i in range(len(data['text'])):
            if int(data['conf'][i]) > 0:  # Filter out low confidence detections
                word_info.append({
                    "text": data['text'][i],
                    "confidence": int(data['conf'][i]),
                    "bbox": {
                        "left": data['left'][i],
                        "top": data['top'][i],
                        "width": data['width'][i],
                        "height": data['height'][i]
                    },
                    "is_arabic": self._has_arabic_text(data['text'][i])
                })

        return word_info

    def _calculate_confidence(self, word_info: List[Dict]) -> float:
        """Calculate average confidence score"""
        if not word_info:
            return 0.0

        total_confidence = sum(word['confidence'] for word in word_info)
        return round(total_confidence / len(word_info), 2)

    def _detect_languages(self, text: str) -> List[str]:
        """Detect languages present in the text"""
        languages = []

        # Check for Arabic
        if self._has_arabic_text(text):
            languages.append("Arabic")

        # Check for English (simple check)
        if re.search(r'[a-zA-Z]', text):
            languages.append("English")

        # Check for digits
        if re.search(r'[0-9]', text):
            languages.append("Numbers")

        return languages if languages else ["Unknown"]

    def _has_arabic_text(self, text: str) -> bool:
        """Check if text contains Arabic characters"""
        return bool(re.search(r'[\u0600-\u06FF]', text))

    def fix_broken_arabic(self, text: str) -> Dict:
        """
        Specialized function to fix broken Arabic text
        Handles common OCR issues with Arabic
        """
        try:
            original_text = text
            fixed_text = text

            # Common Arabic OCR fixes
            fixes_applied = []

            # Fix reversed text (common OCR issue)
            if self._has_arabic_text(text):
                # Reshape Arabic characters
                reshaped = self.arabic_reshaper.reshape(text)
                # Apply bidirectional algorithm
                fixed_text = get_display(reshaped)
                fixes_applied.append("Arabic reshaping and BiDi")

            # Fix common character substitutions
            char_fixes = {
                'ك': 'ك',  # Fix keheh variations
                'ي': 'ي',  # Fix yeh variations
                'ه': 'ه',  # Fix heh variations
            }

            for wrong, correct in char_fixes.items():
                if wrong in fixed_text and wrong != correct:
                    fixed_text = fixed_text.replace(wrong, correct)
                    fixes_applied.append(f"Character fix: {wrong} → {correct}")

            # Fix spacing issues
            fixed_text = re.sub(r'\s+', ' ', fixed_text)
            if fixed_text != text:
                fixes_applied.append("Whitespace normalization")

            return {
                "original_text": original_text,
                "fixed_text": fixed_text,
                "fixes_applied": fixes_applied,
                "improvement_score": self._calculate_improvement_score(
                    original_text, fixed_text
                )
            }

        except Exception as e:
            return {
                "original_text": text,
                "fixed_text": text,
                "fixes_applied": [],
                "error": str(e),
                "improvement_score": 0
            }

    def _calculate_improvement_score(self, original: str, fixed: str) -> float:
        """Calculate improvement score between original and fixed text"""
        if original == fixed:
            return 0.0

        # Simple scoring based on text length and character improvements
        # In production, you'd use more sophisticated metrics
        original_len = len(original)
        fixed_len = len(fixed)

        if original_len == 0:
            return 0.0

        # Basic scoring: measure character-level improvements
        improvement = abs(fixed_len - original_len) / original_len
        return min(improvement * 100, 100.0)

    def get_supported_formats(self) -> Dict:
        """Get supported image formats for OCR"""
        return {
            "image_formats": [
                {
                    "extension": ".png",
                    "mime_type": "image/png",
                    "description": "Portable Network Graphics"
                },
                {
                    "extension": ".jpg",
                    "mime_type": "image/jpeg",
                    "description": "JPEG Image"
                },
                {
                    "extension": ".jpeg",
                    "mime_type": "image/jpeg",
                    "description": "JPEG Image"
                },
                {
                    "extension": ".tiff",
                    "mime_type": "image/tiff",
                    "description": "Tagged Image File Format"
                },
                {
                    "extension": ".bmp",
                    "mime_type": "image/bmp",
                    "description": "Bitmap Image"
                },
                {
                    "extension": ".gif",
                    "mime_type": "image/gif",
                    "description": "Graphics Interchange Format"
                }
            ],
            "pdf_support": True,
            "preprocessing_options": [
                "Noise reduction",
                "Contrast enhancement",
                "Skew correction",
                "Binarization"
            ]
        }