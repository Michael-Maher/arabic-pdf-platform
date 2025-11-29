import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import {
  FileText,
  Eye,
  Wrench,
  Archive,
  Copy,
  Scissors,
  Upload,
  CheckCircle,
  Users,
  Star
} from 'lucide-react'

export default function HomePage() {
  const tools = [
    {
      id: 'pdf-to-word',
      title: 'PDF إلى Word',
      description: 'حول ملفات PDF إلى مستندات Word مع الحفاظ على تنسيق النص العربي',
      icon: FileText,
      href: '/tools/pdf-to-word',
      color: 'bg-blue-500'
    },
    {
      id: 'ocr',
      title: 'استخراج النص',
      description: 'استخرج النصوص العربية من الصور وملفات PDF الممسوحة ضوئياً',
      icon: Eye,
      href: '/tools/ocr',
      color: 'bg-green-500'
    },
    {
      id: 'fix-arabic',
      title: 'إصلاح النص العربي',
      description: 'اصلح النصوص العربية المكسورة والحروف المفصولة',
      icon: Wrench,
      href: '/tools/fix-arabic',
      color: 'bg-orange-500'
    },
    {
      id: 'compress',
      title: 'ضغط PDF',
      description: 'قلل حجم ملفات PDF مع الحفاظ على جودة النص العربي',
      icon: Archive,
      href: '/tools/compress',
      color: 'bg-purple-500'
    },
    {
      id: 'merge',
      title: 'دمج PDF',
      description: 'ادمج عدة ملفات PDF في ملف واحد',
      icon: Copy,
      href: '/tools/merge',
      color: 'bg-red-500'
    },
    {
      id: 'split',
      title: 'تقسيم PDF',
      description: 'قسم ملفات PDF إلى صفحات منفصلة',
      icon: Scissors,
      href: '/tools/split',
      color: 'bg-teal-500'
    }
  ]

  const features = [
    {
      icon: CheckCircle,
      title: 'دقة عالية في النصوص العربية',
      description: 'تقنيات متقدمة للتعامل مع النصوص العربية والحفاظ على تنسيقها'
    },
    {
      icon: Upload,
      title: 'رفع سهل وآمن',
      description: 'رفع الملفات بسحبها وإفلاتها مع تشفير آمن'
    },
    {
      icon: Users,
      title: 'أكثر من 100,000 مستخدم',
      description: 'يثق بنا آلاف المستخدمين في جميع أنحاء العالم العربي'
    }
  ]

  const stats = [
    { number: '1M+', label: 'ملف تم معالجته' },
    { number: '50K+', label: 'مستخدم راضي' },
    { number: '99.9%', label: 'دقة في النصوص' },
    { number: '24/7', label: 'دعم فني' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              منصة PDF المتخصصة
              <span className="block text-yellow-300">للنصوص العربية</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              أدوات متقدمة لمعالجة ملفات PDF باللغة العربية مع دقة عالية في التحويل والتعرف على النصوص
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/tools">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3">
                  ابدأ مجاناً
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-3">
                  عرض الأسعار
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              أدوات متخصصة للنصوص العربية
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              مجموعة شاملة من الأدوات المصممة خصيصاً للتعامل مع النصوص والمستندات العربية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tools.map((tool) => {
              const IconComponent = tool.icon
              return (
                <Link key={tool.id} href={tool.href}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardHeader className="text-center">
                      <div className={`w-16 h-16 ${tool.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl">{tool.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-center text-gray-600">
                        {tool.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              لماذا PDF عربي؟
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-blue-100">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ابدأ في معالجة ملفاتك الآن
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            انضم إلى آلاف المستخدمين الذين يثقون في PDF عربي لمعالجة مستنداتهم
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tools">
              <Button size="lg" className="text-lg px-8 py-3">
                جرب مجاناً
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                اتصل بنا
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
