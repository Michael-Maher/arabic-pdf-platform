'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Card, CardContent } from '@/components/ui/card'
import { Upload, File, X, CheckCircle } from 'lucide-react'
import { formatFileSize } from '@/lib/utils'

interface FileUploadProps {
  accept?: Record<string, string[]>
  maxSize?: number
  maxFiles?: number
  onFilesSelected: (files: File[]) => void
  disabled?: boolean
}

interface UploadedFile {
  file: File
  progress: number
  status: 'uploading' | 'success' | 'error'
}

export default function FileUpload({
  accept = { 'application/pdf': ['.pdf'] },
  maxSize = 50 * 1024 * 1024, // 50MB
  maxFiles = 5,
  onFilesSelected,
  disabled = false
}: FileUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (disabled) return

    const newFiles = acceptedFiles.map(file => ({
      file,
      progress: 0,
      status: 'uploading' as const
    }))

    setUploadedFiles(prev => [...prev, ...newFiles])

    // Simulate upload progress
    newFiles.forEach((uploadFile, index) => {
      const interval = setInterval(() => {
        setUploadedFiles(prev =>
          prev.map(f =>
            f.file === uploadFile.file
              ? { ...f, progress: Math.min(f.progress + 10, 100) }
              : f
          )
        )
      }, 100)

      setTimeout(() => {
        clearInterval(interval)
        setUploadedFiles(prev =>
          prev.map(f =>
            f.file === uploadFile.file
              ? { ...f, progress: 100, status: 'success' }
              : f
          )
        )
      }, 1000)
    })

    onFilesSelected(acceptedFiles)
  }, [onFilesSelected, disabled])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxSize,
    maxFiles,
    disabled
  })

  const removeFile = (fileToRemove: File) => {
    setUploadedFiles(prev => prev.filter(f => f.file !== fileToRemove))
  }

  return (
    <div className="w-full">
      {/* Upload Area */}
      <Card
        {...getRootProps()}
        className={`
          border-2 border-dashed cursor-pointer transition-colors
          ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-blue-400'}
        `}
      >
        <CardContent className="flex flex-col items-center justify-center py-12 px-6 text-center">
          <input {...getInputProps()} />
          <Upload className={`w-12 h-12 mb-4 ${isDragActive ? 'text-blue-500' : 'text-gray-400'}`} />

          {isDragActive ? (
            <p className="text-lg text-blue-600 mb-2">أفلت الملفات هنا...</p>
          ) : (
            <>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                اسحب وأفلت ملفاتك هنا
              </h3>
              <p className="text-gray-500 mb-4">
                أو اضغط لتصفح الملفات
              </p>
            </>
          )}

          <Button disabled={disabled} type="button">
            اختر الملفات
          </Button>

          <div className="mt-4 text-sm text-gray-500">
            <p>الحد الأقصى: {formatFileSize(maxSize)} لكل ملف</p>
            <p>أنواع الملفات المدعومة: PDF</p>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="mt-6 space-y-3">
          <h4 className="font-semibold text-gray-900">الملفات المرفوعة:</h4>
          {uploadedFiles.map((uploadFile, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="flex-shrink-0">
                  {uploadFile.status === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <File className="w-5 h-5 text-gray-400" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {uploadFile.file.name}
                    </p>
                    <span className="text-sm text-gray-500">
                      {formatFileSize(uploadFile.file.size)}
                    </span>
                  </div>

                  {uploadFile.status === 'uploading' && (
                    <Progress value={uploadFile.progress} className="w-full" />
                  )}

                  {uploadFile.status === 'success' && (
                    <p className="text-sm text-green-600">تم الرفع بنجاح</p>
                  )}

                  {uploadFile.status === 'error' && (
                    <p className="text-sm text-red-600">فشل في رفع الملف</p>
                  )}
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(uploadFile.file)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}