import { db } from './db'

async function main() {
  console.log('🔧 Fixing lesson exercises to use database instead of hardcoded questions...\n')

  // Get all concepts with their exercises from the database
  const concepts = await db.concept.findMany({
    include: {
      exercises: {
        include: {
          options: true
        },
        orderBy: {
          order: 'asc'
        }
      },
      lesson: {
        include: {
          topic: true
        }
      }
    },
    orderBy: {
      order: 'asc'
    }
  })

  console.log(`📊 Found ${concepts.length} concepts with exercises\n`)

  // Generate the practice questions mapping
  const questionsMap: Record<string, any[]> = {}

  concepts.forEach(concept => {
    const practiceQuestions = concept.exercises.map(exercise => {
      const baseQuestion = {
        id: exercise.id,
        type: exercise.type.toLowerCase() as 'multiple-choice' | 'input' | 'true-false',
        questionEn: exercise.questionEn,
        questionAr: exercise.questionAr,
        correctAnswer: exercise.answer,
        explanationEn: exercise.explanationEn,
        explanationAr: exercise.explanationAr,
        difficulty: exercise.difficulty <= 2 ? 'easy' : exercise.difficulty <= 4 ? 'medium' : 'hard' as const
      }

      // Add UAE context if available
      if (concept.uaeExampleEn && concept.uaeExampleAr) {
        baseQuestion.uaeContextEn = concept.uaeExampleEn
        baseQuestion.uaeContextAr = concept.uaeExampleAr
      }

      // Add options for multiple choice questions
      if (exercise.type === 'MULTIPLE_CHOICE' && exercise.options.length > 0) {
        (baseQuestion as any).options = exercise.options.map(option => ({
          id: option.id,
          textEn: option.optionEn,
          textAr: option.optionAr,
          correct: option.isCorrect
        }))
      }

      return baseQuestion
    })

    if (practiceQuestions.length > 0) {
      questionsMap[concept.titleEn] = practiceQuestions
      console.log(`✅ ${concept.lesson.topic.titleEn} > ${concept.lesson.titleEn} > ${concept.titleEn}: ${practiceQuestions.length} exercises`)
    }
  })

  console.log(`\n📝 Generated practice questions for ${Object.keys(questionsMap).length} concepts\n`)

  // Generate the updated lesson page content
  const updatedContent = `// This file was auto-generated to use database exercises instead of hardcoded questions
// Generated on: ${new Date().toISOString()}

'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, BookOpen, Target, Clock, CheckCircle, Calculator } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import InteractivePractice from '@/components/InteractivePractice'

interface Lesson {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  duration: number
  objectives: Array<{
    id: string
    objectiveEn: string
    objectiveAr: string
    order: number
  }>
  concepts: Array<{
    id: string
    titleEn: string
    titleAr: string
    definitionEn: string
    definitionAr: string
    exampleEn: string
    exampleAr: string
    uaeExampleEn: string
    uaeExampleAr: string
    order: number
  }>
}

// Database-driven practice questions
const getPracticeQuestions = (conceptTitle: string) => {
  const questionsMap: Record<string, any[]> = ${JSON.stringify(questionsMap, null, 2)}
  
  return questionsMap[conceptTitle] || []
}

export default function LessonPageRoute() {
  const params = useParams()
  const router = useRouter()
  const { language } = useLanguage()
  const [lesson, setLesson] = useState<Lesson | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const lessonId = params.id as string
        
        if (!lessonId) {
          throw new Error('No lesson ID provided')
        }

        const response = await fetch(\`/api/lessons/\${lessonId}\`)
        
        if (!response.ok) {
          throw new Error(\`Failed to fetch lesson: \${response.status}\`)
        }
        
        const data = await response.json()
        setLesson(data)
      } catch (err) {
        console.error('Error fetching lesson:', err)
        const errorMessage = err instanceof Error ? err.message : 'An error occurred'
        setError(errorMessage)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchLesson()
    }
  }, [params.id])

  const handleComplete = () => {
    alert(language === 'en' ? 'Lesson completed successfully!' : 'تم إكمال الدرس بنجاح!')
    router.push('/')
  }

  const handleBack = () => {
    router.back()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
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
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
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
              <div className="space-x-2">
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {language === 'en' ? 'Retry' : 'إعادة المحاولة'}
                </button>
                <button
                  onClick={handleBack}
                  className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors"
                >
                  {language === 'en' ? 'Back' : 'رجوع'}
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="text-slate-400 text-4xl mb-4">📚</div>
              <h2 className="text-xl font-semibold text-slate-600 dark:text-slate-400">
                {language === 'en' ? 'Lesson Not Found' : 'الدرس غير موجود'}
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                {language === 'en' 
                  ? 'The requested lesson could not be found.'
                  : 'لم يتم العثور على الدرس المطلوب.'
                }
              </p>
              <button
                onClick={() => router.push('/')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {language === 'en' ? 'Go Home' : 'العودة للصفحة الرئيسية'}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-blue-100 dark:border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleBack}
            className="mr-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {language === 'en' ? 'Back' : 'رجوع'}
          </Button>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                {language === 'en' ? lesson.titleEn : lesson.titleAr}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {language === 'en' ? 'Interactive Lesson' : 'درس تفاعلي'}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Lesson Overview */}
        <Card className="mb-8 border-0 shadow-lg">
          <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
          <CardHeader>
            <CardTitle className="text-2xl">
              {language === 'en' ? lesson.titleEn : lesson.titleAr}
            </CardTitle>
            <CardDescription className="text-base">
              {language === 'en' ? lesson.descriptionEn : lesson.descriptionAr}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {lesson.concepts?.length || 0}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {language === 'en' ? 'Concepts' : 'المفاهيم'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {lesson.duration}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {language === 'en' ? 'Minutes' : 'دقائق'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {lesson.objectives?.length || 0}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {language === 'en' ? 'Objectives' : 'الأهداف'}
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-6">
              <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
                <Clock className="w-4 h-4" />
                <span>{lesson.duration} {language === 'en' ? 'minutes' : 'دقيقة'}</span>
              </div>
              
              <Button 
                onClick={handleComplete}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                {language === 'en' ? 'Mark Complete' : 'تحديد كمكتمل'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Learning Objectives */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-blue-600" />
              <span>{language === 'en' ? 'Learning Objectives' : 'أهداف التعلم'}</span>
            </CardTitle>
            <CardDescription>
              {language === 'en' 
                ? 'By the end of this lesson, you will be able to:'
                : 'بنهاية هذا الدرس، ستكون قادرًا على:'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lesson.objectives?.sort((a, b) => a.order - b.order).map((objective, index) => (
                <div key={objective.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mt-0.5">
                    <span className="text-sm font-bold text-white">
                      {index + 1}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed flex-1">
                    {language === 'en' ? objective.objectiveEn : objective.objectiveAr}
                  </p>
                </div>
              )) || (
                <p className="text-slate-500 italic">
                  {language === 'en' ? 'No objectives available' : 'لا توجد أهداف متاحة'}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Key Concepts with Interactive Practice */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center space-x-2">
            <Calculator className="w-6 h-6 text-green-600" />
            <span>{language === 'en' ? 'Key Concepts' : 'المفاهيم الرئيسية'}</span>
          </h2>
          
          {lesson.concepts?.sort((a, b) => a.order - b.order).map((concept, index) => (
            <div key={concept.id} className="space-y-4">
              {/* Concept Card */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                      <Calculator className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">
                        {language === 'en' ? concept.titleEn : concept.titleAr}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-700 dark:text-slate-300 mb-4 leading-relaxed">
                    {language === 'en' ? concept.definitionEn : concept.definitionAr}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                      <h4 className="font-semibold text-slate-800 dark:text-white mb-2 flex items-center space-x-2">
                        <BookOpen className="w-4 h-4" />
                        <span>{language === 'en' ? 'Example:' : 'مثال:'}</span>
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                        {language === 'en' ? concept.exampleEn : concept.exampleAr}
                      </p>
                    </div>
                    
                    <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg">
                      <h4 className="font-semibold text-amber-800 dark:text-amber-300 mb-2 flex items-center space-x-2">
                        <BookOpen className="w-4 h-4" />
                        <span>{language === 'en' ? 'UAE Example:' : 'مثال من الإمارات:'}</span>
                      </h4>
                      <p className="text-amber-700 dark:text-amber-300 text-sm leading-relaxed">
                        {language === 'en' ? concept.uaeExampleEn : concept.uaeExampleAr}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Interactive Practice */}
              <InteractivePractice
                conceptId={concept.id}
                conceptTitleEn={concept.titleEn}
                conceptTitleAr={concept.titleAr}
                questions={getPracticeQuestions(concept.titleEn)}
              />
            </div>
          )) || (
            <Card className="border-0 shadow-lg">
              <CardContent className="py-12">
                <p className="text-slate-500 italic text-center">
                  {language === 'en' ? 'No concepts available' : 'لا توجد مفاهيم متاحة'}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}`

  console.log('✅ Generated updated lesson page content')
  console.log('📝 Please replace the content of /src/app/lesson/[id]/page.tsx with the generated content')
  console.log('🔧 This will fix all "Coming soon" practice questions by using database exercises')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })