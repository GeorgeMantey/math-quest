'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { CheckCircle, XCircle, ArrowLeft, ArrowRight, RotateCcw, Trophy } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface ExerciseOption {
  id: string
  optionEn: string
  optionAr: string
  isCorrect: boolean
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
  options?: ExerciseOption[]
}

interface ExerciseComponentProps {
  exercises: Exercise[]
  onComplete?: (score: number, totalExercises: number) => void
  onPrevious?: () => void
  onNext?: () => void
}

export default function ExerciseComponent({ 
  exercises, 
  onComplete, 
  onPrevious, 
  onNext 
}: ExerciseComponentProps) {
  const { language, isRTL, t } = useLanguage()
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [userAnswer, setUserAnswer] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [attemptedExercises, setAttemptedExercises] = useState<Set<number>>(new Set())
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [startTime] = useState(Date.now())
  const [exerciseAttempts, setExerciseAttempts] = useState<{[key: number]: number}>({})

  const currentExercise = exercises[currentExerciseIndex]
  const progress = ((currentExerciseIndex + 1) / exercises.length) * 100

  const checkAnswer = () => {
    if (!userAnswer.trim()) return

    const correct = userAnswer.trim().toLowerCase() === currentExercise.answer.toLowerCase()
    setIsCorrect(correct)
    setShowResult(true)
    
    // Track attempts
    const attempts = exerciseAttempts[currentExerciseIndex] || 0
    setExerciseAttempts(prev => ({
      ...prev,
      [currentExerciseIndex]: attempts + 1
    }))

    if (!attemptedExercises.has(currentExerciseIndex)) {
      setAttemptedExercises(prev => new Set([...prev, currentExerciseIndex]))
      if (correct) {
        setCorrectAnswers(prev => prev + 1)
      }
    }
  }

  const nextExercise = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1)
      setUserAnswer('')
      setShowResult(false)
      setIsCorrect(false)
    } else {
      // All exercises completed
      const finalScore = Math.round((correctAnswers / exercises.length) * 100)
      onComplete?.(finalScore, exercises.length)
    }
  }

  const previousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1)
      setUserAnswer('')
      setShowResult(false)
      setIsCorrect(false)
    }
  }

  const resetExercise = () => {
    setUserAnswer('')
    setShowResult(false)
    setIsCorrect(false)
  }

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    if (difficulty <= 3) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
    return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
  }

  const getDifficultyText = (difficulty: number) => {
    if (difficulty <= 2) return language === 'en' ? 'Easy' : 'سهل'
    if (difficulty <= 3) return language === 'en' ? 'Medium' : 'متوسط'
    return language === 'en' ? 'Hard' : 'صعب'
  }

  const renderExerciseInput = () => {
    switch (currentExercise.type) {
      case 'MULTIPLE_CHOICE':
        return (
          <RadioGroup value={userAnswer} onValueChange={setUserAnswer} disabled={showResult}>
            <div className="space-y-3">
              {currentExercise.options?.sort((a, b) => a.order - b.order).map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.order.toString()} id={option.id} />
                  <Label 
                    htmlFor={option.id} 
                    className={`flex-1 p-3 rounded-lg border transition-colors cursor-pointer ${
                      showResult && option.isCorrect 
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                        : showResult && userAnswer === option.order.toString() && !option.isCorrect
                        ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                    }`}
                  >
                    {option[`option${language === 'en' ? 'En' : 'Ar'}` as keyof ExerciseOption]}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        )

      case 'TRUE_FALSE':
        return (
          <RadioGroup value={userAnswer} onValueChange={setUserAnswer} disabled={showResult}>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="true" id="true" />
                <Label 
                  htmlFor="true" 
                  className={`flex-1 p-3 rounded-lg border transition-colors cursor-pointer ${
                    showResult && currentExercise.answer.toLowerCase() === 'true'
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                      : showResult && userAnswer === 'true' && currentExercise.answer.toLowerCase() !== 'true'
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  {language === 'en' ? 'True' : 'صحيح'}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="false" id="false" />
                <Label 
                  htmlFor="false" 
                  className={`flex-1 p-3 rounded-lg border transition-colors cursor-pointer ${
                    showResult && currentExercise.answer.toLowerCase() === 'false'
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                      : showResult && userAnswer === 'false' && currentExercise.answer.toLowerCase() !== 'false'
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  {language === 'en' ? 'False' : 'خطأ'}
                </Label>
              </div>
            </div>
          </RadioGroup>
        )

      case 'NUMERICAL_ANSWER':
      case 'TEXT_ANSWER':
      case 'FILL_IN_BLANK':
      default:
        return (
          <div className="space-y-3">
            <Input
              type={currentExercise.type === 'NUMERICAL_ANSWER' ? 'number' : 'text'}
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder={language === 'en' ? 'Enter your answer...' : 'أدخل إجابتك...'}
              disabled={showResult}
              className={`text-lg p-4 ${
                showResult 
                  ? isCorrect 
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                    : 'border-red-500 bg-red-50 dark:bg-red-900/20'
                  : ''
              }`}
            />
          </div>
        )
    }
  }

  if (exercises.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <div className="text-slate-400 text-4xl">📝</div>
            <p className="text-slate-600 dark:text-slate-400">
              {language === 'en' ? 'No exercises available' : 'لا توجد تمارين متاحة'}
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className={`max-w-4xl mx-auto p-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Progress Header */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Badge className={getDifficultyColor(currentExercise.difficulty)}>
                {getDifficultyText(currentExercise.difficulty)}
              </Badge>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                {language === 'en' ? 'Question' : 'سؤال'} {currentExerciseIndex + 1} {language === 'en' ? 'of' : 'من'} {exercises.length}
              </span>
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              {Math.round(progress)}% {t('progress.completed')}
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </CardContent>
      </Card>

      {/* Exercise Card */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-xl">
            {t('exercises.question')} {currentExerciseIndex + 1}
          </CardTitle>
          <CardDescription className="text-lg font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
            {currentExercise[`question${language === 'en' ? 'En' : 'Ar'}` as keyof Exercise]}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Exercise Input */}
          <div>
            {renderExerciseInput()}
          </div>

          {/* Action Buttons */}
          {!showResult ? (
            <div className="flex justify-end space-x-3">
              <Button 
                onClick={checkAnswer} 
                disabled={!userAnswer.trim()}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {t('exercises.check')}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Result */}
              <div className={`flex items-center space-x-3 p-4 rounded-lg ${
                isCorrect 
                  ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
                  : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
              }`}>
                {isCorrect ? (
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                )}
                <div>
                  <p className={`font-medium ${
                    isCorrect 
                      ? 'text-green-800 dark:text-green-300' 
                      : 'text-red-800 dark:text-red-300'
                  }`}>
                    {isCorrect ? t('exercises.correct') : t('exercises.incorrect')}
                  </p>
                  {!isCorrect && (
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {language === 'en' ? 'Correct answer:' : 'الإجابة الصحيحة:'} {currentExercise.answer}
                    </p>
                  )}
                </div>
              </div>

              {/* Explanation */}
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                  {t('exercises.explanation')}
                </h4>
                <p className="text-blue-700 dark:text-blue-300 leading-relaxed">
                  {currentExercise[`explanation${language === 'en' ? 'En' : 'Ar'}` as keyof Exercise]}
                </p>
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center">
                <div className="flex space-x-3">
                  <Button variant="outline" onClick={resetExercise}>
                    <RotateCcw className="w-4 h-4 mr-2" />
                    {language === 'en' ? 'Try Again' : 'حاول مرة أخرى'}
                  </Button>
                  {onPrevious && (
                    <Button variant="outline" onClick={onPrevious}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      {t('common.previous')}
                    </Button>
                  )}
                </div>

                <Button onClick={nextExercise}>
                  {currentExerciseIndex < exercises.length - 1 ? (
                    <>
                      {t('exercises.next')}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  ) : (
                    <>
                      <Trophy className="w-4 h-4 mr-2" />
                      {language === 'en' ? 'Finish' : 'إنهاء'}
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Exercise Navigation */}
      {exercises.length > 1 && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <Button 
                variant="outline" 
                onClick={previousExercise} 
                disabled={currentExerciseIndex === 0}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('exercises.previous')}
              </Button>

              <div className="flex space-x-2">
                {exercises.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentExerciseIndex(index)
                      setUserAnswer('')
                      setShowResult(false)
                      setIsCorrect(false)
                    }}
                    className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                      index === currentExerciseIndex
                        ? 'bg-blue-600 text-white'
                        : attemptedExercises.has(index)
                        ? correctAnswers > 0 && index < currentExerciseIndex
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                        : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              <Button 
                variant="outline" 
                onClick={nextExercise} 
                disabled={currentExerciseIndex === exercises.length - 1}
              >
                {t('exercises.next')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}