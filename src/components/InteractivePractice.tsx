'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { 
  Calculator, 
  CheckCircle, 
  XCircle, 
  RotateCcw, 
  ChevronDown, 
  ChevronUp,
  Trophy,
  Target,
  BookOpen
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface PracticeQuestion {
  id: string
  type: 'multiple-choice' | 'input' | 'true-false'
  questionEn: string
  questionAr: string
  options?: Array<{ id: string; textEn: string; textAr: string; correct: boolean }>
  correctAnswer: string | number
  explanationEn: string
  explanationAr: string
  uaeContextEn?: string
  uaeContextAr?: string
  difficulty: 'easy' | 'medium' | 'hard'
}

interface InteractivePracticeProps {
  conceptId: string
  conceptTitleEn: string
  conceptTitleAr: string
  questions: PracticeQuestion[]
}

export default function InteractivePractice({ 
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
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)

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
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    } else {
      setCompleted(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const resetPractice = () => {
    setCurrentQuestionIndex(0)
    setUserAnswers({})
    setShowResults({})
    setScore(0)
    setCompleted(false)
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
                      {questions.length} {language === 'en' ? 'questions' : 'أسئلة'}
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    {language === 'en' 
                      ? 'Interactive practice to test your understanding'
                      : 'تمرين تفاعلي لاختبار فهمك'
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
                    {language === 'en' ? 'Practice Complete!' : 'اكتمل التمرين!'}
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
                {/* Progress */}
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

                {/* Question */}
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
                        {language === 'en' ? 'Question' : 'سؤال'} {currentQuestionIndex + 1}
                      </div>
                    </div>
                    <CardTitle className="text-xl">
                      {language === 'en' ? currentQuestion.questionEn : currentQuestion.questionAr}
                    </CardTitle>
                    {currentQuestion.uaeContextEn && (
                      <CardDescription className="text-base">
                        <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded mt-3">
                          <strong className="text-amber-800 dark:text-amber-300">
                            {language === 'en' ? 'UAE Context:' : 'السياق الإماراتي:'}
                          </strong>
                          <p className="mt-1 text-amber-700 dark:text-amber-300">
                            {language === 'en' ? currentQuestion.uaeContextEn : currentQuestion.uaeContextAr}
                          </p>
                        </div>
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent>
                    {/* Multiple Choice */}
                    {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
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

                    {/* Input Answer */}
                    {currentQuestion.type === 'input' && (
                      <div className="space-y-4">
                        <Input
                          type="text"
                          placeholder={language === 'en' ? 'Enter your answer...' : 'أدخل إجابتك...'}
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
                    {currentQuestion.type === 'true-false' && (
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
                              className={`flex-1 p-4 rounded-lg border transition-all ${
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
                                  {language === 'en' ? 
                                    (option === 'true' ? 'True' : 'False') : 
                                    (option === 'true' ? 'صحيح' : 'خطأ')
                                  }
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

                    {/* Explanation */}
                    {showResults[currentQuestion.id] && (
                      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border-l-4 border-blue-500">
                        <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                          {language === 'en' ? 'Explanation:' : 'الشرح:'}
                        </h4>
                        <p className="text-blue-700 dark:text-blue-300">
                          {language === 'en' ? currentQuestion.explanationEn : currentQuestion.explanationAr}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Navigation */}
                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentQuestionIndex === 0}
                  >
                    {language === 'en' ? 'Previous' : 'السابق'}
                  </Button>
                  <Button onClick={handleNext}>
                    {currentQuestionIndex === totalQuestions - 1 
                      ? (language === 'en' ? 'Finish' : 'إنهاء')
                      : (language === 'en' ? 'Next' : 'التالي')
                    }
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  )
}