'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { useLanguage } from '@/contexts/LanguageContext'
import { Sparkles, Loader2, CheckCircle, AlertCircle } from 'lucide-react'

interface AIExerciseGeneratorProps {
  conceptId: string
  conceptTitle: string
  conceptDefinition: string
  onExerciseGenerated?: (exercise: any) => void
}

export default function AIExerciseGenerator({ 
  conceptId, 
  conceptTitle, 
  conceptDefinition, 
  onExerciseGenerated 
}: AIExerciseGeneratorProps) {
  const { language, t } = useLanguage()
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedExercise, setGeneratedExercise] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [difficulty, setDifficulty] = useState('2')
  const [exerciseType, setExerciseType] = useState('MULTIPLE_CHOICE')

  const generateExercise = async () => {
    setIsGenerating(true)
    setError(null)
    setGeneratedExercise(null)

    try {
      const response = await fetch('/api/ai/generate-exercise', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conceptTitle,
          conceptDefinition,
          difficulty: parseInt(difficulty),
          exerciseType,
          language
        })
      })

      if (!response.ok) {
        throw new Error('Failed to generate exercise')
      }

      const exercise = await response.json()
      setGeneratedExercise(exercise)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsGenerating(false)
    }
  }

  const saveExercise = async () => {
    if (!generatedExercise) return

    try {
      const exerciseData = {
        conceptId,
        type: generatedExercise.type,
        questionEn: generatedExercise.question,
        questionAr: generatedExercise.question, // In a real app, you'd generate both languages
        answer: generatedExercise.answer,
        explanationEn: generatedExercise.explanation,
        explanationAr: generatedExercise.explanation, // In a real app, you'd generate both languages
        difficulty: generatedExercise.difficulty,
        order: 0 // You'd calculate this based on existing exercises
      }

      const response = await fetch('/api/exercises', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(exerciseData)
      })

      if (response.ok) {
        const savedExercise = await response.json()
        onExerciseGenerated?.(savedExercise)
        setGeneratedExercise(null)
      } else {
        setError('Failed to save exercise')
      }
    } catch (err) {
      setError('Failed to save exercise')
    }
  }

  const getDifficultyColor = (diff: number) => {
    if (diff <= 2) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    if (diff <= 3) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
    return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
  }

  const getDifficultyText = (diff: number) => {
    if (diff <= 2) return language === 'en' ? 'Easy' : 'سهل'
    if (diff <= 3) return language === 'en' ? 'Medium' : 'متوسط'
    return language === 'en' ? 'Hard' : 'صعب'
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          <span>
            {language === 'en' ? 'AI Exercise Generator' : 'مولد التمارين بالذكاء الاصطناعي'}
          </span>
        </CardTitle>
        <CardDescription>
          {language === 'en' 
            ? 'Generate personalized exercises using AI based on this concept'
            : 'قم بإنشاء تمارين مخصصة باستخدام الذكاء الاصطناعي بناءً على هذا المفهوم'
          }
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
              {language === 'en' ? 'Difficulty' : 'الصعوبة'}
            </label>
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">
                  {language === 'en' ? '1 - Very Easy' : '1 - سهل جدًا'}
                </SelectItem>
                <SelectItem value="2">
                  {language === 'en' ? '2 - Easy' : '2 - سهل'}
                </SelectItem>
                <SelectItem value="3">
                  {language === 'en' ? '3 - Medium' : '3 - متوسط'}
                </SelectItem>
                <SelectItem value="4">
                  {language === 'en' ? '4 - Hard' : '4 - صعب'}
                </SelectItem>
                <SelectItem value="5">
                  {language === 'en' ? '5 - Very Hard' : '5 - صعب جدًا'}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
              {language === 'en' ? 'Exercise Type' : 'نوع التمرين'}
            </label>
            <Select value={exerciseType} onValueChange={setExerciseType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="MULTIPLE_CHOICE">
                  {language === 'en' ? 'Multiple Choice' : 'اختيار من متعدد'}
                </SelectItem>
                <SelectItem value="NUMERICAL_ANSWER">
                  {language === 'en' ? 'Numerical Answer' : 'إجابة رقمية'}
                </SelectItem>
                <SelectItem value="TEXT_ANSWER">
                  {language === 'en' ? 'Text Answer' : 'إجابة نصية'}
                </SelectItem>
                <SelectItem value="TRUE_FALSE">
                  {language === 'en' ? 'True/False' : 'صحيح/خطأ'}
                </SelectItem>
                <SelectItem value="FILL_IN_BLANK">
                  {language === 'en' ? 'Fill in the Blank' : 'املأ الفراغ'}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Generate Button */}
        <Button 
          onClick={generateExercise} 
          disabled={isGenerating}
          className="w-full"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              {language === 'en' ? 'Generating...' : 'جاري الإنشاء...'}
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              {language === 'en' ? 'Generate Exercise' : 'إنشاء تمرين'}
            </>
          )}
        </Button>

        {/* Error Display */}
        {error && (
          <div className="flex items-center space-x-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span className="text-sm text-red-700 dark:text-red-300">
              {error}
            </span>
          </div>
        )}

        {/* Generated Exercise Display */}
        {generatedExercise && (
          <div className="space-y-4 border border-purple-200 dark:border-purple-800 rounded-lg p-4 bg-purple-50 dark:bg-purple-900/10">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-purple-800 dark:text-purple-300">
                {language === 'en' ? 'Generated Exercise' : 'التمرين المُنشأ'}
              </h3>
              <div className="flex items-center space-x-2">
                <Badge className={getDifficultyColor(generatedExercise.difficulty)}>
                  {getDifficultyText(generatedExercise.difficulty)}
                </Badge>
                <Badge variant="outline">
                  {generatedExercise.type.replace('_', ' ')}
                </Badge>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                {language === 'en' ? 'Question' : 'السؤال'}
              </label>
              <Textarea
                value={generatedExercise.question}
                readOnly
                className="min-h-20 bg-white dark:bg-slate-800"
              />
            </div>

            {generatedExercise.options && (
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                  {language === 'en' ? 'Options' : 'الخيارات'}
                </label>
                <div className="space-y-2">
                  {generatedExercise.options.map((option: string, index: number) => (
                    <div key={index} className="p-2 bg-white dark:bg-slate-800 rounded border">
                      {String.fromCharCode(65 + index)}. {option}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                {language === 'en' ? 'Correct Answer' : 'الإجابة الصحيحة'}
              </label>
              <Input
                value={generatedExercise.answer}
                readOnly
                className="bg-white dark:bg-slate-800"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                {language === 'en' ? 'Explanation' : 'الشرح'}
              </label>
              <Textarea
                value={generatedExercise.explanation}
                readOnly
                className="min-h-20 bg-white dark:bg-slate-800"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <Button onClick={saveExercise} className="flex-1">
                <CheckCircle className="w-4 h-4 mr-2" />
                {language === 'en' ? 'Save Exercise' : 'حفظ التمرين'}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setGeneratedExercise(null)}
              >
                {language === 'en' ? 'Discard' : 'تجاهل'}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}