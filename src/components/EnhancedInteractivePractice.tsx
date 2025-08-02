'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Calculator, 
  CheckCircle, 
  XCircle, 
  RotateCcw, 
  ChevronDown, 
  ChevronUp,
  Trophy,
  Target,
  BookOpen,
  Lightbulb,
  MapPin,
  Building,
  Car,
  ShoppingCart,
  TrendingUp,
  Award,
  Star,
  Clock,
  Users
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface PracticeQuestion {
  id: string
  type: 'multiple_choice' | 'numerical_answer' | 'true_false' | 'step_by_step'
  questionEn: string
  questionAr: string
  options?: Array<{ id: string; textEn: string; textAr: string; correct: boolean }>
  correctAnswer: string | number
  explanationEn: string
  explanationAr: string
  uaeContextEn?: string
  uaeContextAr?: string
  difficulty: 'easy' | 'medium' | 'hard'
  steps?: Array<{
    step: number
    instructionEn: string
    instructionAr: string
    hintEn?: string
    hintAr?: string
    answer?: string | number
  }>
}

interface InteractivePracticeProps {
  conceptId: string
  conceptTitleEn: string
  conceptTitleAr: string
  questions: PracticeQuestion[]
}

export default function EnhancedInteractivePractice({ 
  conceptId, 
  conceptTitleEn, 
  conceptTitleAr, 
  questions 
}: InteractivePracticeProps) {
  const { language } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState<Record<string, boolean>>({})
  const [showHints, setShowHints] = useState<Record<string, boolean>>({})
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [streak, setStreak] = useState(0)
  const [timeSpent, setTimeSpent] = useState(0)
  const [startTime, setStartTime] = useState<number | null>(null)
  const [currentStep, setCurrentStep] = useState(0)

  // Timer effect
  useEffect(() => {
    if (isOpen && !completed && !startTime) {
      setStartTime(Date.now())
    }
    
    if (isOpen && !completed && startTime) {
      const timer = setInterval(() => {
        setTimeSpent(Math.floor((Date.now() - startTime) / 1000))
      }, 1000)
      
      return () => clearInterval(timer)
    }
  }, [isOpen, completed, startTime])

  // Handle empty questions array
  if (!questions || questions.length === 0) {
    return (
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <Card className="border-2 border-dashed border-gray-200">
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-400 to-gray-500 rounded-lg flex items-center justify-center">
                    <Calculator className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <CardTitle className="text-lg flex items-center space-x-2">
                      <span>{language === 'en' ? conceptTitleEn : conceptTitleAr}</span>
                      <Badge variant="outline" className="text-xs">
                        {language === 'en' ? 'Coming Soon' : 'قريباً'}
                      </Badge>
                    </CardTitle>
                    <CardDescription>
                      {language === 'en' 
                        ? 'Practice questions for this concept are coming soon!'
                        : 'أسئلة التمرين لهذا المفهوم قريباً!'
                      }
                    </CardDescription>
                  </div>
                </div>
                {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 mx-auto bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400">
                    {language === 'en' ? 'Practice Coming Soon' : 'التمرين قريباً'}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-500 mt-2">
                    {language === 'en' 
                      ? 'Interactive practice questions for this concept will be available soon.'
                      : 'أسئلة التمرين التفاعلية لهذا المفهوم ستكون متاحة قريباً.'
                    }
                  </p>
                </div>
                <Button onClick={() => setIsOpen(false)} variant="outline">
                  {language === 'en' ? 'Close' : 'إغلاق'}
                </Button>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const totalQuestions = questions.length

  const handleAnswer = (questionId: string, answer: string) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }))
    setShowResults(prev => ({ ...prev, [questionId]: true }))
    
    const isCorrect = answer === currentQuestion.correctAnswer.toString()
    if (isCorrect) {
      setScore(prev => prev + 1)
      setStreak(prev => prev + 1)
    } else {
      setStreak(0)
    }
  }

  const handleStepAnswer = (questionId: string, stepAnswer: string) => {
    const stepKey = `${questionId}_step${currentStep}`
    setUserAnswers(prev => ({ ...prev, [stepKey]: stepAnswer }))
    setShowResults(prev => ({ ...prev, [stepKey]: true }))
    
    const isCorrect = stepAnswer === currentQuestion.steps?.[currentStep]?.answer?.toString()
    if (isCorrect) {
      setScore(prev => prev + 1)
      setStreak(prev => prev + 1)
    } else {
      setStreak(0)
    }
  }

  const handleNextStep = () => {
    if (currentQuestion.steps && currentStep < currentQuestion.steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    } else {
      handleNext()
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
      setCurrentStep(0)
    } else {
      setCompleted(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
      setCurrentStep(0)
    }
  }

  const resetPractice = () => {
    setCurrentQuestionIndex(0)
    setUserAnswers({})
    setShowResults({})
    setShowHints({})
    setScore(0)
    setCompleted(false)
    setStreak(0)
    setTimeSpent(0)
    setStartTime(null)
    setCurrentStep(0)
    setIsOpen(false)
  }

  const getScoreColor = () => {
    const percentage = (score / totalQuestions) * 100
    if (percentage >= 80) return 'text-green-600'
    if (percentage >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getUAEIcon = (context: string) => {
    if (context.toLowerCase().includes('dubai') || context.toLowerCase().includes('mall')) {
      return <Building className="w-4 h-4" />
    }
    if (context.toLowerCase().includes('taxi') || context.toLowerCase().includes('car')) {
      return <Car className="w-4 h-4" />
    }
    if (context.toLowerCase().includes('shopping') || context.toLowerCase().includes('vat')) {
      return <ShoppingCart className="w-4 h-4" />
    }
    if (context.toLowerCase().includes('temperature') || context.toLowerCase().includes('weather')) {
      return <TrendingUp className="w-4 h-4" />
    }
    return <MapPin className="w-4 h-4" />
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <Card className="border-2 border-dashed border-blue-200 hover:border-blue-400 transition-colors">
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <span>{language === 'en' ? conceptTitleEn : conceptTitleAr}</span>
                    <Badge variant="outline" className="text-xs">
                      {questions.length} {language === 'en' ? 'challenges' : 'تحديات'}
                    </Badge>
                    {streak >= 3 && (
                      <Badge className="bg-orange-500 text-white text-xs">
                        <Star className="w-3 h-3 mr-1" />
                        {streak} {language === 'en' ? 'streak' : 'متتالية'}
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription>
                    {language === 'en' 
                      ? 'Hands-on UAE math challenges with step-by-step guidance'
                      : 'تحديات الرياضيات الإماراتية العملية بإرشادات خطوة بخطوة'
                    }
                  </CardDescription>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {completed && (
                  <Badge className={`${getScoreColor()} bg-opacity-20`}>
                    {score}/{totalQuestions}
                  </Badge>
                )}
                {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </div>
            </div>
          </CardHeader>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <CardContent className="pt-0">
            {completed ? (
              <div className="text-center space-y-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Trophy className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    {language === 'en' ? 'Challenge Complete!' : 'اكتمل التحدي!'}
                  </h3>
                  <p className={`text-4xl font-bold ${getScoreColor()}`}>
                    {score}/{totalQuestions}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 mt-2">
                    {language === 'en' 
                      ? `You scored ${Math.round((score / totalQuestions) * 100)}%`
                      : `لقد حققت ${Math.round((score / totalQuestions) * 100)}%`
                    }
                  </p>
                  <div className="flex items-center justify-center space-x-4 mt-4 text-sm text-slate-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{formatTime(timeSpent)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Target className="w-4 h-4" />
                      <span>{language === 'en' ? 'Best streak' : 'أفضل متتالية'}: {Math.max(...questions.map((_, i) => 
                        userAnswers[questions[i].id] === questions[i].correctAnswer.toString() ? 1 : 0
                      ), 0)}</span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-center space-x-4">
                  <Button onClick={resetPractice} variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    {language === 'en' ? 'Try Again' : 'حاول مرة أخرى'}
                  </Button>
                  <Button onClick={() => setIsOpen(false)}>
                    {language === 'en' ? 'Close' : 'إغلاق'}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Progress and Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">
                        {language === 'en' ? 'Progress' : 'التقدم'}
                      </span>
                      <span className="font-medium">
                        {currentQuestionIndex + 1} / {totalQuestions}
                      </span>
                    </div>
                    <Progress value={((currentQuestionIndex + 1) / totalQuestions) * 100} className="h-2" />
                  </div>
                  
                  <div className="flex items-center justify-center space-x-2">
                    <div className="flex items-center space-x-1 text-sm text-slate-500">
                      <Clock className="w-4 h-4" />
                      <span>{formatTime(timeSpent)}</span>
                    </div>
                    {streak >= 2 && (
                      <Badge className="bg-orange-500 text-white text-xs">
                        <Star className="w-3 h-3 mr-1" />
                        {streak}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-end space-x-2 text-sm text-slate-500">
                    <Target className="w-4 h-4" />
                    <span>{score} {language === 'en' ? 'correct' : 'صحيحة'}</span>
                  </div>
                </div>

                {/* Question Container */}
                <Card className="border-l-4 border-l-blue-500">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-3">
                      <Badge className={getDifficultyColor(currentQuestion.difficulty)}>
                        {language === 'en' ? currentQuestion.difficulty : 
                          currentQuestion.difficulty === 'easy' ? 'سهل' :
                          currentQuestion.difficulty === 'medium' ? 'متوسط' : 'صعب'
                        }
                      </Badge>
                      <div className="text-sm text-slate-500">
                        {language === 'en' ? 'Challenge' : 'تحدي'} {currentQuestionIndex + 1}
                      </div>
                    </div>
                    
                    <CardTitle className="text-xl">
                      {language === 'en' ? currentQuestion.questionEn : currentQuestion.questionAr}
                    </CardTitle>
                    
                    {currentQuestion.uaeContextEn && (
                      <CardDescription className="text-base">
                        <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded mt-3">
                          <div className="flex items-center space-x-2 mb-2">
                            {getUAEIcon(currentQuestion.uaeContextEn)}
                            <strong className="text-amber-800 dark:text-amber-300">
                              {language === 'en' ? 'UAE Context:' : 'السياق الإماراتي:'}
                            </strong>
                          </div>
                          <p className="mt-1 text-amber-700 dark:text-amber-300">
                            {language === 'en' ? currentQuestion.uaeContextEn : currentQuestion.uaeContextAr}
                          </p>
                        </div>
                      </CardDescription>
                    )}
                  </CardHeader>
                  
                  <CardContent>
                    {currentQuestion.type === 'step_by_step' && currentQuestion.steps ? (
                      <div className="space-y-6">
                        {/* Step-by-step progress */}
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-slate-600">
                            {language === 'en' ? 'Step' : 'خطوة'} {currentStep + 1} {language === 'en' ? 'of' : 'من'} {currentQuestion.steps.length}:
                          </span>
                          <Progress value={((currentStep + 1) / currentQuestion.steps.length) * 100} className="flex-1 h-2" />
                        </div>
                        
                        {/* Current step */}
                        <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-lg flex items-center space-x-2">
                              <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                {currentStep + 1}
                              </div>
                              <span>
                                {language === 'en' 
                                  ? currentQuestion.steps[currentStep].instructionEn
                                  : currentQuestion.steps[currentStep].instructionAr
                                }
                              </span>
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <Input
                                type="text"
                                placeholder={language === 'en' ? 'Enter your answer for this step...' : 'أدخل إجابتك لهذه الخطوة...'}
                                value={userAnswers[`${currentQuestion.id}_step${currentStep}`] || ''}
                                onChange={(e) => setUserAnswers(prev => ({ 
                                  ...prev, 
                                  [`${currentQuestion.id}_step${currentStep}`]: e.target.value 
                                }))}
                                disabled={showResults[`${currentQuestion.id}_step${currentStep}`]}
                                className="text-lg"
                              />
                              
                              <div className="flex space-x-3">
                                <Button
                                  onClick={() => handleStepAnswer(currentQuestion.id, userAnswers[`${currentQuestion.id}_step${currentStep}`] || '')}
                                  disabled={!userAnswers[`${currentQuestion.id}_step${currentStep}`] || showResults[`${currentQuestion.id}_step${currentStep}`]}
                                  className="flex-1"
                                >
                                  {language === 'en' ? 'Check Step' : 'تحقق من الخطوة'}
                                </Button>
                                
                                {currentQuestion.steps[currentStep].hintEn && (
                                  <Button
                                    onClick={() => setShowHints(prev => ({ 
                                      ...prev, 
                                      [`${currentQuestion.id}_step${currentStep}`]: !prev[`${currentQuestion.id}_step${currentStep}`] 
                                    }))}
                                    variant="outline"
                                    className="flex items-center space-x-1"
                                  >
                                    <Lightbulb className="w-4 h-4" />
                                    <span>{language === 'en' ? 'Hint' : 'تلميح'}</span>
                                  </Button>
                                )}
                              </div>
                              
                              {showHints[`${currentQuestion.id}_step${currentStep}`] && currentQuestion.steps[currentStep].hintEn && (
                                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded border border-yellow-200">
                                  <p className="text-sm text-yellow-800 dark:text-yellow-300">
                                    {language === 'en' 
                                      ? currentQuestion.steps[currentStep].hintEn
                                      : currentQuestion.steps[currentStep].hintAr
                                    }
                                  </p>
                                </div>
                              )}
                              
                              {showResults[`${currentQuestion.id}_step${currentStep}`] && (
                                <div className={`p-3 rounded border ${
                                  userAnswers[`${currentQuestion.id}_step${currentStep}`] === currentQuestion.steps[currentStep].answer?.toString()
                                    ? 'bg-green-50 dark:bg-green-950/20 border-green-200'
                                    : 'bg-red-50 dark:bg-red-950/20 border-red-200'
                                }`}>
                                  <div className="flex items-center space-x-2">
                                    {userAnswers[`${currentQuestion.id}_step${currentStep}`] === currentQuestion.steps[currentStep].answer?.toString() ? (
                                      <CheckCircle className="w-5 h-5 text-green-600" />
                                    ) : (
                                      <XCircle className="w-5 h-5 text-red-600" />
                                    )}
                                    <span className="font-medium">
                                      {userAnswers[`${currentQuestion.id}_step${currentStep}`] === currentQuestion.steps[currentStep].answer?.toString()
                                        ? language === 'en' ? 'Correct!' : 'صحيح!'
                                        : language === 'en' ? 'Try again' : 'حاول مرة أخرى'
                                      }
                                    </span>
                                  </div>
                                </div>
                              )}
                              
                              {showResults[`${currentQuestion.id}_step${currentStep}`] && (
                                <Button onClick={handleNextStep} className="w-full">
                                  {language === 'en' 
                                    ? (currentStep < currentQuestion.steps.length - 1 ? 'Next Step' : 'Finish Challenge')
                                    : (currentStep < currentQuestion.steps.length - 1 ? 'الخطوة التالية' : 'إنهاء التحدي')
                                  }
                                </Button>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    ) : (
                      <Tabs defaultValue="question" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                          <TabsTrigger value="question">
                            {language === 'en' ? 'Question' : 'السؤال'}
                          </TabsTrigger>
                          <TabsTrigger value="workspace">
                            {language === 'en' ? 'Workspace' : 'مساحة العمل'}
                          </TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="question" className="space-y-4">
                          {/* Multiple Choice */}
                          {currentQuestion.type === 'multiple_choice' && currentQuestion.options && (
                            <div className="space-y-3">
                              {currentQuestion.options.map((option) => {
                                const isSelected = userAnswers[currentQuestion.id] === option.id
                                const showResult = showResults[currentQuestion.id]
                                const isCorrect = option.correct

                                return (
                                  <button
                                    key={option.id}
                                    onClick={() => !showResult && handleAnswer(currentQuestion.id, option.id)}
                                    disabled={showResult}
                                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                                      isSelected
                                        ? showResult
                                          ? isCorrect
                                            ? 'border-green-500 bg-green-50 dark:bg-green-950'
                                            : 'border-red-500 bg-red-50 dark:bg-red-950'
                                          : 'border-blue-500 bg-blue-50 dark:bg-blue-950'
                                        : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950'
                                    } ${showResult ? 'cursor-default' : 'cursor-pointer'}`}
                                  >
                                    <div className="flex items-center justify-between">
                                      <span className="font-medium">
                                        {language === 'en' ? option.textEn : option.textAr}
                                      </span>
                                      {showResult && isSelected && (
                                        isCorrect ? (
                                          <CheckCircle className="w-5 h-5 text-green-600" />
                                        ) : (
                                          <XCircle className="w-5 h-5 text-red-600" />
                                        )
                                      )}
                                    </div>
                                  </button>
                                )
                              })}
                            </div>
                          )}

                          {/* Numerical Answer */}
                          {currentQuestion.type === 'numerical_answer' && (
                            <div className="space-y-4">
                              <Input
                                type="text"
                                placeholder={language === 'en' ? 'Enter your numerical answer...' : 'أدخل إجابتك الرقمية...'}
                                value={userAnswers[currentQuestion.id] || ''}
                                onChange={(e) => setUserAnswers(prev => ({ ...prev, [currentQuestion.id]: e.target.value }))}
                                disabled={showResults[currentQuestion.id]}
                                className="text-lg"
                              />
                              <Button
                                onClick={() => handleAnswer(currentQuestion.id, userAnswers[currentQuestion.id] || '')}
                                disabled={!userAnswers[currentQuestion.id] || showResults[currentQuestion.id]}
                                className="w-full"
                              >
                                {language === 'en' ? 'Submit Answer' : 'إرسال الإجابة'}
                              </Button>
                            </div>
                          )}

                          {/* True/False */}
                          {currentQuestion.type === 'true_false' && (
                            <div className="flex space-x-4">
                              {['true', 'false'].map((option) => {
                                const isSelected = userAnswers[currentQuestion.id] === option
                                const showResult = showResults[currentQuestion.id]
                                const isCorrect = option === currentQuestion.correctAnswer.toString()

                                return (
                                  <button
                                    key={option}
                                    onClick={() => !showResult && handleAnswer(currentQuestion.id, option)}
                                    disabled={showResult}
                                    className={`flex-1 p-6 rounded-lg border-2 text-center font-medium transition-all ${
                                      isSelected
                                        ? showResult
                                          ? isCorrect
                                            ? 'border-green-500 bg-green-50 dark:bg-green-950'
                                            : 'border-red-500 bg-red-50 dark:bg-red-950'
                                          : 'border-blue-500 bg-blue-50 dark:bg-blue-950'
                                        : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950'
                                    } ${showResult ? 'cursor-default' : 'cursor-pointer'}`}
                                  >
                                    <div className="flex flex-col items-center space-y-2">
                                      {showResult && isSelected && (
                                        isCorrect ? (
                                          <CheckCircle className="w-6 h-6 text-green-600" />
                                        ) : (
                                          <XCircle className="w-6 h-6 text-red-600" />
                                        )
                                      )}
                                      <span className="text-lg">
                                        {language === 'en' ? (option === 'true' ? 'True' : 'False') : (option === 'true' ? 'صحيح' : 'خطأ')}
                                      </span>
                                    </div>
                                  </button>
                                )
                              })}
                            </div>
                          )}

                          {/* Results */}
                          {showResults[currentQuestion.id] && (
                            <div className={`p-4 rounded-lg border ${
                              userAnswers[currentQuestion.id] === currentQuestion.correctAnswer.toString()
                                ? 'bg-green-50 dark:bg-green-950/20 border-green-200'
                                : 'bg-red-50 dark:bg-red-950/20 border-red-200'
                            }`}>
                              <div className="flex items-start space-x-3">
                                {userAnswers[currentQuestion.id] === currentQuestion.correctAnswer.toString() ? (
                                  <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
                                ) : (
                                  <XCircle className="w-6 h-6 text-red-600 mt-1" />
                                )}
                                <div className="flex-1">
                                  <h4 className="font-semibold mb-2">
                                    {userAnswers[currentQuestion.id] === currentQuestion.correctAnswer.toString()
                                      ? language === 'en' ? 'Excellent!' : 'ممتاز!'
                                      : language === 'en' ? 'Let\'s learn from this' : 'لنتعلم من هذا'
                                    }
                                  </h4>
                                  <p className="text-sm">
                                    {language === 'en' ? currentQuestion.explanationEn : currentQuestion.explanationAr}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </TabsContent>
                        
                        <TabsContent value="workspace" className="space-y-4">
                          <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg border-2 border-dashed border-gray-300">
                            <div className="text-center space-y-4">
                              <Calculator className="w-12 h-12 text-gray-400 mx-auto" />
                              <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400">
                                {language === 'en' ? 'Your Workspace' : 'مساحة عملك'}
                              </h3>
                              <p className="text-sm text-gray-500">
                                {language === 'en' 
                                  ? 'Use this space to work out your solution. You can write down your steps, draw diagrams, or use the calculator.'
                                  : 'استخدم هذه المساحة للعمل على حلولك. يمكنك كتابة خطواتك، رسم الرسوم البيانية، أو استخدام الآلة الحاسبة.'
                                }
                              </p>
                              <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto">
                                <Button variant="outline" size="sm">
                                  <Calculator className="w-4 h-4 mr-2" />
                                  {language === 'en' ? 'Calculator' : 'آلة حاسبة'}
                                </Button>
                                <Button variant="outline" size="sm">
                                  {language === 'en' ? 'Clear' : 'مسح'}
                                </Button>
                              </div>
                            </div>
                          </div>
                        </TabsContent>
                      </Tabs>
                    )}
                  </CardContent>
                </Card>

                {/* Navigation */}
                <div className="flex justify-between">
                  <Button
                    onClick={handlePrevious}
                    disabled={currentQuestionIndex === 0}
                    variant="outline"
                  >
                    {language === 'en' ? 'Previous' : 'السابق'}
                  </Button>
                  
                  {showResults[currentQuestion.id] || (currentQuestion.type === 'step_by_step' && showResults[`${currentQuestion.id}_step${currentStep}`]) ? (
                    <Button onClick={handleNext}>
                      {language === 'en' 
                        ? (currentQuestionIndex < totalQuestions - 1 ? 'Next Challenge' : 'Finish')
                        : (currentQuestionIndex < totalQuestions - 1 ? 'التحدي التالي' : 'إنهاء')
                      }
                    </Button>
                  ) : (
                    <div className="text-sm text-slate-500">
                      {language === 'en' ? 'Answer the question to continue' : 'أجب على السؤال للمتابعة'}
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  )
}