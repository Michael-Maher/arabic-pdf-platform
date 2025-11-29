'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  FileText,
  Download,
  Trash2,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  Search,
  Filter,
  MoreVertical
} from 'lucide-react'

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const stats = [
    {
      title: 'الملفات المعالجة',
      value: '124',
      change: '+12%',
      changeType: 'positive' as const,
      icon: FileText
    },
    {
      title: 'هذا الشهر',
      value: '28',
      change: '+5%',
      changeType: 'positive' as const,
      icon: Clock
    },
    {
      title: 'المساحة المستخدمة',
      value: '2.4 GB',
      change: '85%',
      changeType: 'neutral' as const,
      icon: Download
    },
    {
      title: 'نجح',
      value: '98.5%',
      change: '+0.5%',
      changeType: 'positive' as const,
      icon: CheckCircle
    }
  ]

  const recentFiles = [
    {
      id: 1,
      name: 'تقرير المبيعات 2024.pdf',
      type: 'PDF to Word',
      status: 'completed',
      size: '2.4 MB',
      processedAt: '2024-01-15 14:30',
      downloadUrl: '#'
    },
    {
      id: 2,
      name: 'عقد العمل.pdf',
      type: 'OCR',
      status: 'processing',
      size: '1.8 MB',
      processedAt: '2024-01-15 14:25',
      progress: 65
    },
    {
      id: 3,
      name: 'فاتورة الكهرباء.jpg',
      type: 'Fix Arabic',
      status: 'completed',
      size: '856 KB',
      processedAt: '2024-01-15 14:20',
      downloadUrl: '#'
    },
    {
      id: 4,
      name: 'كتاب التاريخ.pdf',
      type: 'Compress',
      status: 'failed',
      size: '45.2 MB',
      processedAt: '2024-01-15 14:15',
      error: 'حجم الملف كبير جداً'
    },
    {
      id: 5,
      name: 'مستندات متعددة.pdf',
      type: 'Split PDF',
      status: 'completed',
      size: '12.8 MB',
      processedAt: '2024-01-15 14:10',
      downloadUrl: '#'
    }
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'processing':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'مكتمل'
      case 'processing':
        return 'جاري المعالجة'
      case 'failed':
        return 'فشل'
      default:
        return 'غير معروف'
    }
  }

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'processing':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredFiles = recentFiles.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || file.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const handleFileDownload = (filename: string, type: string) => {
    // Create sample content based on file type
    let content = ''
    let mimeType = ''
    let extension = ''

    switch (type) {
      case 'PDF to Word':
        content = `{\\rtf1\\ansi\\deff0 {\\fonttbl {\\f0\\froman Times New Roman;}}
{\\colortbl;\\red0\\green0\\blue0;}
\\viewkind4\\uc1\\pard\\cf1\\lang1033\\f0\\fs24

{\\rtlpar\\qr هذا مستند Word تم تحويله من PDF\\par}
\\par
{\\rtlpar\\qr الملف: ${filename}\\par}
{\\rtlpar\\qr النوع: ${type}\\par}
{\\rtlpar\\qr التاريخ: ${new Date().toLocaleDateString('ar-SA')}\\par}
\\par
{\\rtlpar\\qr المحتوى العربي المحول:\\par}
{\\rtlpar\\qr هذا نص تجريبي تم تحويله بنجاح من ملف PDF إلى Word مع الحفاظ على التنسيق العربي.\\par}
}`
        mimeType = 'application/rtf'
        extension = '.rtf'
        break

      case 'OCR':
        content = `النص المستخرج من: ${filename}

تاريخ الاستخراج: ${new Date().toLocaleDateString('ar-SA')}

النص المستخرج:
هذا النص العربي تم استخراجه باستخدام تقنية OCR المتقدمة.
تم الحفاظ على التنسيق الأصلي والحروف العربية.

نتيجة العملية: نجحت بنسبة 99.5%`
        mimeType = 'text/plain;charset=utf-8'
        extension = '.txt'
        break

      case 'Compress':
        content = filename
        mimeType = 'application/pdf'
        extension = '.pdf'
        break

      default:
        content = `ملف ${type} محفوظ من: ${filename}`
        mimeType = 'text/plain;charset=utf-8'
        extension = '.txt'
    }

    // Create and download the file
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename.replace(/\.(pdf|jpg|png|gif)$/i, extension)
    link.style.display = 'none'

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    alert(`تم تحميل الملف بنجاح`)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">لوحة التحكم</h1>
            <p className="mt-2 text-gray-600">مرحباً بك، أحمد. إليك ملخص لنشاطك اليوم.</p>
          </div>
          <Button className="mt-4 md:mt-0">
            <Plus className="w-4 h-4 mr-2" />
            معالجة ملف جديد
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <IconComponent className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className={`text-sm ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-gray-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 mr-1">من الشهر الماضي</span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Files Section */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <CardTitle>الملفات الأخيرة</CardTitle>
                <CardDescription>جميع الملفات التي قمت بمعالجتها مؤخراً</CardDescription>
              </div>

              {/* Search and Filter */}
              <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="البحث في الملفات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">جميع الحالات</option>
                  <option value="completed">مكتمل</option>
                  <option value="processing">جاري المعالجة</option>
                  <option value="failed">فشل</option>
                </select>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-3 pr-4 text-sm font-medium text-gray-900">اسم الملف</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-900">النوع</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-900">الحالة</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-900">الحجم</th>
                    <th className="py-3 px-4 text-sm font-medium text-gray-900">التاريخ</th>
                    <th className="py-3 pl-4 text-sm font-medium text-gray-900">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredFiles.map((file) => (
                    <tr key={file.id} className="hover:bg-gray-50">
                      <td className="py-4 pr-4">
                        <div className="flex items-center space-x-3 rtl:space-x-reverse">
                          <FileText className="w-5 h-5 text-gray-400 flex-shrink-0" />
                          <span className="text-sm font-medium text-gray-900 truncate max-w-xs">
                            {file.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-500">{file.type}</td>
                      <td className="py-4 px-4">
                        <div className="flex flex-col space-y-1">
                          <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            {getStatusIcon(file.status)}
                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusBadgeClass(file.status)}`}>
                              {getStatusText(file.status)}
                            </span>
                          </div>
                          {file.status === 'processing' && file.progress && (
                            <Progress value={file.progress} className="w-20 h-1" />
                          )}
                          {file.status === 'failed' && file.error && (
                            <span className="text-xs text-red-600">{file.error}</span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-500">{file.size}</td>
                      <td className="py-4 px-4 text-sm text-gray-500">{file.processedAt}</td>
                      <td className="py-4 pl-4">
                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                          {file.status === 'completed' && file.downloadUrl && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleFileDownload(file.name, file.type)}
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                          )}
                          <Button size="sm" variant="outline">
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredFiles.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">لا توجد ملفات تطابق معايير البحث</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Usage Info */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>استخدام الباقة</CardTitle>
              <CardDescription>الباقة الاحترافية - تنتهي في 15 فبراير 2024</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>الملفات المعالجة هذا الشهر</span>
                    <span>28 / غير محدود</span>
                  </div>
                  <Progress value={0} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>المساحة المستخدمة</span>
                    <span>2.4 GB / 25 GB</span>
                  </div>
                  <Progress value={9.6} className="h-2" />
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <Button variant="outline" className="w-full">
                  ترقية الباقة
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>الأدوات الأكثر استخداماً</CardTitle>
              <CardDescription>في آخر 30 يوماً</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">PDF إلى Word</span>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span className="text-sm text-gray-500">12 مرة</span>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '60%'}}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">OCR</span>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span className="text-sm text-gray-500">8 مرات</span>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: '40%'}}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">ضغط PDF</span>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span className="text-sm text-gray-500">5 مرات</span>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{width: '25%'}}></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">إصلاح النص العربي</span>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span className="text-sm text-gray-500">3 مرات</span>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-600 h-2 rounded-full" style={{width: '15%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}