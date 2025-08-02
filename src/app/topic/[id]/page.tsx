'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, Clock, BookOpen, Target, CheckCircle, Play, MapPin, Calculator } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import UAEExamples from '@/components/UAEExamples'
import UAERealWorldApplications from '@/components/UAERealWorldApplications'

interface Lesson {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  duration: number
  order: number
  _count: {
    concepts: number
    objectives: number
  }
}

interface Topic {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  color: string
  icon: string
  lessons: Lesson[]
}

export default function TopicPage() {
  const params = useParams()
  const router = useRouter()
  const { language, t } = useLanguage()
  const [topic, setTopic] = useState<Topic | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTopic = async (topicId: string) => {
      try {
        const response = await fetch('/api/topics')
        if (!response.ok) {
          throw new Error('Failed to fetch topics')
        }
        const topics: Topic[] = await response.json()
        const foundTopic = topics.find(t => t.id === topicId)
        
        if (!foundTopic) {
          throw new Error('Topic not found')
        }
        
        setTopic(foundTopic)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    const handleParams = async () => {
      const resolvedParams = await params
      const topicId = Array.isArray(resolvedParams.id) ? resolvedParams.id[0] : resolvedParams.id
      if (topicId) {
        fetchTopic(topicId)
      }
    }
    
    handleParams()
  }, [params])

  const getProgress = (lessonId: string) => {
    // Mock progress - in a real app this would come from user progress data
    return Math.floor(Math.random() * 100)
  }

  const getTopicProgress = () => {
    if (!topic || !topic.lessons || topic.lessons.length === 0) return 0
    const totalProgress = topic.lessons.reduce((sum, lesson) => sum + getProgress(lesson.id), 0)
    return Math.round(totalProgress / topic.lessons.length)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-slate-600 dark:text-slate-400">
                {t('common.loading')}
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
                {t('messages.error')}
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                {error}
              </p>
              <button
                onClick={() => router.back()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {t('common.previous')}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!topic) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="text-slate-400 text-4xl mb-4">📚</div>
              <h2 className="text-xl font-semibold text-slate-600 dark:text-slate-400">
                {language === 'en' ? 'Topic Not Found' : 'الموضوع غير موجود'}
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                {language === 'en' 
                  ? 'The requested topic could not be found.'
                  : 'لم يتم العثور على الموضوع المطلوب.'
                }
              </p>
              <button
                onClick={() => router.push('/')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {t('nav.home')}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-blue-100 dark:border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.back()}
            className="mr-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('common.previous')}
          </Button>
          
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-lg ${topic.color || 'bg-blue-600'} flex items-center justify-center`}>
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                {language === 'en' ? (topic.titleEn ?? 'Unknown Topic') : (topic.titleAr ?? 'موضوع غير معروف')}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {topic.lessons?.length || 0} {language === 'en' ? 'lessons' : 'دروس'}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Topic Overview */}
        <Card className="mb-8 border-0 shadow-lg">
          <div className={`h-2 ${topic.color || 'bg-blue-600'}`}></div>
          <CardHeader>
            <CardTitle className="text-2xl">
              {language === 'en' ? (topic.titleEn ?? 'Unknown Topic') : (topic.titleAr ?? 'موضوع غير معروف')}
            </CardTitle>
            <CardDescription className="text-base">
              {language === 'en' ? (topic.descriptionEn ?? 'No description available') : (topic.descriptionAr ?? 'لا يوجد وصف')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {topic.lessons?.length || 0}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {language === 'en' ? 'Total Lessons' : 'إجمالي الدروس'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {Math.round((topic.lessons?.reduce((total, lesson) => total + (lesson.duration ?? 0), 0) || 0) / 45)}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {language === 'en' ? 'Hours' : 'ساعات'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {getTopicProgress()}%
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {language === 'en' ? 'Complete' : 'مكتمل'}
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-600 dark:text-slate-400">
                  {t('topics.progress')}
                </span>
                <span className="font-medium">{getTopicProgress()}%</span>
              </div>
              <Progress value={getTopicProgress()} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="lessons" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="lessons" className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4" />
              <span>{language === 'en' ? 'Lessons' : 'الدروس'}</span>
            </TabsTrigger>
            <TabsTrigger value="examples" className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>{t('uae.examples')}</span>
            </TabsTrigger>
            <TabsTrigger value="ai-solver" className="flex items-center space-x-2">
              <Calculator className="w-4 h-4" />
              <span>{t('uae.aiSolver')}</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="lessons" className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
              {language === 'en' ? 'Lessons' : 'الدروس'}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topic.lessons.map((lesson, index) => {
                const progress = lesson.id ? getProgress(lesson.id) : 0
                const isCompleted = progress === 100
                
                return (
                  <Link key={lesson.id} href={lesson.id ? `/lesson/${lesson.id}` : '#'}>
                    <Card className="group hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border-0 shadow-lg">
                      <div className={`h-1 ${topic.color || 'bg-blue-600'}`}></div>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between mb-3">
                          <div className={`w-8 h-8 rounded-full ${topic.color || 'bg-blue-600'} flex items-center justify-center text-white font-bold text-sm`}>
                            {index + 1}
                          </div>
                          <div className="flex items-center space-x-2">
                            {isCompleted && (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            )}
                            <Badge variant="secondary" className="text-xs">
                              {Math.round((lesson.duration ?? 0) / 45)} {language === 'en' ? 'min' : 'دقيقة'}
                            </Badge>
                          </div>
                        </div>
                        <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                          {language === 'en' ? (lesson.titleEn ?? 'Untitled Lesson') : (lesson.titleAr ?? 'درس بدون عنوان')}
                        </CardTitle>
                        <CardDescription className="text-sm line-clamp-2">
                          {language === 'en' ? (lesson.descriptionEn ?? 'No description available') : (lesson.descriptionAr ?? 'لا يوجد وصف')}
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
                          
                          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                <Target className="w-3 h-3" />
                                <span>{lesson._count?.concepts || 0}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <BookOpen className="w-3 h-3" />
                                <span>{lesson._count?.objectives || 0}</span>
                              </div>
                            </div>
                            
                            <Button variant="ghost" size="sm" className="p-0 h-auto text-blue-600 hover:text-blue-700 font-medium">
                              <Play className="w-3 h-3 mr-1" />
                              {language === 'en' ? 'Start' : 'ابدأ'}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="examples" className="space-y-6">
            <UAEExamples topic={language === 'en' ? topic.titleEn : topic.titleAr} />
          </TabsContent>

          <TabsContent value="ai-solver" className="space-y-6">
            <UAERealWorldApplications />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}