'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { useLanguage } from '@/contexts/LanguageContext'
import ExerciseComponent from './ExerciseComponent'
import AIExerciseGenerator from './AIExerciseGenerator'
import { Target, BookOpen, Calculator, TrendingUp, CheckCircle, Clock, Award } from 'lucide-react'

interface LearningObjective {
  id: string
  objectiveEn: string
  objectiveAr: string
  order: number
}

interface Concept {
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
}

interface Exercise {
  id: string
  type: 'MULTIPLE_CHOICE' | 'NUMERICAL_ANSWER' | 'TEXT_ANSWER' | 'TRUE_FALSE' | 'FILL_IN_BLANK'
  questionEn: string
  questionAr: string
  answer: string
  explanationEn: string
  explanationAr: string
  difficulty: number
  options?: Array<{
    id: string
    optionEn: string
    optionAr: string
    isCorrect: boolean
    order: number
  }>
}

interface Lesson {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  duration: number
  objectives: LearningObjective[]
  concepts: Concept[]
}

interface LessonPageProps {
  lesson: Lesson
  onComplete?: () => void
  onNext?: () => void
  onPrevious?: () => void
}

export default function LessonPage({ lesson, onComplete, onNext, onPrevious }: LessonPageProps) {
  const { language, isRTL, t } = useLanguage()
  const [currentTab, setCurrentTab] = useState('objectives')
  const [completedConcepts, setCompletedConcepts] = useState<Set<string>>(new Set())
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [exercisesLoading, setExercisesLoading] = useState(true)
  const [startTime] = useState(Date.now())

  const isConceptCompleted = (conceptId: string) => completedConcepts.has(conceptId)

  const markConceptCompleted = (conceptId: string) => {
    const newCompleted = new Set(completedConcepts)
    newCompleted.add(conceptId)
    setCompletedConcepts(newCompleted)
  }

  const progress = lesson.concepts?.length ? (completedConcepts.size / lesson.concepts.length) * 100 : 0

  const formatDuration = (minutes: number) => {
    const safeMinutes = minutes ?? 0
    const hours = Math.floor(safeMinutes / 60)
    const mins = safeMinutes % 60
    if (hours > 0) {
      return language === 'en' ? `${hours}h ${mins}m` : `${hours}س ${mins}د`
    }
    return language === 'en' ? `${mins} minutes` : `${mins} دقيقة`
  }

  // Fetch exercises for this lesson
  useEffect(() => {
    const fetchExercises = async () => {
      try {
        setExercisesLoading(true)
        const response = await fetch(`/api/exercises?lessonId=${lesson.id ?? ''}`)
        if (response.ok) {
          const data = await response.json()
          setExercises(data)
        }
      } catch (error) {
        console.error('Error fetching exercises:', error)
      } finally {
        setExercisesLoading(false)
      }
    }

    if (currentTab === 'exercises' && exercises.length === 0) {
      fetchExercises()
    }
  }, [currentTab, lesson.id, exercises.length])

  const handleExercisesComplete = (score: number, totalExercises: number) => {
    alert(
      language === 'en' 
        ? `Exercises completed! Your score: ${score}% (${Math.round(score * totalExercises / 100)}/${totalExercises})`
        : `اكتملت التمارين! درجتك: ${score}% (${Math.round(score * totalExercises / 100)}/${totalExercises})`
    )
  }

  return (
    <div className={`max-w-6xl mx-auto p-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Lesson Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
                {lesson[`title${language === 'en' ? 'En' : 'Ar'}` as keyof Lesson]}
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                {lesson[`description${language === 'en' ? 'En' : 'Ar'}` as keyof Lesson]}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-lg">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(lesson.duration ?? 0)}</span>
            </div>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 px-3 py-1">
              {lesson.concepts?.length || 0} {t('lessons.concepts')}
            </Badge>
          </div>
        </div>

        {/* Progress Bar */}
        <Card className="mb-6 border-0 shadow-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {t('progress.overall')}
              </span>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {Math.round(progress)}%
              </span>
            </div>
            <Progress value={progress} className="h-3" />
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              {completedConcepts.size} {t('progress.completed')} {language === 'en' ? 'of' : 'من'} {lesson.concepts?.length || 0} {t('lessons.concepts')}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center mb-6">
        <Button variant="outline" onClick={onPrevious} disabled={!onPrevious} className="px-6 py-2">
          {t('common.previous')}
        </Button>
        
        <div className="flex space-x-2">
          <Button
            variant={currentTab === 'objectives' ? 'default' : 'outline'}
            onClick={() => setCurrentTab('objectives')}
            className={`flex items-center space-x-2 px-4 py-2 ${
              currentTab === 'objectives' 
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white' 
                : ''
            }`}
          >
            <Target className="w-4 h-4" />
            <span>{t('lessons.objectives')}</span>
          </Button>
          <Button
            variant={currentTab === 'concepts' ? 'default' : 'outline'}
            onClick={() => setCurrentTab('concepts')}
            className={`flex items-center space-x-2 px-4 py-2 ${
              currentTab === 'concepts' 
                ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white' 
                : ''
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{t('lessons.concepts')}</span>
          </Button>
          <Button
            variant={currentTab === 'exercises' ? 'default' : 'outline'}
            onClick={() => setCurrentTab('exercises')}
            className={`flex items-center space-x-2 px-4 py-2 ${
              currentTab === 'exercises' 
                ? 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white' 
                : ''
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>{t('lessons.exercises')}</span>
            {exercises.length > 0 && (
              <Badge variant="secondary" className="ml-2 bg-white/20 text-white border-white/30">
                {exercises.length}
              </Badge>
            )}
          </Button>
        </div>

        <Button onClick={onNext} disabled={!onNext} className="px-6 py-2">
          {t('common.next')}
        </Button>
      </div>

      {/* Content Tabs */}
      <Tabs value={currentTab} onValueChange={setCurrentTab}>
        <TabsContent value="objectives" className="space-y-4">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-800 dark:to-slate-900">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <span>{t('lessons.objectives')}</span>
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
                {lesson.objectives
                  ?.sort((a, b) => a.order - b.order)
                  .map((objective, index) => (
                    <div key={objective.id} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mt-0.5 shadow-md">
                        <span className="text-sm font-bold text-white">
                          {index + 1}
                        </span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed flex-1">
                        {objective[`objective${language === 'en' ? 'En' : 'Ar'}` as keyof LearningObjective]}
                      </p>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="concepts" className="space-y-6">
          {lesson.concepts
            ?.sort((a, b) => a.order - b.order)
            .map((concept, index) => (
              <Card key={concept.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className={`h-1 ${
                  isConceptCompleted(concept.id) 
                    ? 'bg-gradient-to-r from-green-500 to-green-600' 
                    : 'bg-gradient-to-r from-blue-500 to-blue-600'
                }`}></div>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-md ${
                        isConceptCompleted(concept.id) 
                          ? 'bg-gradient-to-br from-green-500 to-green-600' 
                          : 'bg-gradient-to-br from-blue-500 to-blue-600'
                      }`}>
                        {isConceptCompleted(concept.id) ? (
                          <CheckCircle className="w-5 h-5 text-white" />
                        ) : (
                          <Calculator className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <div>
                        <CardTitle className="text-xl font-bold">
                          {concept[`title${language === 'en' ? 'En' : 'Ar'}` as keyof Concept]}
                        </CardTitle>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {language === 'en' ? `Concept ${index + 1}` : `المفهوم ${index + 1}`}
                        </p>
                      </div>
                    </div>
                    {isConceptCompleted(concept.id) && (
                      <Badge variant="secondary" className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-3 py-1">
                        {t('progress.completed')}
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Definition */}
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-white mb-2 flex items-center space-x-2">
                      <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900 rounded flex items-center justify-center">
                        <BookOpen className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                      </div>
                      <span>{language === 'en' ? 'Definition' : 'التعريف'}</span>
                    </h4>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed bg-gradient-to-r from-blue-50 to-blue-100 dark:from-slate-800 dark:to-slate-700 p-4 rounded-lg border-l-4 border-blue-500">
                      {concept[`definition${language === 'en' ? 'En' : 'Ar'}` as keyof Concept]}
                    </p>
                  </div>

                  {/* Example */}
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-white mb-2 flex items-center space-x-2">
                      <div className="w-5 h-5 bg-green-100 dark:bg-green-900 rounded flex items-center justify-center">
                        <Target className="w-3 h-3 text-green-600 dark:text-green-400" />
                      </div>
                      <span>{language === 'en' ? 'Example' : 'مثال'}</span>
                    </h4>
                    <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-lg border-l-4 border-green-500">
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {concept[`example${language === 'en' ? 'En' : 'Ar'}` as keyof Concept]}
                      </p>
                    </div>
                  </div>

                  {/* UAE Example */}
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-white mb-2 flex items-center space-x-2">
                      <div className="w-5 h-5 bg-amber-100 dark:bg-amber-900 rounded flex items-center justify-center">
                        <Award className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                      </div>
                      <span>{t('uae.example')}</span>
                    </h4>
                    <div className="bg-gradient-to-r from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 p-4 rounded-lg border-l-4 border-amber-500">
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {concept[`uaeExample${language === 'en' ? 'En' : 'Ar'}` as keyof Concept]}
                      </p>
                    </div>
                  </div>

                  {/* Mark Complete Button */}
                  {!isConceptCompleted(concept.id) && (
                    <div className="pt-4">
                      <Button 
                        onClick={() => markConceptCompleted(concept.id)}
                        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        {language === 'en' ? 'Mark as Completed' : 'تحديد كمكتمل'}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
        </TabsContent>

        <TabsContent value="exercises" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Exercise Component */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg">
                    <Calculator className="w-5 h-5 text-white" />
                  </div>
                  <span>{t('lessons.exercises')}</span>
                </CardTitle>
                <CardDescription>
                  {language === 'en' 
                    ? 'Practice what you\'ve learned with interactive exercises'
                    : 'مارس ما تعلمته مع تمارين تفاعلية'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                {exercisesLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
                    <p className="text-slate-600 dark:text-slate-400">
                      {t('common.loading')}
                    </p>
                  </div>
                ) : exercises.length > 0 ? (
                  <ExerciseComponent 
                    exercises={exercises} 
                    onComplete={handleExercisesComplete}
                  />
                ) : (
                  <div className="text-center py-8">
                    <div className="text-slate-400 text-4xl mb-4">📝</div>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      {language === 'en' 
                        ? 'No exercises available for this lesson yet.'
                        : 'لا توجد تمارين متاحة لهذا الدرس بعد.'
                      }
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* AI Exercise Generator */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className="p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <span>{t('ai.generator')}</span>
                </CardTitle>
                <CardDescription>
                  {language === 'en' 
                    ? 'Generate personalized practice exercises with AI'
                    : 'إنشاء تمارين ممارسة مخصصة باستخدام الذكاء الاصطناعي'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AIExerciseGenerator lessonId={lesson.id ?? ''} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}