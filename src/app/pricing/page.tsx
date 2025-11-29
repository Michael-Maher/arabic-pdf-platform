import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Check, Star, Zap } from 'lucide-react'

export default function PricingPage() {
  const plans = [
    {
      name: 'مجاني',
      price: '0',
      period: 'إلى الأبد',
      description: 'للاستخدام الشخصي المحدود',
      features: [
        '3 ملفات يومياً',
        'حجم أقصى 5 ميجا',
        'علامة مائية',
        'معالجة بطيئة',
        'دعم أساسي'
      ],
      limitations: [
        'وقت انتظار أطول',
        'جودة محدودة'
      ],
      ctaText: 'ابدأ مجاناً',
      ctaHref: '/signup',
      popular: false
    },
    {
      name: 'احترافي',
      price: '7',
      period: 'شهرياً',
      description: 'للمستخدمين المتقدمين والشركات الصغيرة',
      features: [
        'ملفات غير محدودة',
        'حجم أقصى 25 ميجا',
        'بدون علامة مائية',
        'معالجة سريعة',
        'دعم أولوية',
        'جميع الأدوات',
        'OCR متقدم'
      ],
      ctaText: 'اشترك الآن',
      ctaHref: '/signup?plan=pro',
      popular: true,
      savings: 'الأكثر شعبية'
    },
    {
      name: 'احترافي بلس',
      price: '15',
      period: 'شهرياً',
      description: 'للشركات والاستخدام الكثيف',
      features: [
        'كل ما في الاحترافي',
        'حجم أقصى 100 ميجا',
        'أولوية قصوى',
        'API متقدم',
        'تحليل متقدم',
        'دعم مخصص',
        'تقارير مفصلة',
        'تكامل مؤسسي'
      ],
      ctaText: 'ابدأ التجربة',
      ctaHref: '/signup?plan=pro-plus',
      popular: false
    }
  ]

  const payAsYouGo = {
    title: 'ادفع حسب الاستخدام',
    description: 'مثالي للاستخدام المتقطع',
    price: '2',
    credits: '10 رصيد',
    features: [
      'بدون اشتراك شهري',
      'الرصيد لا ينتهي',
      'جميع المزايا المتقدمة',
      'مثالي للاستخدام المؤقت'
    ]
  }

  const faqs = [
    {
      question: 'هل يمكنني إلغاء الاشتراك في أي وقت؟',
      answer: 'نعم، يمكنك إلغاء اشتراكك في أي وقت من لوحة التحكم الخاصة بك.'
    },
    {
      question: 'هل ملفاتي آمنة؟',
      answer: 'نعم، جميع الملفات محمية بتشفير عالي ويتم حذفها تلقائياً بعد المعالجة.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'نقبل Visa، Mastercard، PayPal، وطرق دفع محلية في المنطقة العربية.'
    },
    {
      question: 'هل توجد فترة تجريبية؟',
      answer: 'نعم، جميع الخطط المدفوعة تتضمن فترة تجريبية مجانية لمدة 7 أيام.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            خطط الأسعار
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            اختر الخطة التي تناسب احتياجاتك. ابدأ مجاناً أو احصل على مزايا أكثر مع الخطط المدفوعة
          </p>
        </div>

        {/* Main Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.popular ? 'ring-2 ring-blue-500 shadow-xl' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    {plan.savings}
                  </span>
                </div>
              )}

              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-500">/{plan.period}</span>
                </div>
                <CardDescription className="mt-2">
                  {plan.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3 rtl:space-x-reverse">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                  {plan.limitations && plan.limitations.map((limitation, idx) => (
                    <li key={idx} className="flex items-start space-x-3 rtl:space-x-reverse text-gray-500">
                      <span className="w-5 h-5 mt-0.5 flex-shrink-0 text-center">-</span>
                      <span>{limitation}</span>
                    </li>
                  ))}
                </ul>

                <Link href={plan.ctaHref}>
                  <Button
                    className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    {plan.ctaText}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pay As You Go */}
        <div className="mb-16">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-purple-900">
                {payAsYouGo.title}
              </CardTitle>
              <div className="mt-4">
                <span className="text-4xl font-bold text-purple-900">${payAsYouGo.price}</span>
                <span className="text-purple-600"> / {payAsYouGo.credits}</span>
              </div>
              <CardDescription className="text-purple-700">
                {payAsYouGo.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="text-center">
              <ul className="space-y-2 mb-6">
                {payAsYouGo.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center justify-center space-x-2 rtl:space-x-reverse text-purple-800">
                    <Check className="w-4 h-4 text-purple-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href="/signup?plan=pay-as-you-go">
                <Button className="bg-purple-600 hover:bg-purple-700">
                  شراء الرصيد
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Features Comparison */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            مقارنة المزايا
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="p-4 font-semibold text-gray-900">الميزة</th>
                  <th className="p-4 text-center font-semibold text-gray-900">مجاني</th>
                  <th className="p-4 text-center font-semibold text-gray-900">احترافي</th>
                  <th className="p-4 text-center font-semibold text-gray-900">احترافي بلس</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-4">عدد الملفات يومياً</td>
                  <td className="p-4 text-center">3</td>
                  <td className="p-4 text-center">غير محدود</td>
                  <td className="p-4 text-center">غير محدود</td>
                </tr>
                <tr>
                  <td className="p-4">الحد الأقصى لحجم الملف</td>
                  <td className="p-4 text-center">5 ميجا</td>
                  <td className="p-4 text-center">25 ميجا</td>
                  <td className="p-4 text-center">100 ميجا</td>
                </tr>
                <tr>
                  <td className="p-4">العلامة المائية</td>
                  <td className="p-4 text-center text-red-500">نعم</td>
                  <td className="p-4 text-center text-green-500">لا</td>
                  <td className="p-4 text-center text-green-500">لا</td>
                </tr>
                <tr>
                  <td className="p-4">سرعة المعالجة</td>
                  <td className="p-4 text-center">بطيئة</td>
                  <td className="p-4 text-center">سريعة</td>
                  <td className="p-4 text-center">فائقة السرعة</td>
                </tr>
                <tr>
                  <td className="p-4">API Access</td>
                  <td className="p-4 text-center text-red-500">لا</td>
                  <td className="p-4 text-center text-yellow-500">محدود</td>
                  <td className="p-4 text-center text-green-500">كامل</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            الأسئلة الشائعة
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            جاهز للبدء؟
          </h3>
          <p className="text-gray-600 mb-6">
            انضم إلى آلاف المستخدمين الذين يثقون في PDF عربي
          </p>
          <Link href="/signup">
            <Button size="lg">
              ابدأ مجاناً اليوم
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}