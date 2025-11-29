'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import FileUpload from '@/components/FileUpload'
import { Download, Eye, Copy, ArrowRight } from 'lucide-react'

export default function OcrPage() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [extractedText, setExtractedText] = useState('')

  const handleFilesSelected = (files: File[]) => {
    setSelectedFiles(files)
  }

  const handleExtract = async () => {
    if (selectedFiles.length === 0) return

    setIsProcessing(true)

    // Simulate OCR processing
    setTimeout(() => {
      const sampleText = `هذا نص تجريبي تم استخراجه من ملف PDF باستخدام تقنية التعرف الضوئي على الحروف (OCR) المتقدمة.

تم تصميم هذه التقنية خصيصاً للتعامل مع النصوص العربية مع الحفاظ على:
- التنسيق الصحيح للنص
- اتجاه القراءة من اليمين إلى اليسار
- التشكيل والحركات
- الأرقام العربية والإنجليزية

يمكن الآن نسخ هذا النص واستخدامه في أي برنامج معالجة نصوص.`

      setExtractedText(sampleText)
      setIsProcessing(false)
    }, 3000)
  }

  const handleCopyText = () => {
    navigator.clipboard.writeText(extractedText)
    alert('تم نسخ النص إلى الحافظة')
  }

  const handleDownloadText = () => {
    const blob = new Blob([extractedText], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'extracted-text.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Eye className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            استخراج النص العربي
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            استخرج النصوص العربية من الصور وملفات PDF الممسوحة ضوئياً بدقة عالية مع تقنية OCR المتقدمة
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-lg">دقة فائقة</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                تعرف دقيق على الحروف العربية حتى في الخطوط المعقدة
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-lg">إصلاح التشكيل</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                تصحيح تلقائي للتشكيل والحركات المفقودة
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-lg">ملفات متعددة</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                يدعم PDF، JPG، PNG وجميع صيغ الصور
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-lg">تحميل متعدد</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                احفظ النص كـ TXT، Word، أو انسخه مباشرة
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
                <CardTitle>1. ارفع الملفات</CardTitle>
                <CardDescription>
                  اختر صور أو ملفات PDF للتعرف على النصوص بداخلها
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FileUpload
                  accept={{
                    'application/pdf': ['.pdf'],
                    'image/*': ['.jpg', '.jpeg', '.png', '.gif', '.bmp']
                  }}
                  onFilesSelected={handleFilesSelected}
                  maxFiles={10}
                  disabled={isProcessing}
                />
              </CardContent>
            </Card>

            {/* Process Button */}
            {selectedFiles.length > 0 && (
              <div className="mt-6 text-center">
                <Button
                  size="lg"
                  onClick={handleExtract}
                  disabled={isProcessing}
                  className="w-full lg:w-auto"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      جاري استخراج النص...
                    </>
                  ) : (
                    <>
                      استخراج النص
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
                <CardTitle>2. النص المستخرج</CardTitle>
                <CardDescription>
                  النص المستخرج جاهز للنسخ والتحرير
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!extractedText ? (
                  <div className="text-center py-12 text-gray-500">
                    <Eye className="w-12 h-12 mx-auto mb-4 opacity-30" />
                    <p>سيظهر النص المستخرج هنا</p>
                  </div>
                ) : (
                  <div>
                    <div className="bg-gray-50 p-4 rounded-lg mb-4 max-h-96 overflow-y-auto">
                      <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                        {extractedText}
                      </pre>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button onClick={handleCopyText} variant="outline" className="flex-1">
                        <Copy className="w-4 h-4 mr-2" />
                        نسخ النص
                      </Button>
                      <Button onClick={handleDownloadText} className="flex-1">
                        <Download className="w-4 h-4 mr-2" />
                        تحميل TXT
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Supported Formats */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            الصيغ المدعومة
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            {['PDF', 'JPG', 'PNG', 'GIF', 'BMP'].map((format) => (
              <Card key={format} className="p-4">
                <CardContent className="p-0">
                  <div className="text-2xl font-bold text-blue-600 mb-2">{format}</div>
                  <div className="text-sm text-gray-500">مدعوم</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="mt-16 bg-blue-50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            نصائح للحصول على أفضل النتائج
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <span className="text-blue-500 mt-1">•</span>
                <span>استخدم صور عالية الجودة (300 DPI أو أكثر)</span>
              </li>
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <span className="text-blue-500 mt-1">•</span>
                <span>تأكد من وضوح النص وعدم وجود ضبابية</span>
              </li>
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <span className="text-blue-500 mt-1">•</span>
                <span>تجنب الخلفيات المعقدة أو الملونة</span>
              </li>
            </ul>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <span className="text-blue-500 mt-1">•</span>
                <span>اقطع الصورة لتركز على النص فقط</span>
              </li>
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <span className="text-blue-500 mt-1">•</span>
                <span>استخدم الإضاءة المناسبة عند التصوير</span>
              </li>
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <span className="text-blue-500 mt-1">•</span>
                <span>تأكد من استقامة النص في الصورة</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}