'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Calculator, 
  Variable, 
  FunctionSquare, 
  CheckCircle, 
  XCircle, 
  Play,
  RotateCcw,
  Lightbulb,
  Target,
  BookOpen,
  ArrowRight,
  Plus,
  Minus,
  Divide,
  X
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface AlgebraicExpression {
  expression: string
  variables: Record<string, number>
  steps: string[]
  result?: number
  error?: string
}

interface InteractiveExample {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  expression: string
  variables: Record<string, number>
  uaeContextEn: string
  uaeContextAr: string
}

export default function AlgebraicWorkspace() {
  const { language } = useLanguage()
  const [expression, setExpression] = useState('')
  const [variables, setVariables] = useState<Record<string, number>>({})
  const [parsedExpression, setParsedExpression] = useState<AlgebraicExpression | null>(null)
  const [evaluationSteps, setEvaluationSteps] = useState<string[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [showExamples, setShowExamples] = useState(false)
  const [selectedExample, setSelectedExample] = useState<InteractiveExample | null>(null)
  const [syntaxError, setSyntaxError] = useState<string | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Interactive examples for UAE context
  const interactiveExamples: InteractiveExample[] = [
    {
      id: 'taxi_fare',
      titleEn: 'Dubai Taxi Fare',
      titleAr: 'أجرة سيارة الأجرة في دبي',
      descriptionEn: 'Calculate taxi fare using base fare and distance',
      descriptionAr: 'احسب أجرة سيارة الأجرة باستخدام الأجر الأساسي والمسافة',
      expression: '5 + 2 * x',
      variables: { x: 8 },
      uaeContextEn: 'Dubai taxi charges AED 5 base fare plus AED 2 per kilometer. For 8 km trip: 5 + 2 × 8 = 21 AED',
      uaeContextAr: 'سيارة الأجرة في دبي تتقاضى 5 دراهم أجر أساسي بالإضافة إلى 2 درهم لكل كيلومتر. لرحلة 8 كم: 5 + 2 × 8 = 21 درهم'
    },
    {
      id: 'vat_calculation',
      titleEn: 'UAE VAT Calculation',
      titleAr: 'حساب ضريبة القيمة المضافة الإماراتية',
      descriptionEn: 'Calculate total cost including 5% VAT',
      descriptionAr: 'احسب التكلفة الإجمالية شاملة ضريبة القيمة المضافة 5%',
      expression: 'price * 1.05',
      variables: { price: 1000 },
      uaeContextEn: 'For a AED 1,000 purchase with 5% VAT: 1000 × 1.05 = 1,050 AED total',
      uaeContextAr: 'لشراء بقيمة 1,000 درهم مع ضريبة القيمة المضافة 5%: 1000 × 1.05 = 1,050 درهم إجمالاً'
    },
    {
      id: 'temperature_conversion',
      titleEn: 'Temperature Conversion',
      titleAr: 'تحويل درجة الحرارة',
      descriptionEn: 'Convert Celsius to Fahrenheit',
      descriptionAr: 'حوّل درجة الحرارة من مئوية إلى فهرنهايت',
      expression: '(c * 9/5) + 32',
      variables: { c: 40 },
      uaeContextEn: 'Dubai summer temperature of 40°C converted to Fahrenheit: (40 × 9/5) + 32 = 104°F',
      uaeContextAr: 'درجة حرارة صيف دبي 40°م تحويل إلى فهرنهايت: (40 × 9/5) + 32 = 104°ف'
    },
    {
      id: 'phone_plan',
      titleEn: 'Mobile Phone Plan',
      titleAr: 'باقة الهاتف المحمول',
      descriptionEn: 'Calculate monthly phone bill with data charges',
      descriptionAr: 'احسب فاتورة الهاتف الشهرية مع رسوم البيانات',
      expression: '50 + 0.1 * gb',
      variables: { gb: 15 },
      uaeContextEn: 'UAE mobile plan: AED 50 base + AED 0.1 per GB. For 15 GB: 50 + 0.1 × 15 = 51.50 AED',
      uaeContextAr: 'باقة الهاتف في الإمارات: 50 درهم أساسي + 0.1 درهم لكل GB. لـ 15 GB: 50 + 0.1 × 15 = 51.50 درهم'
    }
  ]

  // Syntax highlighting function
  const applySyntaxHighlighting = (text: string): string => {
    return text
      .replace(/(\d+)/g, '<span class="text-blue-600 font-bold">$1</span>')
      .replace(/([+\-*/])/g, '<span class="text-purple-600 font-bold">$1</span>')
      .replace(/([a-zA-Z_][a-zA-Z0-9_]*)/g, '<span class="text-green-600 font-semibold">$1</span>')
      .replace(/(\()/g, '<span class="text-orange-600 font-bold">$1</span>')
      .replace(/(\))/g, '<span class="text-orange-600 font-bold">$1</span>')
  }

  // Validate expression syntax
  const validateSyntax = (expr: string): boolean => {
    if (!expr.trim()) {
      setSyntaxError(language === 'en' ? 'Expression cannot be empty' : 'لا يمكن أن يكون التعبير فارغًا')
      return false
    }

    // Check for balanced parentheses
    let balance = 0
    for (let char of expr) {
      if (char === '(') balance++
      if (char === ')') balance--
      if (balance < 0) {
        setSyntaxError(language === 'en' ? 'Unbalanced parentheses' : 'أقواس غير متوازنة')
        return false
      }
    }
    if (balance !== 0) {
      setSyntaxError(language === 'en' ? 'Unbalanced parentheses' : 'أقواس غير متوازنة')
      return false
    }

    // Check for valid characters
    const validChars = /^[0-9+\-*/().\s_a-zA-Z]+$/
    if (!validChars.test(expr)) {
      setSyntaxError(language === 'en' ? 'Invalid characters in expression' : 'أحرف غير صالحة في التعبير')
      return false
    }

    setSyntaxError(null)
    return true
  }

  // Extract variables from expression
  const extractVariables = (expr: string): string[] => {
    const variablePattern = /[a-zA-Z_][a-zA-Z0-9_]*/g
    const matches = expr.match(variablePattern)
    return matches ? [...new Set(matches)] : []
  }

  // Parse and evaluate expression
  const parseAndEvaluate = () => {
    if (!validateSyntax(expression)) return

    setIsEvaluating(true)
    setCurrentStep(0)
    setEvaluationSteps([])

    try {
      const vars = extractVariables(expression)
      const varValues: Record<string, number> = {}
      
      // Initialize variables with values from state or defaults
      vars.forEach(v => {
        varValues[v] = variables[v] || 0
      })

      // Create evaluation steps
      const steps: string[] = []
      let currentExpr = expression

      // Step 1: Substitute variables
      steps.push(language === 'en' ? 'Original expression:' : 'التعبير الأصلي:')
      steps.push(currentExpr)

      if (vars.length > 0) {
        steps.push(language === 'en' ? 'Substitute variables:' : 'استبدال المتغيرات:')
        vars.forEach(v => {
          currentExpr = currentExpr.replace(new RegExp(`\\b${v}\\b`, 'g'), varValues[v].toString())
        })
        steps.push(currentExpr)
      }

      // Step 2: Evaluate expression
      steps.push(language === 'en' ? 'Evaluate expression:' : 'تقييم التعبير:')
      const result = eval(currentExpr)
      steps.push(language === 'en' ? `Result: ${result}` : `النتيجة: ${result}`)

      setEvaluationSteps(steps)
      setParsedExpression({
        expression,
        variables: varValues,
        steps,
        result
      })
    } catch (error) {
      setSyntaxError(language === 'en' ? 'Error evaluating expression' : 'خطأ في تقييم التعبير')
    } finally {
      setIsEvaluating(false)
    }
  }

  // Handle variable value change
  const handleVariableChange = (variable: string, value: string) => {
    const numValue = parseFloat(value) || 0
    setVariables(prev => ({
      ...prev,
      [variable]: numValue
    }))
  }

  // Load example
  const loadExample = (example: InteractiveExample) => {
    setExpression(example.expression)
    setVariables(example.variables)
    setSelectedExample(example)
    setShowExamples(false)
    setSyntaxError(null)
  }

  // Reset workspace
  const resetWorkspace = () => {
    setExpression('')
    setVariables({})
    setParsedExpression(null)
    setEvaluationSteps([])
    setCurrentStep(0)
    setSyntaxError(null)
    setSelectedExample(null)
  }

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
    }
  }, [expression])

  return (
    <div className="space-y-6">
      {/* Expression Input */}
      <Card className="border-2 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FunctionSquare className="w-5 h-5 text-blue-600" />
            <span>{language === 'en' ? 'Algebraic Expression Workspace' : 'مساحة العمل للتعبيرات الجبرية'}</span>
          </CardTitle>
          <CardDescription>
            {language === 'en' 
              ? 'Write and evaluate algebraic expressions with variables. Use +, -, *, / for operations.'
              : 'اكتب وقيم التعبيرات الجبرية مع المتغيرات. استخدم +, -, *, / للعمليات.'
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Expression Editor */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {language === 'en' ? 'Expression' : 'التعبير'}
            </label>
            <div className="relative">
              <textarea
                ref={textareaRef}
                value={expression}
                onChange={(e) => setExpression(e.target.value)}
                placeholder={language === 'en' ? 'Enter expression (e.g., 2x + 3y - 5)' : 'أدخل التعبير (مثال: 2س + 3ص - 5)'}
                className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm min-h-[60px]"
                rows={2}
              />
              {/* Syntax highlighting overlay */}
              {expression && (
                <div 
                  className="absolute top-3 left-3 pointer-events-none font-mono text-sm whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ __html: applySyntaxHighlighting(expression.replace(/\n/g, '<br>')) }}
                />
              )}
            </div>
            
            {/* Syntax Error Display */}
            {syntaxError && (
              <div className="flex items-center space-x-2 text-red-600 text-sm">
                <XCircle className="w-4 h-4" />
                <span>{syntaxError}</span>
              </div>
            )}
          </div>

          {/* Variables Section */}
          {extractVariables(expression).length > 0 && (
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {language === 'en' ? 'Variables' : 'المتغيرات'}
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {extractVariables(expression).map((variable) => (
                  <div key={variable} className="flex items-center space-x-2">
                    <span className="text-green-600 font-semibold font-mono">{variable}</span>
                    <span className="text-gray-500">=</span>
                    <Input
                      type="number"
                      value={variables[variable] || ''}
                      onChange={(e) => handleVariableChange(variable, e.target.value)}
                      placeholder="0"
                      className="flex-1 text-center"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <Button 
              onClick={parseAndEvaluate}
              disabled={!expression || isEvaluating}
              className="flex items-center space-x-2"
            >
              <Play className="w-4 h-4" />
              <span>{language === 'en' ? 'Evaluate' : 'قيم'}</span>
            </Button>
            
            <Button 
              onClick={() => setShowExamples(!showExamples)}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <Lightbulb className="w-4 h-4" />
              <span>{language === 'en' ? 'Examples' : 'أمثلة'}</span>
            </Button>
            
            <Button 
              onClick={resetWorkspace}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{language === 'en' ? 'Reset' : 'إعادة تعيين'}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Examples Panel */}
      {showExamples && (
        <Card className="border-2 border-yellow-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-yellow-600" />
              <span>{language === 'en' ? 'Interactive Examples' : 'أمثلة تفاعلية'}</span>
            </CardTitle>
            <CardDescription>
              {language === 'en' ? 'Click on an example to load it into the workspace' : 'انقر على مثال لتحميله في مساحة العمل'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {interactiveExamples.map((example) => (
                <div
                  key={example.id}
                  onClick={() => loadExample(example)}
                  className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors"
                >
                  <h4 className="font-semibold text-lg mb-2">
                    {language === 'en' ? example.titleEn : example.titleAr}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {language === 'en' ? example.descriptionEn : example.descriptionAr}
                  </p>
                  <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded font-mono text-sm mb-2">
                    {example.expression}
                  </div>
                  <p className="text-xs text-blue-600 dark:text-blue-400">
                    {language === 'en' ? example.uaeContextEn : example.uaeContextAr}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* UAE Context for Selected Example */}
      {selectedExample && (
        <Card className="border-2 border-green-200 bg-green-50 dark:bg-green-950">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-green-600" />
              <span>{language === 'en' ? 'UAE Context' : 'السياق الإماراتي'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-green-800 dark:text-green-200">
              {language === 'en' ? selectedExample.uaeContextEn : selectedExample.uaeContextAr}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Evaluation Steps */}
      {evaluationSteps.length > 0 && (
        <Card className="border-2 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <ArrowRight className="w-5 h-5 text-purple-600" />
              <span>{language === 'en' ? 'Step-by-Step Evaluation' : 'التقييم خطوة بخطوة'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {evaluationSteps.map((step, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border-l-4 ${
                    index === currentStep 
                      ? 'bg-blue-50 dark:bg-blue-950 border-blue-500' 
                      : index < currentStep 
                        ? 'bg-green-50 dark:bg-green-950 border-green-500' 
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {index < currentStep ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-gray-400" />
                    )}
                    <span className="font-mono text-sm">{step}</span>
                  </div>
                </div>
              ))}
              
              {/* Navigation */}
              {evaluationSteps.length > 1 && (
                <div className="flex justify-between items-center pt-4">
                  <Button
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep === 0}
                    variant="outline"
                    size="sm"
                  >
                    {language === 'en' ? 'Previous' : 'السابق'}
                  </Button>
                  
                  <span className="text-sm text-gray-500">
                    {language === 'en' ? `Step ${currentStep + 1} of ${evaluationSteps.length}` : `الخطوة ${currentStep + 1} من ${evaluationSteps.length}`}
                  </span>
                  
                  <Button
                    onClick={() => setCurrentStep(Math.min(evaluationSteps.length - 1, currentStep + 1))}
                    disabled={currentStep === evaluationSteps.length - 1}
                    variant="outline"
                    size="sm"
                  >
                    {language === 'en' ? 'Next' : 'التالي'}
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Reference */}
      <Card className="border-2 border-gray-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Variable className="w-5 h-5 text-gray-600" />
            <span>{language === 'en' ? 'Quick Reference' : 'مرجع سريع'}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2">{language === 'en' ? 'Operations' : 'العمليات'}</h4>
              <div className="space-y-1 font-mono">
                <div><span className="text-purple-600">+</span> {language === 'en' ? 'Addition' : 'جمع'}</div>
                <div><span className="text-purple-600">-</span> {language === 'en' ? 'Subtraction' : 'طرح'}</div>
                <div><span className="text-purple-600">*</span> {language === 'en' ? 'Multiplication' : 'ضرب'}</div>
                <div><span className="text-purple-600">/</span> {language === 'en' ? 'Division' : 'قسمة'}</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">{language === 'en' ? 'Examples' : 'أمثلة'}</h4>
              <div className="space-y-1 font-mono text-xs">
                <div><span className="text-green-600">2x + 3</span></div>
                <div><span className="text-green-600">price * 1.05</span></div>
                <div><span className="text-green-600">(a + b) / 2</span></div>
                <div><span className="text-green-600">5 + 2 * distance</span></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}