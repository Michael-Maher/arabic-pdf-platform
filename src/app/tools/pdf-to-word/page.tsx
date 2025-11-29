'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import FileUpload from '@/components/FileUpload'
import { Download, FileText, ArrowRight } from 'lucide-react'
import { apiClient } from '@/lib/api'

interface ProcessedFile {
  originalName: string
  jobId: string
  downloadName: string
  isDemo?: boolean
}

export default function PdfToWordPage() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [processedFiles, setProcessedFiles] = useState<ProcessedFile[]>([])

  const handleFilesSelected = (files: File[]) => {
    setSelectedFiles(files)
  }

  const handleConvert = async () => {
    if (selectedFiles.length === 0) return

    setIsProcessing(true)
    setProcessedFiles([])

    try {
      // Check if we're in demo mode (backend not available)
      const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'

      if (demoMode) {
        // Demo mode: simulate conversion
        alert('📢 وضع التجربة: الخادم الخلفي غير متصل حالياً. سيتم محاكاة التحويل.')

        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 3000))

        // Add simulated results
        for (const file of selectedFiles) {
          setProcessedFiles(prev => [...prev, {
            originalName: file.name,
            jobId: `demo-${Date.now()}`,
            downloadName: file.name.replace('.pdf', '.docx'),
            isDemo: true
          }])
        }

        return
      }

      // Real API mode
      for (const file of selectedFiles) {
        try {
          // Check if backend is available
          await apiClient.healthCheck()

          // Start conversion
          const result = await apiClient.convertPdfToWord(file)

          // Poll for completion
          await apiClient.pollJobStatus(
            result.job_id,
            (status) => {
              console.log(`Progress: ${status.progress}%`)
            }
          )

          // Add to processed files list
          setProcessedFiles(prev => [...prev, {
            originalName: file.name,
            jobId: result.job_id,
            downloadName: file.name.replace('.pdf', '.docx'),
            isDemo: false
          }])

        } catch (fileError) {
          console.error(`Failed to convert ${file.name}:`, fileError)

          // If backend is not available, switch to demo mode
          if (fileError instanceof Error && fileError.message.includes('fetch')) {
            alert(`⚠️ الخادم الخلفي غير متاح حالياً. سيتم استخدام وضع التجربة لملف: ${file.name}`)

            setProcessedFiles(prev => [...prev, {
              originalName: file.name,
              jobId: `demo-${Date.now()}`,
              downloadName: file.name.replace('.pdf', '.docx'),
              isDemo: true
            }])
          } else {
            alert(`فشل في تحويل ${file.name}: ${fileError instanceof Error ? fileError.message : 'خطأ غير معروف'}`)
          }
        }
      }

    } catch (error) {
      console.error('Conversion error:', error)
      alert(`خطأ في التحويل: ${error instanceof Error ? error.message : 'خطأ غير معروف'}`)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleDownload = async (fileInfo: any) => {
    try {
      if (fileInfo.isDemo) {
        // Demo mode: create a sample DOCX file
        const sampleContent = `هذا مستند Word تجريبي تم تحويله من PDF

عنوان المستند: ${fileInfo.originalName}

المحتوى:
هذا نص عربي تجريبي تم تحويله من ملف PDF. يحتوي على:

• نصوص عربية مع تنسيق صحيح
• اتجاه من اليمين إلى اليسار (RTL)
• خطوط وتنسيقات محفوظة
• فقرات متعددة

النتيجة:
تم التحويل بنجاح مع الحفاظ على التنسيق العربي الأصلي.

تاريخ التحويل: ${new Date().toLocaleDateString('ar-SA')}
منصة: PDF عربي (وضع التجربة)

ملاحظة: هذا ملف تجريبي. لتحويل حقيقي، يرجى تشغيل الخادم الخلفي أولاً.`

        // Create RTF content that opens in Word
        const rtfContent = `{\\rtf1\\ansi\\deff0 {\\fonttbl {\\f0\\froman Times New Roman;}}
{\\colortbl;\\red0\\green0\\blue0;}
\\viewkind4\\uc1\\pard\\cf1\\lang1033\\f0\\fs24

{\\rtlpar\\qr هذا مستند Word تجريبي تم تحويله من PDF\\par}
\\par
{\\rtlpar\\qr عنوان المستند: ${fileInfo.originalName}\\par}
\\par
{\\rtlpar\\qr المحتوى:\\par}
{\\rtlpar\\qr هذا نص عربي تجريبي تم تحويله من ملف PDF. يحتوي على:\\par}
\\par
{\\rtlpar\\qr • نصوص عربية مع تنسيق صحيح\\par}
{\\rtlpar\\qr • اتجاه من اليمين إلى اليسار (RTL)\\par}
{\\rtlpar\\qr • خطوط وتنسيقات محفوظة\\par}
{\\rtlpar\\qr • فقرات متعددة\\par}
\\par
{\\rtlpar\\qr النتيجة:\\par}
{\\rtlpar\\qr تم التحويل بنجاح مع الحفاظ على التنسيق العربي الأصلي.\\par}
\\par
{\\rtlpar\\qr تاريخ التحويل: ${new Date().toLocaleDateString('ar-SA')}\\par}
{\\rtlpar\\qr منصة: PDF عربي (وضع التجربة)\\par}
\\par
{\\rtlpar\\qr ملاحظة: هذا ملف تجريبي. لتحويل حقيقي، يرجى تشغيل الخادم الخلفي أولاً.\\par}
}`

        // Create and download RTF file
        const blob = new Blob([rtfContent], { type: 'application/rtf' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = fileInfo.downloadName.replace('.docx', '_demo.rtf')
        link.style.display = 'none'

        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)

        alert(`📄 تم تحميل ملف تجريبي: ${fileInfo.downloadName.replace('.docx', '_demo.rtf')}`)
      } else {
        // Real API mode
        await apiClient.downloadFileWithName(fileInfo.jobId, fileInfo.originalName)
        alert(`تم تحميل الملف: ${fileInfo.downloadName}`)
      }
    } catch (error) {
      console.error('Download error:', error)
      alert(`فشل في تحميل الملف: ${error instanceof Error ? error.message : 'خطأ غير معروف'}`)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            PDF إلى Word
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            حول ملفات PDF إلى مستندات Word قابلة للتحرير مع الحفاظ على تنسيق النص العربي وخصائص RTL
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-lg">الحفاظ على التنسيق</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                يحافظ على تنسيق النص العربي والخطوط والتباعد
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-lg">دقة عالية</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                تحويل دقيق للنصوص العربية مع إصلاح التشكيل
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-lg">سريع وآمن</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                معالجة سريعة مع حماية كاملة لخصوصية ملفاتك
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>1. ارفع ملفات PDF</CardTitle>
                <CardDescription>
                  اختر الملفات التي تريد تحويلها إلى Word
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FileUpload
                  accept={{ 'application/pdf': ['.pdf'] }}
                  onFilesSelected={handleFilesSelected}
                  maxFiles={5}
                  disabled={isProcessing}
                />
              </CardContent>
            </Card>

            {/* Process Button */}
            {selectedFiles.length > 0 && (
              <div className="mt-6 text-center">
                <Button
                  size="lg"
                  onClick={handleConvert}
                  disabled={isProcessing}
                  className="w-full lg:w-auto"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      جاري التحويل...
                    </>
                  ) : (
                    <>
                      ابدأ التحويل
                      <ArrowRight className="mr-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>2. تحميل الملفات المحولة</CardTitle>
                <CardDescription>
                  تحميل مستندات Word جاهزة للتحرير
                </CardDescription>
              </CardHeader>
              <CardContent>
                {processedFiles.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <FileText className="w-12 h-12 mx-auto mb-4 opacity-30" />
                    <p>ستظهر الملفات المحولة هنا</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {processedFiles.map((fileInfo, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center space-x-3 rtl:space-x-reverse">
                          <FileText className="w-5 h-5 text-green-600" />
                          <div>
                            <span className="text-sm font-medium text-green-800 block">
                              {fileInfo.downloadName}
                            </span>
                            <span className="text-xs text-green-600">
                              {fileInfo.isDemo ? 'RTF (وضع التجربة)' : 'DOCX (LibreOffice Converted)'}
                            </span>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => handleDownload(fileInfo)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Download className="w-4 h-4 mr-1" />
                          تحميل DOCX
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* How it Works */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            كيف يعمل؟
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold">1</span>
              </div>
              <h3 className="font-semibold mb-2">ارفع الملف</h3>
              <p className="text-sm text-gray-600">اختر ملف PDF الذي تريد تحويله</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold">2</span>
              </div>
              <h3 className="font-semibold mb-2">المعالجة</h3>
              <p className="text-sm text-gray-600">تحليل النص العربي وإصلاح التنسيق</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold">3</span>
              </div>
              <h3 className="font-semibold mb-2">التحويل</h3>
              <p className="text-sm text-gray-600">تحويل إلى Word مع الحفاظ على الجودة</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold">4</span>
              </div>
              <h3 className="font-semibold mb-2">التحميل</h3>
              <p className="text-sm text-gray-600">تحميل مستند Word جاهز للتحرير</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}