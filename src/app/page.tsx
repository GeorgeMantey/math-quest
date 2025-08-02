'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { BookOpen, Calculator, TrendingUp, Globe, Award, Target, Users, MapPin, Compass, Square, Type } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import Link from 'next/link'
import UAEApplications from '@/components/UAEApplications'

interface Topic {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  color: string
  icon: string
  order: number
  isActive: boolean
  lessons: Array<{
    id: string
    titleEn: string
    titleAr: string
    order: number
    duration: number
    _count: {
      concepts: number
      objectives: number
    }
  }>
}

const iconMap = {
  Calculator,
  BookOpen,
  Target,
  TrendingUp,
  Globe,
  Award,
  Users,
  MapPin
}

export default function Home() {
  const { language, setLanguage, isRTL, t } = useLanguage()
  const [topics, setTopics] = useState<Topic[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const response = await fetch('/api/topics')
        if (!response.ok) {
          throw new Error('Failed to fetch topics')
        }
        const data = await response.json()
        setTopics(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchTopics()
  }, [])

  const getFirstLessonId = (topic: Topic) => {
    if (topic.lessons && topic.lessons.length > 0) {
      return topic.lessons[0].id
    }
    return null
  }

  const getTotalLessons = (topic: Topic) => {
    return topic.lessons?.length || 0
  }

  const getTotalDuration = (topic: Topic) => {
    return topic.lessons?.reduce((total, lesson) => total + (lesson.duration || 0), 0) || 0
  }

  const getProgress = (topic: Topic) => {
    // For now, return a mock progress - in a real app this would come from user progress data
    return Math.floor(Math.random() * 100)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-slate-600 dark:text-slate-400">
                {language === 'en' ? 'Loading...' : 'جاري التحميل...'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="text-red-600 text-4xl mb-4">⚠️</div>
              <h2 className="text-xl font-semibold text-red-600 dark:text-red-400">
                {language === 'en' ? 'Error' : 'خطأ'}
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                {error}
              </p>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {language === 'en' ? 'Retry' : 'إعادة المحاولة'}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-blue-100 dark:border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="relative w-12 h-12">
              <div className="w-full h-full bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                <Calculator className="w-7 h-7 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
                {language === 'en' ? 'Grade 7 Math Quest' : 'رحلة الرياضيات للصف السابع'}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {language === 'en' ? 'UAE-inspired learning' : 'تعلم مستلهم من الإمارات'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Select value={language} onValueChange={(value: 'en' | 'ar') => setLanguage(value)}>
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">EN</SelectItem>
                <SelectItem value="ar">AR</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" size="sm" className="hidden">
              {t('nav.profile')}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
            {language === 'en' 
              ? 'Grade 7 Math Quest' 
              : 'رحلة الرياضيات للصف السابع'
            }
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 dark:text-slate-300 mb-4 font-medium">
            {language === 'en'
              ? 'Master mathematics through UAE - inspired learning'
              : 'أتقن الرياضيات من خلال التعلم المستلهم من الإمارات'
            }
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-12">
            {language === 'en'
              ? 'Interactive lessons • Real-world applications • Bilingual support'
              : 'دروس تفاعلية • تطبيقات واقعية • دعم ثنائي اللغة'
            }
          </p>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-blue-500 text-white border-0">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-3">
                  <BookOpen className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-2">{topics.length}</h3>
                <p className="text-blue-100">
                  {language === 'en' ? 'Math Topics' : 'مواضيع الرياضيات'}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-green-500 text-white border-0">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-3">
                  <Target className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-2">
                  {topics.reduce((total, topic) => total + getTotalLessons(topic), 0)}
                </h3>
                <p className="text-green-100">
                  {language === 'en' ? 'Interactive Lessons' : 'دروس تفاعلية'}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-purple-500 text-white border-0">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center mb-3">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-2">
                  {language === 'en' ? 'UAE Contextualized' : 'مخصص للسياق الإماراتي'}
                </h3>
                <p className="text-purple-100">
                  {language === 'en' ? 'Learning Content' : 'محتوى تعليمي'}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4 mb-12">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-3 text-lg">
              {language === 'en' ? 'Start Learning' : 'ابدأ التعلم'}
            </Button>
            <Link href="/progress">
              <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
                {t('nav.progress')}
              </Button>
            </Link>
          </div>

          {/* Overall Progress */}
          <Card className="max-w-2xl mx-auto mb-12 border-blue-200 dark:border-slate-700">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{t('progress.overall')}</span>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                  42%
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={42} className="h-3" />
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                {language === 'en' 
                  ? 'Keep going! You\'re doing great.' 
                  : 'استمر! أنت تفعل بشكل رائع.'
                }
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Topics Grid - Now First Content Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">
            {language === 'en' ? 'Math Topics' : 'مواضيع الرياضيات'}
          </h3>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            {language === 'en'
              ? 'Explore comprehensive mathematics topics designed for Grade 7 students'
              : 'استكشف مواضيع الرياضيات الشاملة المصممة لطلاب الصف السابع'
            }
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic) => {
            const Icon = iconMap[topic.icon as keyof typeof iconMap] || Calculator
            const firstLessonId = getFirstLessonId(topic)
            const totalLessons = getTotalLessons(topic)
            const totalDuration = getTotalDuration(topic)
            const progress = getProgress(topic)

            return (
              <Link key={topic.id} href={`/topic/${topic.id}`}>
                <Card className="group hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border-0 shadow-lg">
                  <div className={`h-1 ${topic.color}`}></div>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-3 rounded-lg ${topic.color} text-white shadow-md`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <Badge variant="secondary" className="bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300">
                        {totalLessons} {language === 'en' ? 'lessons' : 'دروس'}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl group-hover:text-blue-600 transition-colors font-bold">
                      {language === 'en' ? topic.titleEn : topic.titleAr}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {language === 'en' ? topic.descriptionEn : topic.descriptionAr}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600 dark:text-slate-400">
                          {t('topics.progress')}
                        </span>
                        <span className="font-medium">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                      <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
                        <span>
                          {language === 'en' 
                            ? `${Math.round(totalDuration / 45)} hours` 
                            : `${Math.round(totalDuration / 45)} ساعة`
                          }
                        </span>
                        <Button variant="ghost" size="sm" className="p-0 h-auto text-blue-600 hover:text-blue-700 font-medium">
                          {language === 'en' ? 'Start →' : 'ابدأ ←'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Geometry Tools Section */}
      <section className="container mx-auto px-4 py-12 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 rounded-3xl my-12">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">
            {language === 'en' ? 'Geometry Tools' : 'أدوات الهندسة'}
          </h3>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            {language === 'en'
              ? 'Interactive geometric drawing and measurement tools for exploring mathematical concepts'
              : 'أدوات رسم وقياس هندسية تفاعلية لاستكشاف المفاهيم الرياضية'
            }
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center border-0 shadow-lg bg-white dark:bg-slate-800">
            <CardHeader>
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mb-4">
                <Compass className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-xl">
                {language === 'en' ? 'Interactive Canvas' : 'لوحة تفاعلية'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                {language === 'en'
                  ? 'Draw and manipulate geometric shapes with our intuitive canvas interface.'
                  : 'ارسم وعالج الأشكال الهندسية بواجهة لوحة سهلة الاستخدام.'
                }
              </p>
              <Link href="/geometry">
                <Button className="w-full">
                  {language === 'en' ? 'Try Geometry Tools' : 'جرب أدوات الهندسة'}
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="text-center border-0 shadow-lg bg-white dark:bg-slate-800">
            <CardHeader>
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center mb-4">
                <Square className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-xl">
                {language === 'en' ? 'Shape Creation' : 'إنشاء الأشكال'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                {language === 'en'
                  ? 'Create triangles, circles, rectangles, polygons, and more with precision tools.'
                  : 'أنشئ مثلثات ودوائر ومستطيلات ومضلعات والمزيد بأدوات دقيقة.'
                }
              </p>
              <Link href="/geometry">
                <Button className="w-full">
                  {language === 'en' ? 'Create Shapes' : 'أنشئ أشكالاً'}
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="text-center border-0 shadow-lg bg-white dark:bg-slate-800">
            <CardHeader>
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mb-4">
                <Type className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-xl">
                {language === 'en' ? 'Math Annotations' : 'التعليقات الرياضية'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                {language === 'en'
                  ? 'Add mathematical equations, formulas, and explanations to your geometric work.'
                  : 'أضف معادلات رياضية وصيغاً وتفسيرات إلى عملك الهندسي.'
                }
              </p>
              <Link href="/geometry">
                <Button className="w-full">
                  {language === 'en' ? 'Add Annotations' : 'أضف تعليقات'}
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-12 bg-gradient-to-r from-blue-50 to-green-50 dark:from-slate-800 dark:to-slate-900 rounded-3xl my-12">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">
            {language === 'en' ? 'Why Choose Math Quest?' : 'لماذا تختار رحلة الرياضيات؟'}
          </h3>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            {language === 'en'
              ? 'Experience mathematics learning like never before'
              : 'اختبر تعلم الرياضيات كما لم يسبق لك من قبل'
            }
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center border-0 shadow-lg bg-white dark:bg-slate-800">
            <CardHeader>
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-4">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-xl">
                {language === 'en' ? 'Interactive Lessons' : 'دروس تفاعلية'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'en'
                  ? 'Engaging content with step-by-step explanations and real-world UAE examples.'
                  : 'محتوى جذاب مع شروحات خطوة بخطوة وأمثلة واقعية من الإمارات.'
                }
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-0 shadow-lg bg-white dark:bg-slate-800">
            <CardHeader>
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-xl">
                {language === 'en' ? 'AI-Powered Learning' : 'تعلم مدعوم بالذكاء الاصطناعي'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'en'
                  ? 'Personalized learning paths adapted to your progress and learning style.'
                  : 'مسارات تعلم مخصصة تتكيف مع تقدمك وأسلوب تعلمك.'
                }
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-0 shadow-lg bg-white dark:bg-slate-800">
            <CardHeader>
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-xl">
                {language === 'en' ? 'UAE Context' : 'السياق الإماراتي'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'en'
                  ? 'All examples and applications tailored to UAE culture and environment.'
                  : 'جميع الأمثلة والتطبيقات مخصصة للثقافة والبيئة الإماراتية.'
                }
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* UAE Applications Section */}
      <UAEApplications />

      {/* Footer */}
      <footer className="bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-600 dark:text-slate-400">
            {language === 'en' 
              ? '© 2024 Grade 7 Math Quest. Designed for UAE students. by George Padi Mantey, www.technosattechnologies.com' 
              : '© 2024 رحلة الرياضيات للصف السابع. مصمم لطلاب الإمارات. بواسطة جورج بادي مانتي، www.technosattechnologies.com'
            }
          </p>
        </div>
      </footer>
    </div>
  )
}