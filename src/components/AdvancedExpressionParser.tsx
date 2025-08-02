'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Calculator, 
  FunctionSquare, 
  CheckCircle, 
  XCircle, 
  Play,
  RotateCcw,
  Lightbulb,
  Target,
  ArrowRight,
  Plus,
  Minus,
  Divide,
  X,
  Braces,
  Zap
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface ExpressionNode {
  type: 'number' | 'variable' | 'operator' | 'parentheses'
  value: string
  children?: ExpressionNode[]
  result?: number
}

interface SolutionStep {
  step: number
  descriptionEn: string
  descriptionAr: string
  expression: string
  result?: number
  highlighted?: boolean
}

interface ExpressionAnalysis {
  originalExpression: string
  tokens: ExpressionNode[]
  steps: SolutionStep[]
  finalResult?: number
  error?: string
  complexity: 'simple' | 'moderate' | 'complex'
}

export default function AdvancedExpressionParser() {
  const { language } = useLanguage()
  const [expression, setExpression] = useState('')
  const [analysis, setAnalysis] = useState<ExpressionAnalysis | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const [variables, setVariables] = useState<Record<string, number>>({})

  // Tokenize expression
  const tokenizeExpression = (expr: string): ExpressionNode[] => {
    const tokens: ExpressionNode[] = []
    const regex = /(\d+\.?\d*|[a-zA-Z_][a-zA-Z0-9_]*|[+\-*/()])/g
    let match
    
    while ((match = regex.exec(expr)) !== null) {
      const value = match[0]
      let type: ExpressionNode['type'] = 'operator'
      
      if (/^\d+\.?\d*$/.test(value)) {
        type = 'number'
      } else if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(value)) {
        type = 'variable'
      } else if (value === '(' || value === ')') {
        type = 'parentheses'
      }
      
      tokens.push({ type, value })
    }
    
    return tokens
  }

  // Validate expression syntax
  const validateExpression = (tokens: ExpressionNode[]): string | null => {
    let parenCount = 0
    
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i]
      
      if (token.type === 'parentheses') {
        if (token.value === '(') {
          parenCount++
        } else {
          parenCount--
          if (parenCount < 0) {
            return language === 'en' ? 'Mismatched parentheses' : 'أقواس غير متطابقة'
          }
        }
      }
      
      // Check for invalid operator sequences
      if (token.type === 'operator') {
        if (i === 0 || i === tokens.length - 1) {
          return language === 'en' ? 'Operator cannot be at start or end' : 'لا يمكن أن يكون العامل في البداية أو النهاية'
        }
        const prevToken = tokens[i - 1]
        const nextToken = tokens[i + 1]
        
        if (prevToken.type === 'operator' && token.value !== '-') {
          return language === 'en' ? 'Consecutive operators not allowed' : 'العوامل المتتالية غير مسموحة'
        }
      }
    }
    
    if (parenCount !== 0) {
      return language === 'en' ? 'Unbalanced parentheses' : 'أقواس غير متوازنة'
    }
    
    return null
  }

  // Evaluate expression with step-by-step breakdown
  const evaluateWithSteps = (tokens: ExpressionNode[], vars: Record<string, number>): SolutionStep[] => {
    const steps: SolutionStep[] = []
    let currentExpr = tokens.map(t => t.value).join(' ')
    
    // Step 1: Original expression
    steps.push({
      step: 1,
      descriptionEn: 'Original expression',
      descriptionAr: 'التعبير الأصلي',
      expression: currentExpr
    })
    
    // Step 2: Substitute variables
    const variableTokens = tokens.filter(t => t.type === 'variable')
    if (variableTokens.length > 0) {
      let substitutedExpr = currentExpr
      variableTokens.forEach(token => {
        const value = vars[token.value] || 0
        substitutedExpr = substitutedExpr.replace(new RegExp(`\\b${token.value}\\b`, 'g'), value.toString())
      })
      
      steps.push({
        step: 2,
        descriptionEn: 'Substitute variables with values',
        descriptionAr: 'استبدال المتغيرات بالقيم',
        expression: substitutedExpr
      })
      currentExpr = substitutedExpr
    }
    
    // Step 3: Evaluate parentheses
    const parenRegex = /\(([^()]+)\)/
    let stepNum = 3
    let match
    
    while ((match = parenRegex.exec(currentExpr)) !== null) {
      const innerExpr = match[1]
      try {
        const result = eval(innerExpr)
        currentExpr = currentExpr.replace(match[0], result.toString())
        
        steps.push({
          step: stepNum++,
          descriptionEn: `Evaluate parentheses: ${innerExpr}`,
          descriptionAr: `تقييم الأقواس: ${innerExpr}`,
          expression: currentExpr
        })
      } catch (error) {
        break
      }
    }
    
    // Step 4: Evaluate multiplication and division (left to right)
    const multDivRegex = /(\d+\.?\d*)\s*([*/])\s*(\d+\.?\d*)/
    let stepCount = stepNum
    
    while ((match = multDivRegex.exec(currentExpr)) !== null) {
      const [fullMatch, left, op, right] = match
      let result: number
      
      if (op === '*') {
        result = parseFloat(left) * parseFloat(right)
      } else {
        result = parseFloat(left) / parseFloat(right)
      }
      
      currentExpr = currentExpr.replace(fullMatch, result.toString())
      
      steps.push({
        step: stepCount++,
        descriptionEn: `${op === '*' ? 'Multiply' : 'Divide'}: ${left} ${op} ${right} = ${result}`,
        descriptionAr: `${op === '*' ? 'اضرب' : 'اقسم'}: ${left} ${op} ${right} = ${result}`,
        expression: currentExpr
      })
    }
    
    // Step 5: Evaluate addition and subtraction (left to right)
    const addSubRegex = /(\d+\.?\d*)\s*([+-])\s*(\d+\.?\d*)/
    
    while ((match = addSubRegex.exec(currentExpr)) !== null) {
      const [fullMatch, left, op, right] = match
      let result: number
      
      if (op === '+') {
        result = parseFloat(left) + parseFloat(right)
      } else {
        result = parseFloat(left) - parseFloat(right)
      }
      
      currentExpr = currentExpr.replace(fullMatch, result.toString())
      
      steps.push({
        step: stepCount++,
        descriptionEn: `${op === '+' ? 'Add' : 'Subtract'}: ${left} ${op} ${right} = ${result}`,
        descriptionAr: `${op === '+' ? 'اجمع' : 'اطرح'}: ${left} ${op} ${right} = ${result}`,
        expression: currentExpr
      })
    }
    
    // Final result
    const finalResult = parseFloat(currentExpr)
    steps.push({
      step: stepCount,
      descriptionEn: 'Final result',
      descriptionAr: 'النتيجة النهائية',
      expression: currentExpr,
      result: finalResult,
      highlighted: true
    })
    
    return steps
  }

  // Analyze expression
  const analyzeExpression = () => {
    if (!expression.trim()) return
    
    setIsAnalyzing(true)
    setCurrentStep(0)
    
    try {
      const tokens = tokenizeExpression(expression)
      const validationError = validateExpression(tokens)
      
      if (validationError) {
        setAnalysis({
          originalExpression: expression,
          tokens,
          steps: [],
          error: validationError,
          complexity: 'simple'
        })
        return
      }
      
      // Extract variables
      const variableTokens = tokens.filter(t => t.type === 'variable')
      const vars: Record<string, number> = {}
      
      variableTokens.forEach(token => {
        vars[token.value] = variables[token.value] || Math.floor(Math.random() * 10) + 1
      })
      
      // Evaluate with steps
      const steps = evaluateWithSteps(tokens, vars)
      
      // Determine complexity
      let complexity: 'simple' | 'moderate' | 'complex' = 'simple'
      if (tokens.length > 5) complexity = 'moderate'
      if (tokens.length > 10 || expression.includes('(')) complexity = 'complex'
      
      const finalResult = steps[steps.length - 1]?.result
      
      setAnalysis({
        originalExpression: expression,
        tokens,
        steps,
        finalResult,
        complexity
      })
      
      // Update variables with used values
      setVariables(prev => ({ ...prev, ...vars }))
      
    } catch (error) {
      setAnalysis({
        originalExpression: expression,
        tokens: [],
        steps: [],
        error: language === 'en' ? 'Analysis failed' : 'فشل التحليل',
        complexity: 'simple'
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  // Apply syntax highlighting
  const highlightSyntax = (expr: string): string => {
    return expr
      .replace(/(\d+\.?\d*)/g, '<span class="text-blue-600 font-bold">$1</span>')
      .replace(/([a-zA-Z_][a-zA-Z0-9_]*)/g, '<span class="text-green-600 font-semibold">$1</span>')
      .replace(/([+\-*/])/g, '<span class="text-purple-600 font-bold">$1</span>')
      .replace(/(\(|\))/g, '<span class="text-orange-600 font-bold">$1</span>')
  }

  // Get complexity color
  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'simple': return 'bg-green-100 text-green-800'
      case 'moderate': return 'bg-yellow-100 text-yellow-800'
      case 'complex': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  // Reset analysis
  const resetAnalysis = () => {
    setExpression('')
    setAnalysis(null)
    setCurrentStep(0)
    setVariables({})
  }

  return (
    <div className="space-y-6">
      {/* Expression Input */}
      <Card className="border-2 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FunctionSquare className="w-5 h-5 text-blue-600" />
            <span>{language === 'en' ? 'Advanced Expression Parser' : 'محلل التعبيرات المتقدم'}</span>
          </CardTitle>
          <CardDescription>
            {language === 'en' 
              ? 'Enter algebraic expressions for detailed step-by-step analysis and evaluation'
              : 'أدخل التعبيرات الجبرية للتحليل والتقييم التفصيلي خطوة بخطوة'
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {language === 'en' ? 'Expression' : 'التعبير'}
            </label>
            <div className="relative">
              <textarea
                value={expression}
                onChange={(e) => setExpression(e.target.value)}
                placeholder={language === 'en' ? 'e.g., 2x + 3y - 5 or (a + b) * (c - d)' : 'مثال: 2س + 3ص - 5 أو (أ + ب) * (ج - د)'}
                className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm min-h-[80px]"
                rows={3}
              />
              {expression && (
                <div 
                  className="absolute top-3 left-3 pointer-events-none font-mono text-sm whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ __html: highlightSyntax(expression) }}
                />
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button 
              onClick={analyzeExpression}
              disabled={!expression || isAnalyzing}
              className="flex items-center space-x-2"
            >
              <Zap className="w-4 h-4" />
              <span>{language === 'en' ? 'Analyze' : 'حلل'}</span>
            </Button>
            
            <Button 
              onClick={() => setShowHelp(!showHelp)}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <Lightbulb className="w-4 h-4" />
              <span>{language === 'en' ? 'Help' : 'مساعدة'}</span>
            </Button>
            
            <Button 
              onClick={resetAnalysis}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{language === 'en' ? 'Reset' : 'إعادة تعيين'}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Help Panel */}
      {showHelp && (
        <Card className="border-2 border-yellow-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
              <span>{language === 'en' ? 'How to Use' : 'كيفة الاستخدام'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2">{language === 'en' ? 'Supported Operations' : 'العمليات المدعومة'}</h4>
                <ul className="space-y-1">
                  <li>• + {language === 'en' ? 'Addition' : 'جمع'}</li>
                  <li>• - {language === 'en' ? 'Subtraction' : 'طرح'}</li>
                  <li>• * {language === 'en' ? 'Multiplication' : 'ضرب'}</li>
                  <li>• / {language === 'en' ? 'Division' : 'قسمة'}</li>
                  <li>• () {language === 'en' ? 'Parentheses' : 'أقواس'}</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">{language === 'en' ? 'Examples' : 'أمثلة'}</h4>
                <ul className="space-y-1 font-mono text-xs">
                  <li>• 2x + 3y</li>
                  <li>• (a + b) * c</li>
                  <li>• 5 * (x - 2) / 4</li>
                  <li>• price * 1.05 + tax</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Analysis Results */}
      {analysis && (
        <div className="space-y-6">
          {/* Analysis Overview */}
          <Card className="border-2 border-purple-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-purple-600" />
                <span>{language === 'en' ? 'Analysis Results' : 'نتائج التحليل'}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {analysis.tokens.length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {language === 'en' ? 'Tokens' : 'الرموز'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {analysis.steps.length - 1}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {language === 'en' ? 'Steps' : 'الخطوات'}
                  </div>
                </div>
                <div className="text-center">
                  <Badge className={getComplexityColor(analysis.complexity)}>
                    {language === 'en' ? analysis.complexity : 
                      analysis.complexity === 'simple' ? 'بسيط' :
                      analysis.complexity === 'moderate' ? 'متوسط' : 'معقد'
                    }
                  </Badge>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {language === 'en' ? 'Complexity' : 'التعقيد'}
                  </div>
                </div>
              </div>
              
              {analysis.error && (
                <div className="mt-4 p-3 bg-red-50 dark:bg-red-950 rounded-lg">
                  <div className="flex items-center space-x-2 text-red-600">
                    <XCircle className="w-4 h-4" />
                    <span className="font-medium">{analysis.error}</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Step-by-Step Solution */}
          {analysis.steps.length > 0 && (
            <Card className="border-2 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ArrowRight className="w-5 h-5 text-green-600" />
                  <span>{language === 'en' ? 'Step-by-Step Solution' : 'الحل خطوة بخطوة'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analysis.steps.map((step, index) => (
                    <div
                      key={step.step}
                      className={`p-4 rounded-lg border-l-4 ${
                        step.highlighted 
                          ? 'bg-green-50 dark:bg-green-950 border-green-500 shadow-md' 
                          : index <= currentStep 
                            ? 'bg-blue-50 dark:bg-blue-950 border-blue-500' 
                            : 'bg-gray-50 dark:bg-gray-800 border-gray-300'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                              step.highlighted 
                                ? 'bg-green-600 text-white' 
                                : index <= currentStep 
                                  ? 'bg-blue-600 text-white' 
                                  : 'bg-gray-400 text-white'
                            }`}>
                              {step.step}
                            </div>
                            <h4 className="font-medium">
                              {language === 'en' ? step.descriptionEn : step.descriptionAr}
                            </h4>
                          </div>
                          
                          <div className="font-mono text-lg p-2 bg-white dark:bg-gray-800 rounded">
                            {step.expression}
                          </div>
                          
                          {step.result !== undefined && (
                            <div className="mt-2 text-green-600 font-semibold">
                              {language === 'en' ? 'Result: ' : 'النتيجة: '}{step.result}
                            </div>
                          )}
                        </div>
                        
                        {index <= currentStep && (
                          <CheckCircle className="w-5 h-5 text-green-600 mt-2" />
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {/* Navigation */}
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
                      {language === 'en' ? `Step ${currentStep + 1} of ${analysis.steps.length}` : `الخطوة ${currentStep + 1} من ${analysis.steps.length}`}
                    </span>
                    
                    <Button
                      onClick={() => setCurrentStep(Math.min(analysis.steps.length - 1, currentStep + 1))}
                      disabled={currentStep === analysis.steps.length - 1}
                      variant="outline"
                      size="sm"
                    >
                      {language === 'en' ? 'Next' : 'التالي'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Variables Used */}
          {Object.keys(variables).length > 0 && (
            <Card className="border-2 border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Braces className="w-5 h-5 text-orange-600" />
                  <span>{language === 'en' ? 'Variables Used' : 'المتغيرات المستخدمة'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {Object.entries(variables).map(([varName, value]) => (
                    <div key={varName} className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-950 rounded-lg">
                      <span className="font-mono text-green-600 font-semibold">{varName}</span>
                      <span className="font-mono text-blue-600">= {value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}