// Arabic PDF Platform - API Client
// Frontend client for communicating with FastAPI backend

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

export interface JobStatus {
  id: string
  status: 'processing' | 'completed' | 'failed'
  filename: string
  progress: number
  created_at: string
  completed_at?: string
  error?: string
}

export interface ConversionResult {
  job_id: string
  status: string
  filename: string
  message: string
}

export interface OCRResult {
  raw_text: string
  processed_text: string
  confidence: number
  word_count: number
  character_count: number
  language_detected: string[]
  has_arabic: boolean
  word_details: Array<{
    text: string
    confidence: number
    bbox: {
      left: number
      top: number
      width: number
      height: number
    }
    is_arabic: boolean
  }>
}

export interface ApiError {
  detail: string
}

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error: ApiError = await response.json()
      throw new Error(error.detail || `HTTP ${response.status}: ${response.statusText}`)
    }
    return response.json()
  }

  // PDF to Word Conversion
  async convertPdfToWord(file: File): Promise<ConversionResult> {
    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch(`${this.baseUrl}/convert/pdf-to-word`, {
      method: 'POST',
      body: formData,
    })

    return this.handleResponse<ConversionResult>(response)
  }

  // Job Status Tracking
  async getJobStatus(jobId: string): Promise<JobStatus> {
    const response = await fetch(`${this.baseUrl}/jobs/${jobId}/status`)
    return this.handleResponse<JobStatus>(response)
  }

  // Download Converted File
  async downloadConvertedFile(jobId: string): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/jobs/${jobId}/download`)

    if (!response.ok) {
      const error: ApiError = await response.json()
      throw new Error(error.detail || `Download failed: ${response.statusText}`)
    }

    return response.blob()
  }

  // OCR Text Extraction
  async extractText(file: File, options?: {
    preprocess?: boolean
    fix_arabic?: boolean
    detect_orientation?: boolean
  }): Promise<OCRResult> {
    const formData = new FormData()
    formData.append('file', file)

    // Add options as form fields
    if (options) {
      Object.entries(options).forEach(([key, value]) => {
        formData.append(key, value.toString())
      })
    }

    const response = await fetch(`${this.baseUrl}/ocr/extract-text`, {
      method: 'POST',
      body: formData,
    })

    return this.handleResponse<OCRResult>(response)
  }

  // Fix Broken Arabic Text
  async fixBrokenArabicText(text: string): Promise<{
    original_text: string
    fixed_text: string
    fixes_applied: string[]
    improvement_score: number
  }> {
    const response = await fetch(`${this.baseUrl}/ocr/fix-broken-text`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    })

    return this.handleResponse(response)
  }

  // List All Jobs (for dashboard)
  async listJobs(): Promise<{ jobs: JobStatus[] }> {
    const response = await fetch(`${this.baseUrl}/jobs`)
    return this.handleResponse(response)
  }

  // Delete Job
  async deleteJob(jobId: string): Promise<{ message: string }> {
    const response = await fetch(`${this.baseUrl}/jobs/${jobId}`, {
      method: 'DELETE',
    })

    return this.handleResponse(response)
  }

  // Health Check
  async healthCheck(): Promise<{
    status: string
    service: string
    libreoffice_available: boolean
  }> {
    const response = await fetch(`${this.baseUrl.replace('/api', '')}`)
    return this.handleResponse(response)
  }

  // Poll Job Status (utility function)
  async pollJobStatus(
    jobId: string,
    onProgress?: (status: JobStatus) => void,
    pollInterval: number = 2000
  ): Promise<JobStatus> {
    return new Promise((resolve, reject) => {
      const poll = async () => {
        try {
          const status = await this.getJobStatus(jobId)

          if (onProgress) {
            onProgress(status)
          }

          if (status.status === 'completed') {
            resolve(status)
          } else if (status.status === 'failed') {
            reject(new Error(status.error || 'Job failed'))
          } else {
            // Continue polling
            setTimeout(poll, pollInterval)
          }
        } catch (error) {
          reject(error)
        }
      }

      poll()
    })
  }

  // Download File with Proper Filename
  async downloadFileWithName(jobId: string, originalFilename: string): Promise<void> {
    try {
      const blob = await this.downloadConvertedFile(jobId)

      // Create download link
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url

      // Generate proper filename
      const baseName = originalFilename.replace(/\.[^/.]+$/, "")
      link.download = `${baseName}_converted.docx`

      // Trigger download
      link.style.display = 'none'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      // Clean up
      URL.revokeObjectURL(url)

    } catch (error) {
      throw new Error(`Download failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }
}

// Export singleton instance
export const apiClient = new ApiClient()

// Export individual functions for convenience
export const {
  convertPdfToWord,
  getJobStatus,
  downloadConvertedFile,
  extractText,
  fixBrokenArabicText,
  listJobs,
  deleteJob,
  healthCheck,
  pollJobStatus,
  downloadFileWithName
} = apiClient