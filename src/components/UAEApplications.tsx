'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useLanguage } from '@/contexts/LanguageContext'
import { 
  Building2, 
  Car, 
  ShoppingCart, 
  Plane, 
  TreePine, 
  Landmark, 
  Calculator,
  TrendingUp,
  MapPin,
  DollarSign,
  Thermometer,
  Droplets
} from 'lucide-react'

interface UAEApplication {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  conceptEn: string
  conceptAr: string
  icon: string
  category: 'architecture' | 'transportation' | 'commerce' | 'tourism' | 'environment' | 'finance'
  emirate: string
}

const uaeApplications: UAEApplication[] = [
  {
    id: '1',
    titleEn: 'Burj Khalifa Height Calculations',
    titleAr: 'حسابات ارتفاع برج خليفة',
    descriptionEn: 'Using integers and absolute value to calculate height differences and construction measurements.',
    descriptionAr: 'استخدام الأعداد الصحيحة والقيمة المطلقة لحساب فروق الارتفاع والقياسات الإنشائية.',
    conceptEn: 'Integers and Absolute Value',
    conceptAr: 'الأعداد الصحيحة والقيمة المطلقة',
    icon: 'Building2',
    category: 'architecture',
    emirate: 'Dubai'
  },
  {
    id: '2',
    titleEn: 'Dubai Metro Distance Planning',
    titleAr: 'تخطيط مسارات مترو دبي',
    descriptionEn: 'Applying ratios and proportions to calculate distances between metro stations and travel times.',
    descriptionAr: 'تطبيق النسب والتناسب لحساب المسافات بين محطات المترو وأوقات السفر.',
    conceptEn: 'Ratios and Proportions',
    conceptAr: 'النسب والتناسب',
    icon: 'MapPin',
    category: 'transportation',
    emirate: 'Dubai'
  },
  {
    id: '3',
    titleEn: 'Abu Dhabi Shopping Mall Budget',
    titleAr: 'ميزانية مركز التسوق في أبوظبي',
    descriptionEn: 'Using algebraic expressions to calculate discounts, taxes, and total costs while shopping.',
    descriptionAr: 'استخدام التعبيرات الجبرية لحساب الخصومات والضرائب والتكاليف الإجمالية أثناء التسوق.',
    conceptEn: 'Algebraic Expressions',
    conceptAr: 'التعبيرات الجبرية',
    icon: 'ShoppingCart',
    category: 'commerce',
    emirate: 'Abu Dhabi'
  },
  {
    id: '4',
    titleEn: 'Desert Temperature Analysis',
    titleAr: 'تحليل درجات حرارة الصحراء',
    descriptionEn: 'Analyzing temperature data using statistical measures to understand climate patterns in the UAE desert.',
    descriptionAr: 'تحليل بيانات درجات الحرارة باستخدام الإجراءات الإحصائية لفهم أنماط المناخ في صحراء الإمارات.',
    conceptEn: 'Statistics and Data Analysis',
    conceptAr: 'الإحصاء وتحليل البيانات',
    icon: 'Thermometer',
    category: 'environment',
    emirate: 'Various'
  },
  {
    id: '5',
    titleEn: 'Sharjah Water Tank Volume',
    titleAr: 'حجم خزان المياه في الشارقة',
    descriptionAr: 'حساب حجم ومساحة أسطح الخزانات المائية باستخدام formulas هندسية.',
    descriptionEn: 'Calculating water tank volume and surface area using geometric formulas.',
    conceptEn: 'Geometry - Volume and Surface Area',
    conceptAr: 'الهندسة - الحجم ومساحة السطح',
    icon: 'Droplets',
    category: 'environment',
    emirate: 'Sharjah'
  },
  {
    id: '6',
    titleEn: 'UAE Currency Exchange',
    titleAr: 'صرف العملات في الإمارات',
    descriptionEn: 'Converting between different currencies using ratios and understanding exchange rates.',
    descriptionAr: 'التحويل بين العملات المختلفة باستخدام النسب وفهم أسعار الصرف.',
    conceptEn: 'Ratios and Proportions',
    conceptAr: 'النسب والتناسب',
    icon: 'DollarSign',
    category: 'finance',
    emirate: 'Various'
  },
  {
    id: '7',
    titleEn: 'Airport Flight Scheduling',
    titleAr: 'جدولة رحلات الطيران',
    descriptionEn: 'Using integers and time calculations to schedule flights and calculate travel durations.',
    descriptionAr: 'استخدام الأعداد الصحيحة وحسابات الوقت لجدولة الرحلات وحساب مدات السفر.',
    conceptEn: 'Integers and Time',
    conceptAr: 'الأعداد الصحيحة والوقت',
    icon: 'Plane',
    category: 'transportation',
    emirate: 'Dubai'
  },
  {
    id: '8',
    titleEn: 'Palm Jumeirah Geometry',
    titleAr: 'هندسة جميرة النخلة',
    descriptionEn: 'Studying the geometric shapes and symmetry in one of Dubai\'s most famous landmarks.',
    descriptionAr: 'دراسة الأشكال الهندسية والتماثل في أحد أشهر معالم دبي.',
    conceptEn: 'Geometry - Shapes and Symmetry',
    conceptAr: 'الهندسة - الأشكال والتماثل',
    icon: 'TreePine',
    category: 'tourism',
    emirate: 'Dubai'
  }
]

