import Link from 'next/link'
import { FileText, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const toolLinks = [
    { href: '/tools/pdf-to-word', label: 'PDF إلى Word' },
    { href: '/tools/ocr', label: 'استخراج النص' },
    { href: '/tools/fix-arabic', label: 'إصلاح النص العربي' },
    { href: '/tools/compress', label: 'ضغط PDF' },
    { href: '/tools/merge', label: 'دمج PDF' },
    { href: '/tools/split', label: 'تقسيم PDF' },
  ]

  const supportLinks = [
    { href: '/help', label: 'المساعدة' },
    { href: '/faq', label: 'الأسئلة الشائعة' },
    { href: '/contact', label: 'اتصل بنا' },
    { href: '/privacy', label: 'سياسة الخصوصية' },
    { href: '/terms', label: 'شروط الاستخدام' },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
              <FileText className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">PDF عربي</span>
            </Link>
            <p className="text-gray-300 mb-4 max-w-md">
              منصة متخصصة في معالجة ملفات PDF باللغة العربية مع أدوات متقدمة للتحويل والتعرف على النصوص وإصلاح النصوص المكسورة.
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <div className="flex items-center space-x-2 rtl:space-x-reverse text-gray-300">
                <Mail className="h-4 w-4" />
                <span>support@pdfarabic.com</span>
              </div>
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-lg font-semibold mb-4">الأدوات</h3>
            <ul className="space-y-2">
              {toolLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">الدعم</h3>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 PDF عربي. جميع الحقوق محفوظة.
            </p>
            <div className="flex space-x-6 rtl:space-x-reverse mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm">
                سياسة الخصوصية
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm">
                شروط الاستخدام
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}