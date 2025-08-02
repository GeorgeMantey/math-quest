'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CheckCircle, AlertCircle, ArrowRight, ArrowLeft, Lightbulb, Target } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface ExpressionStep {
  id: string
  instructionEn: string
  instructionAr: string
  hintEn: string
  hintAr: string
  expectedAnswer: string
  explanationEn: string
  explanationAr: string
  type: 'select' | 'input' | 'build'
  options?: Array<{ value: string; labelEn: string; labelAr: string }>
}

interface ExpressionLesson {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  targetExpression: string
  steps: ExpressionStep[]
  variables: Array<{ name: string; value: number; descriptionEn: string; descriptionAr: string }>
}

const StepByStepExpressionBuilder = () => {
  const { language } = useLanguage()
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({})
  const [showHints, setShowHints] = useState<Record<string, boolean>>({})
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set())
  const [lessonCompleted, setLessonCompleted] = useState(false)
  const [currentExpression, setCurrentExpression] = useState<string>('')

  const lessons: ExpressionLesson[] = [
    {
      id: 'taxi_fare_builder',
      titleEn: 'Build Taxi Fare Expression',
      titleAr: 'بناء تعبير أجرة سيارة الأجرة',
      descriptionEn: 'Learn to build expressions for real-world problems',
      descriptionAr: 'تعلم بناء التعبيرات للمشاكل الواقعية',
      targetExpression: '5 + 2 * x',
      variables: [
        { name: 'x', value: 10, descriptionEn: 'Distance in km', descriptionAr: 'المسافة بالكيلومتر' }
      ],
      steps: [
        {
          id: 'step_1',
          instructionEn: 'What represents the base fare of AED 5?',
          instructionAr: 'ماذا يمثل الأجر الأساسي البالغ 5 دراهم؟',
          hintEn: 'This is a constant value that doesn\'t change',
          hintAr: 'هذه قيمة ثابتة لا تتغير',
          expectedAnswer: '5',
          explanationEn: 'The base fare is a constant value of 5 dirhams.',
          explanationAr: 'الأجر الأساسي هو قيمة ثابتة قدرها 5 دراهم.',
          type: 'input'
        },
        {
          id: 'step_2',
          instructionEn: 'What represents the cost per kilometer?',
          instructionAr: 'ماذا يمثل التكلفة لكل كيلومتر؟',
          hintEn: 'This is also a constant rate per kilometer',
          hintAr: 'هذا أيضًا معدل ثابت لكل كيلومتر',
          expectedAnswer: '2',
          explanationEn: 'The cost per kilometer is 2 dirhams.',
          explanationAr: 'التكلفة لكل كيلومتر هي 2 درهم.',
          type: 'input'
        },
        {
          id: 'step_3',
          instructionEn: 'What variable represents the distance?',
          instructionAr: 'ماذا يمثل المتغير المسافة؟',
          hintEn: 'Variables are usually represented by letters like x, y, z',
          hintAr: 'المتغيرات عادة ما تمثل بحروف مثل س، ص، ع',
          expectedAnswer: 'x',
          explanationEn: 'We use x to represent the unknown distance in kilometers.',
          explanationAr: 'نستخدم س لتمثيل المسافة غير المعروفة بالكيلومترات.',
          type: 'input'
        },
        {
          id: 'step_4',
          instructionEn: 'Which operation combines the per-km cost with distance?',
          instructionAr: 'أي عملية تجمع تكلفة الكيلومتر مع المسافة؟',
          hintEn: 'To get total cost for distance, we multiply rate by distance',
          hintAr: 'للحصول على التكلفة الإجمالية للمسافة، نضرب المعدل في المسافة',
          expectedAnswer: '*',
          explanationEn: 'Multiplication combines the rate per km with the number of km.',
          explanationAr: 'الضرب يجمع المعدل لكل كم مع عدد الكيلومترات.',
          type: 'select',
          options: [
            { value: '+', labelEn: 'Addition (+)', labelAr: 'جمع (+)' },
            { value: '-', labelEn: 'Subtraction (-)', labelAr: 'طرح (-)' },
            { value: '*', labelEn: 'Multiplication (×)', labelAr: 'ضرب (×)' },
            { value: '/', labelEn: 'Division (÷)', labelAr: 'قسمة (÷)' }
          ]
        },
        {
          id: 'step_5',
          instructionEn: 'Which operation adds the base fare to the distance cost?',
          instructionAr: 'أي عملية تضيف الأجر الأساسي إلى تكلفة المسافة؟',
          hintEn: 'We need to combine two different costs',
          hintAr: 'نحن بحاجة إلى دمج تكلفين مختلفتين',
          expectedAnswer: '+',
          explanationEn: 'Addition combines the base fare with the distance cost.',
          explanationAr: 'الجمع يدمج الأجر الأساسي مع تكلفة المسافة.',
          type: 'select',
          options: [
            { value: '+', labelEn: 'Addition (+)', labelAr: 'جمع (+)' },
            { value: '-', labelEn: 'Subtraction (-)', labelAr: 'طرح (-)' },
            { value: '*', labelEn: 'Multiplication (×)', labelAr: 'ضرب (×)' },
            { value: '/', labelEn: 'Division (÷)', labelAr: 'قسمة (÷)' }
          ]
        },
        {
          id: 'step_6',
          instructionEn: 'Build the complete expression: base fare + (cost per km × distance)',
          instructionAr: 'ابني التعبير الكامل: الأجر الأساسي + (التكلفة لكل كم × المسافة)',
          hintEn: 'Use the values and operations you identified in previous steps',
          hintAr: 'استخدم القيم والعمليات التي حددتها في الخطوات السابقة',
          expectedAnswer: '5 + 2 * x',
          explanationEn: 'The complete expression is 5 + 2 * x, which calculates the total taxi fare.',
          explanationAr: 'التعبير الكامل هو 5 + 2 * س، الذي يحسب أجرة سيارة الأجرة الإجمالية.',
          type: 'build'
        }
      ]
    },
    {
      id: 'vat_expression_builder',
      titleEn: 'Build VAT Expression',
      titleAr: 'بناء تعبير ضريبة القيمة المضافة',
      descriptionEn: 'Create expressions for calculating VAT',
      descriptionAr: 'إنشاء تعبيرات لحساب ضريبة القيمة المضافة',
      targetExpression: 'price * 1.05',
      variables: [
        { name: 'price', value: 1000, descriptionEn: 'Original price', descriptionAr: 'السعر الأصلي' }
      ],
      steps: [
        {
          id: 'vat_step_1',
          instructionEn: 'What is the VAT rate in UAE?',
          instructionAr: 'ما هو معدل ضريبة القيمة المضافة في الإمارات؟',
          hintEn: 'UAE VAT is 5% of the original price',
          hintAr: 'ضريبة القيمة المضافة في الإمارات هي 5% من السعر الأصلي',
          expectedAnswer: '5',
          explanationEn: 'The VAT rate in UAE is 5%.',
          explanationAr: 'معدل ضريبة القيمة المضافة في الإمارات هو 5%.',
          type: 'input'
        },
        {
          id: 'vat_step_2',
          instructionEn: 'What decimal represents 5%?',
          instructionAr: 'ما العدد العشري الذي يمثل 5%؟',
          hintEn: 'To convert percentage to decimal, divide by 100',
          hintAr: 'لتحويل النسبة المئوية إلى عدد عشري، اقسم على 100',
          expectedAnswer: '0.05',
          explanationEn: '5% as a decimal is 0.05.',
          explanationAr: '5% كعدد عشري هي 0.05.',
          type: 'input'
        },
        {
          id: 'vat_step_3',
          instructionEn: 'What multiplier includes the original price plus 5% VAT?',
          instructionAr: 'ما المضاعف الذي يشمل السعر الأصلي بالإضافة إلى 5% ضريبة القيمة المضافة؟',
          hintEn: 'Original price (100%) + VAT (5%) = 105%',
          hintAr: 'السعر الأصلي (100%) + الضريبة (5%) = 105%',
          expectedAnswer: '1.05',
          explanationEn: '1.05 represents 105% (100% original + 5% VAT).',
          explanationAr: '1.05 تمثل 105% (100% أصلي + 5% ضريبة).',
          type: 'input'
        },
        {
          id: 'vat_step_4',
          instructionEn: 'Build the expression: original price × VAT multiplier',
          instructionAr: 'ابني التعبير: السعر الأصلي × مضاعف الضريبة',
          hintEn: 'Multiply the price by 1.05 to include VAT',
          hintAr: 'اضرب السعر في 1.05 لتشمل الضريبة',
          expectedAnswer: 'price * 1.05',
          explanationEn: 'The expression price * 1.05 calculates the total including VAT.',
          explanationAr: 'التعبير price * 1.05 يحسب الإجمالي شاملًا الضريبة.',
          type: 'build'
        }
      ]
    }
  ]

  const [currentLesson, setCurrentLesson] = useState<ExpressionLesson>(lessons[0])
  const currentStep = currentLesson?.steps?.[currentStepIndex]

  const handleAnswerSubmit = (stepId: string, answer: string) => {
    setUserAnswers(prev => ({ ...prev, [stepId]: answer }))

    if (currentStep && answer.toLowerCase().trim() === currentStep.expectedAnswer.toLowerCase()) {
      setCompletedSteps(prev => new Set([...prev, stepId]))
      
      if (currentStepIndex < currentLesson.steps.length - 1) {
        setCurrentStepIndex(prev => prev + 1)
      } else {
        setLessonCompleted(true)
      }
    }
  }

  const handleStepNavigation = (direction: 'next' | 'prev') => {
    if (direction === 'next' && currentStepIndex < currentLesson.steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1)
    } else if (direction === 'prev' && currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1)
    }
  }

  const toggleHint = (stepId: string) => {
    setShowHints(prev => ({ ...prev, [stepId]: !prev[stepId] }))
  }

  const resetLesson = () => {
    setCurrentStepIndex(0)
    setUserAnswers({})
    setShowHints({})
    setCompletedSteps(new Set())
    setLessonCompleted(false)
    setCurrentExpression('')
  }

  const progress = currentLesson?.steps?.length ? (completedSteps.size / currentLesson.steps.length) * 100 : 0

  if (!currentStep) {
    return (
      <div className="w-full max-w-4xl mx-auto p-4">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="text-gray-500">
              {language === 'en' ? 'Loading lesson...' : 'جاري تحميل الدرس...'}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-6 w-6" />
            {language === 'en' ? currentLesson.titleEn : currentLesson.titleAr}
          </CardTitle>
          <CardDescription>
            {language === 'en' ? currentLesson.descriptionEn : currentLesson.descriptionAr}
          </CardDescription>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>{language === 'en' ? 'Progress' : 'التقدم'}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="lesson" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="lesson">
                {language === 'en' ? 'Lesson' : 'الدرس'}
              </TabsTrigger>
              <TabsTrigger value="practice">
                {language === 'en' ? 'Practice' : 'تدريب'}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="lesson" className="space-y-6">
              {lessonCompleted ? (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-green-800">
                    {language === 'en' ? 'Lesson Completed!' : 'أكملت الدرس!'}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'en' 
                      ? `You've successfully built the expression: ${currentLesson.targetExpression}`
                      : `لقد قمت ببناء التعبير بنجاح: ${currentLesson.targetExpression}`
                    }
                  </p>
                  <div className="space-y-2">
                    <Button onClick={resetLesson} variant="outline">
                      {language === 'en' ? 'Try Again' : 'حاول مرة أخرى'}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Step Navigation */}
                  <div className="flex justify-between items-center">
                    <Button
                      variant="outline"
                      onClick={() => handleStepNavigation('prev')}
                      disabled={currentStepIndex === 0}
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      {language === 'en' ? 'Previous' : 'السابق'}
                    </Button>
                    <span className="text-sm text-gray-500">
                      {language === 'en' ? `Step ${currentStepIndex + 1} of ${currentLesson.steps.length}` : `الخطوة ${currentStepIndex + 1} من ${currentLesson.steps.length}`}
                    </span>
                    <Button
                      variant="outline"
                      onClick={() => handleStepNavigation('next')}
                      disabled={currentStepIndex === currentLesson.steps.length - 1}
                    >
                      {language === 'en' ? 'Next' : 'التالي'}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>

                  {/* Current Step */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        {language === 'en' ? currentStep.instructionEn : currentStep.instructionAr}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Hint */}
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleHint(currentStep.id)}
                          className="text-blue-600"
                        >
                          <Lightbulb className="h-4 w-4 mr-2" />
                          {language === 'en' ? 'Show Hint' : 'إظهار تلميح'}
                        </Button>
                      </div>

                      {showHints[currentStep.id] && (
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="text-sm text-blue-700">
                            {language === 'en' ? currentStep.hintEn : currentStep.hintAr}
                          </p>
                        </div>
                      )}

                      {/* Answer Input */}
                      {currentStep.type === 'input' && (
                        <div className="space-y-2">
                          <Input
                            placeholder={language === 'en' ? 'Enter your answer...' : 'أدخل إجابتك...'}
                            value={userAnswers[currentStep.id] || ''}
                            onChange={(e) => handleAnswerSubmit(currentStep.id, e.target.value)}
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                handleAnswerSubmit(currentStep.id, (e.target as HTMLInputElement).value)
                              }
                            }}
                          />
                        </div>
                      )}

                      {currentStep.type === 'select' && currentStep.options && (
                        <div className="grid grid-cols-2 gap-2">
                          {currentStep.options.map((option) => (
                            <Button
                              key={option.value}
                              variant="outline"
                              className="h-auto p-4 text-left"
                              onClick={() => handleAnswerSubmit(currentStep.id, option.value)}
                            >
                              <div>
                                <div className="font-mono text-lg">{option.value}</div>
                                <div className="text-sm text-gray-500">
                                  {language === 'en' ? option.labelEn : option.labelAr}
                                </div>
                              </div>
                            </Button>
                          ))}
                        </div>
                      )}

                      {currentStep.type === 'build' && (
                        <div className="space-y-2">
                          <Input
                            placeholder={language === 'en' ? 'Build your expression...' : 'ابني تعبيرك...'}
                            value={userAnswers[currentStep.id] || ''}
                            onChange={(e) => handleAnswerSubmit(currentStep.id, e.target.value)}
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                handleAnswerSubmit(currentStep.id, (e.target as HTMLInputElement).value)
                              }
                            }}
                          />
                          <p className="text-sm text-gray-500">
                            {language === 'en' ? 'Example: 5 + 2 * x' : 'مثال: 5 + 2 * س'}
                          </p>
                        </div>
                      )}

                      {/* Feedback */}
                      {userAnswers[currentStep.id] && (
                        <div className={`p-3 rounded-lg ${
                          completedSteps.has(currentStep.id) 
                            ? 'bg-green-50 border border-green-200' 
                            : 'bg-red-50 border border-red-200'
                        }`}>
                          <div className="flex items-center gap-2">
                            {completedSteps.has(currentStep.id) ? (
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            ) : (
                              <AlertCircle className="h-5 w-5 text-red-600" />
                            )}
                            <span className={`font-medium ${
                              completedSteps.has(currentStep.id) ? 'text-green-800' : 'text-red-800'
                            }`}>
                              {completedSteps.has(currentStep.id) 
                                ? (language === 'en' ? 'Correct!' : 'صحيح!')
                                : (language === 'en' ? 'Try again' : 'حاول مرة أخرى')
                              }
                            </span>
                          </div>
                          {completedSteps.has(currentStep.id) && (
                            <p className="text-sm text-green-700 mt-2">
                              {language === 'en' ? currentStep.explanationEn : currentStep.explanationAr}
                            </p>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )}
            </TabsContent>

            <TabsContent value="practice" className="space-y-4">
              <div className="grid gap-4">
                {lessons.map((lesson) => (
                  <Card 
                    key={lesson.id} 
                    className={`cursor-pointer transition-colors ${
                      currentLesson.id === lesson.id ? 'ring-2 ring-blue-500' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => {
                      setCurrentLesson(lesson)
                      resetLesson()
                    }}
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">
                        {language === 'en' ? lesson.titleEn : lesson.titleAr}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="font-mono text-lg mb-2">
                        {lesson.targetExpression}
                      </div>
                      <p className="text-sm text-gray-600">
                        {language === 'en' ? lesson.descriptionEn : lesson.descriptionAr}
                      </p>
                      <div className="mt-2">
                        <Badge variant="outline">
                          {lesson.steps.length} {language === 'en' ? 'steps' : 'خطوات'}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

export default StepByStepExpressionBuilder