export default function UAEApplications() {
  const { language, isRTL, t } = useLanguage()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedEmirate, setSelectedEmirate] = useState<string>('all')

  const categories = [
    { id: 'all', nameEn: 'All Categories', nameAr: 'جميع الفئات' },
    { id: 'architecture', nameEn: 'Architecture', nameAr: 'العمارة' },
    { id: 'transportation', nameEn: 'Transportation', nameAr: 'النقل' },
    { id: 'commerce', nameEn: 'Commerce', nameAr: 'التجارة' },
    { id: 'tourism', nameEn: 'Tourism', nameAr: 'السياحة' },
    { id: 'environment', nameEn: 'Environment', nameAr: 'البيئة' },
    { id: 'finance', nameEn: 'Finance', nameAr: 'التمويل' }
  ]

  const emirates = [
    { id: 'all', nameEn: 'All Emirates', nameAr: 'جميع الإمارات' },
    { id: 'Dubai', nameEn: 'Dubai', nameAr: 'دبي' },
    { id: 'Abu Dhabi', nameEn: 'Abu Dhabi', nameAr: 'أبوظبي' },
    { id: 'Sharjah', nameEn: 'Sharjah', nameAr: 'الشارقة' },
    { id: 'Various', nameEn: 'Various', nameAr: 'مختلفة' }
  ]

  const filteredApplications = uaeApplications.filter(app => {
    const categoryMatch = selectedCategory === 'all' || app.category === selectedCategory
    const emirateMatch = selectedEmirate === 'all' || app.emirate === selectedEmirate
    return categoryMatch && emirateMatch
  })

  const getIconComponent = (iconName: string) => {
    const iconMap: { [key: string]: React.ComponentType<any> } = {
      Building2,
      Car,
      ShoppingCart,
      Plane,
      TreePine,
      MapPin,
      DollarSign,
      Thermometer,
      Droplets
    }
    return iconMap[iconName] || Calculator
  }

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      architecture: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
      transportation: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      commerce: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      tourism: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      environment: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300',
      finance: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300'
    }
    return colors[category] || 'bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300'
  }

  return (
    <div className={`max-w-7xl mx-auto p-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg shadow-lg">
            <Landmark className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
              {language === 'en' ? 'UAE Real-World Applications' : 'تطبيقات واقعية في الإمارات'}
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              {language === 'en' 
                ? 'Discover how mathematics is used in everyday life across the United Arab Emirates'
                : 'اكتشف كيف تُستخدم الرياضيات في الحياة اليومية في جميع أنحاء دولة الإمارات العربية المتحدة'
              }
            </p>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
          <CardContent className="p-4 text-center">
            <h3 className="text-2xl font-bold">8</h3>
            <p className="text-blue-100 text-sm">
              {language === 'en' ? 'Applications' : 'تطبيقات'}
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
          <CardContent className="p-4 text-center">
            <h3 className="text-2xl font-bold">6</h3>
            <p className="text-green-100 text-sm">
              {language === 'en' ? 'Categories' : 'فئات'}
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
          <CardContent className="p-4 text-center">
            <h3 className="text-2xl font-bold">4</h3>
            <p className="text-purple-100 text-sm">
              {language === 'en' ? 'Emirates' : 'إمارات'}
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
          <CardContent className="p-4 text-center">
            <h3 className="text-2xl font-bold">100%</h3>
            <p className="text-orange-100 text-sm">
              {language === 'en' ? 'UAE Context' : 'السياق الإماراتي'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
              {language === 'en' ? 'Category' : 'الفئة'}
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className={selectedCategory === category.id ? getCategoryColor(category.id) : ''}
                >
                  {category[`name${language === 'en' ? 'En' : 'Ar'}` as keyof typeof category]}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
              {language === 'en' ? 'Emirate' : 'الإمارة'}
            </label>
            <div className="flex flex-wrap gap-2">
              {emirates.map((emirate) => (
                <Button
                  key={emirate.id}
                  variant={selectedEmirate === emirate.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedEmirate(emirate.id)}
                >
                  {emirate[`name${language === 'en' ? 'En' : 'Ar'}` as keyof typeof emirate]}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Applications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredApplications.map((application) => {
          const IconComponent = getIconComponent(application.icon)
          return (
            <Card key={application.id} className="group hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border-0 shadow-lg">
              <div className="h-1 bg-gradient-to-r from-amber-500 to-orange-500"></div>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg shadow-md">
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg group-hover:text-amber-600 transition-colors font-bold">
                        {application[`title${language === 'en' ? 'En' : 'Ar'}` as keyof UAEApplication]}
                      </CardTitle>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className="text-xs border-slate-200">
                          {application.emirate}
                        </Badge>
                        <Badge className={`text-xs ${getCategoryColor(application.category)}`}>
                          {language === 'en' ? application.category : application.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-3">
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {application[`description${language === 'en' ? 'En' : 'Ar'}` as keyof UAEApplication]}
                  </p>
                  
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      {language === 'en' ? 'Related Concept:' : 'المفهوم ذو الصلة:'}
                    </p>
                    <p className="text-sm text-amber-600 dark:text-amber-400 font-medium">
                      {application[`concept${language === 'en' ? 'En' : 'Ar'}` as keyof UAEApplication]}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredApplications.length === 0 && (
        <Card className="border-0 shadow-lg">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="text-6xl mb-4">🏜️</div>
              <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-400">
                {language === 'en' ? 'No applications found' : 'لم يتم العثور على تطبيقات'}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                {language === 'en' 
                  ? 'Try adjusting your filters to see more applications.'
                  : 'حاول تعديل الفلاتر لرؤية المزيد من التطبيقات.'
                }
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Educational Note */}
      <Card className="mt-8 border-0 shadow-lg bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-amber-800 dark:text-amber-300 mb-2">
                {language === 'en' ? 'Why UAE Context Matters' : 'لماذا السياق الإماراتي مهم'}
              </h3>
              <p className="text-amber-700 dark:text-amber-400 text-sm leading-relaxed">
                {language === 'en' 
                  ? 'By connecting mathematical concepts to familiar UAE contexts, students can better understand and retain knowledge. These real-world applications show how mathematics is essential in the development and daily life of the United Arab Emirates.'
                  : 'من خلال ربط المفاهيم الرياضية بسياقات مألوفة في الإمارات، يمكن للطلاب فهم المعرفة والاحتفاظ بها بشكل أفضل. تظهر هذه التطبيقات الواقعية كيف أن الرياضيات ضرورية في تطور والحياة اليومية لدولة الإمارات العربية المتحدة.'
                }
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}