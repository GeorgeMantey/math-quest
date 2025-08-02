'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AlertCircle, CheckCircle, Calculator, Variable, Square } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface ExpressionPart {
  type: 'number' | 'variable' | 'operator' | 'parenthesis'
  value: string
  id: string
}

interface Variable {
  name: string
  value: number
  description: string
}

interface ExpressionExample {
  id: string
  titleEn: string
  titleAr: string
  expression: string
  descriptionEn: string
  descriptionAr: string
  variables: Variable[]
}

const MathExpressionWorkspace = () => {
  const { language } = useLanguage()
  const [expression, setExpression] = useState<ExpressionPart[]>([])
  const [variables, setVariables] = useState<Variable[]>([
    { name: 'x', value: 5, description: 'Number of kilometers' },
    { name: 'y', value: 3, description: 'Number of items' }
  ])
  const [result, setResult] = useState<number | null>(null)
  const [error, setError] = useState<string>('')
  const [selectedExample, setSelectedExample] = useState<string>('')
  const [isEvaluating, setIsEvaluating] = useState(false)
  const expressionRef = useRef<HTMLDivElement>(null)

  const examples: ExpressionExample[] = [
    {
      id: 'taxi_fare',
      titleEn: 'Dubai Taxi Fare',
      titleAr: 'أجرة سيارة الأجرة في دبي',
      expression: '5 + 2*x',
      descriptionEn: 'Base fare AED 5 + AED 2 per kilometer',
      descriptionAr: 'الأجر الأساسي 5 دراهم + 2 درهم لكل كيلومتر',
      variables: [
        { name: 'x', value: 10, description: 'Distance in kilometers' }
      ]
    },
    {
      id: 'vat_calculation',
      titleEn: 'VAT Calculation',
      titleAr: 'حساب ضريبة القيمة المضافة',
      expression: 'price * 1.05',
      descriptionEn: 'Original price + 5% VAT',
      descriptionAr: 'السعر الأصلي + 5% ضريبة القيمة المضافة',
      variables: [
        { name: 'price', value: 1000, description: 'Original price in AED' }
      ]
    },
    {
      id: 'area_calculation',
      titleEn: 'Rectangle Area',
      titleAr: 'مساحة المستطيل',
      expression: 'length * width',
      descriptionEn: 'Area of a rectangle',
      descriptionAr: 'مساحة المستطيل',
      variables: [
        { name: 'length', value: 8, description: 'Length in meters' },
        { name: 'width', value: 6, description: 'Width in meters' }
      ]
    }
  ]

  const addExpressionPart = (type: ExpressionPart['type'], value: string) => {
    const newPart: ExpressionPart = {
      type,
      value,
      id: Date.now().toString()
    }
    setExpression([...expression, newPart])
    setError('')
    setResult(null)
  }

  const removeExpressionPart = (id: string) => {
    setExpression(expression.filter(part => part.id !== id))
    setError('')
    setResult(null)
  }

  const clearExpression = () => {
    setExpression([])
    setError('')
    setResult(null)
  }

  const updateVariableValue = (name: string, value: number) => {
    setVariables(variables.map(v => 
      v.name === name ? { ...v, value } : v
    ))
    setResult(null)
  }

  const evaluateExpression = () => {
    if (expression.length === 0) {
      setError(language === 'en' ? 'Please build an expression first' : 'الرجاء بناء تعبير أولاً')
      return
    }

    setIsEvaluating(true)
    setError('')

    try {
      const expressionString = expression.map(part => {
        if (part.type === 'variable') {
          const variable = variables.find(v => v.name === part.value)
          return variable ? variable.value.toString() : '0'
        }
        return part.value
      }).join('')

      // Simple expression evaluation (for demo purposes)
      // In a real application, you'd use a proper math expression parser
      const sanitizedExpression = expressionString
        .replace(/[^0-9+\-*/().\s]/g, '')
        .replace(/\s+/g, '')

      if (!sanitizedExpression) {
        throw new Error(language === 'en' ? 'Invalid expression' : 'تعبير غير صالح')
      }

      // Basic safety check for evaluation
      if (sanitizedExpression.length > 50) {
        throw new Error(language === 'en' ? 'Expression too long' : 'التعبير طويل جدًا')
      }

      const evalResult = Function('"use strict"; return (' + sanitizedExpression + ')')()
      
      if (typeof evalResult === 'number' && isFinite(evalResult)) {
        setResult(evalResult)
      } else {
        throw new Error(language === 'en' ? 'Cannot evaluate to a number' : 'لا يمكن التقييم إلى رقم')
      }
    } catch (err) {
      setError(language === 'en' ? 'Error evaluating expression: ' + err.message : 'خطأ في تقييم التعبير: ' + err.message)
      setResult(null)
    } finally {
      setIsEvaluating(false)
    }
  }

  const loadExample = (exampleId: string) => {
    const example = examples.find(ex => ex.id === exampleId)
    if (!example) return

    setSelectedExample(exampleId)
    setVariables(example.variables)
    
    // Parse example expression into parts
    const parts: ExpressionPart[] = []
    const tokens = example.expression.split(/([+\-*/()])/).filter(token => token.trim())
    
    tokens.forEach(token => {
      const trimmed = token.trim()
      if (!trimmed) return

      if (['+', '-', '*', '/'].includes(trimmed)) {
        parts.push({ type: 'operator', value: trimmed, id: Date.now().toString() + Math.random() })
      } else if (['(', ')'].includes(trimmed)) {
        parts.push({ type: 'parenthesis', value: trimmed, id: Date.now().toString() + Math.random() })
      } else if (/^\d+$/.test(trimmed)) {
        parts.push({ type: 'number', value: trimmed, id: Date.now().toString() + Math.random() })
      } else {
        parts.push({ type: 'variable', value: trimmed, id: Date.now().toString() + Math.random() })
      }
    })

    setExpression(parts)
    setError('')
    setResult(null)
  }

  const getExpressionDisplay = () => {
    return expression.map(part => {
      let className = ''
      switch (part.type) {
        case 'number':
          className = 'text-blue-600 font-mono'
          break
        case 'variable':
          className = 'text-green-600 font-mono italic'
          break
        case 'operator':
          className = 'text-purple-600 font-mono font-bold'
          break
        case 'parenthesis':
          className = 'text-gray-600 font-mono'
          break
      }
      return `<span class="${className}">${part.value}</span>`
    }).join(' ')
  }

  const getSyntaxHighlightClass = (type: ExpressionPart['type']) => {
    switch (type.type) {
      case 'number':
        return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'variable':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'operator':
        return 'bg-purple-100 text-purple-800 border-purple-300'
      case 'parenthesis':
        return 'bg-gray-100 text-gray-800 border-gray-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Variable className="h-6 w-6" />
            {language === 'en' ? 'Mathematical Expression Workspace' : 'مساحة عمل التعبيرات الرياضية'}
          </CardTitle>
          <CardDescription>
            {language === 'en' 
              ? 'Build and evaluate mathematical expressions with variables and operators' 
              : 'بناء وتقييم التعبيرات الرياضية مع المتغيرات والعوامل'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="builder" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="builder">
                {language === 'en' ? 'Expression Builder' : 'منشئ التعبيرات'}
              </TabsTrigger>
              <TabsTrigger value="variables">
                {language === 'en' ? 'Variables' : 'المتغيرات'}
              </TabsTrigger>
              <TabsTrigger value="examples">
                {language === 'en' ? 'Examples' : 'أمثلة'}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="builder" className="space-y-4">
              {/* Expression Display */}
              <div className="p-4 bg-gray-50 rounded-lg border min-h-[60px]">
                <div className="text-lg font-mono" dangerouslySetInnerHTML={{ __html: getExpressionDisplay() }} />
                {expression.length === 0 && (
                  <div className="text-gray-400 text-center">
                    {language === 'en' ? 'Start building your expression...' : 'ابدأ في بناء تعبيرك...'}
                  </div>
                )}
              </div>

              {/* Expression Parts */}
              {expression.length > 0 && (
                <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg">
                  {expression.map((part, index) => (
                    <Badge
                      key={part.id}
                      variant="outline"
                      className={`${getSyntaxHighlightClass(part)} cursor-pointer hover:opacity-80`}
                      onClick={() => removeExpressionPart(part.id)}
                    >
                      {part.value}
                      <span className="ml-1 text-xs">×</span>
                    </Badge>
                  ))}
                </div>
              )}

              {/* Controls */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <Button
                  variant="outline"
                  onClick={() => addExpressionPart('number', '1')}
                  className="h-12"
                >
                  1
                </Button>
                <Button
                  variant="outline"
                  onClick={() => addExpressionPart('number', '2')}
                  className="h-12"
                >
                  2
                </Button>
                <Button
                  variant="outline"
                  onClick={() => addExpressionPart('number', '5')}
                  className="h-12"
                >
                  5
                </Button>
                <Button
                  variant="outline"
                  onClick={() => addExpressionPart('number', '10')}
                  className="h-12"
                >
                  10
                </Button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <Button
                  variant="outline"
                  onClick={() => addExpressionPart('operator', '+')}
                  className="h-12 text-lg"
                >
                  +
                </Button>
                <Button
                  variant="outline"
                  onClick={() => addExpressionPart('operator', '-')}
                  className="h-12 text-lg"
                >
                  -
                </Button>
                <Button
                  variant="outline"
                  onClick={() => addExpressionPart('operator', '*')}
                  className="h-12 text-lg"
                >
                  ×
                </Button>
                <Button
                  variant="outline"
                  onClick={() => addExpressionPart('operator', '/')}
                  className="h-12 text-lg"
                >
                  ÷
                </Button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <Button
                  variant="outline"
                  onClick={() => addExpressionPart('parenthesis', '(')}
                  className="h-12 text-lg"
                >
                  (
                </Button>
                <Button
                  variant="outline"
                  onClick={() => addExpressionPart('parenthesis', ')')}
                  className="h-12 text-lg"
                >
                  )
                </Button>
                <Button
                  variant="outline"
                  onClick={() => addExpressionPart('variable', 'x')}
                  className="h-12"
                >
                  x
                </Button>
                <Button
                  variant="outline"
                  onClick={() => addExpressionPart('variable', 'y')}
                  className="h-12"
                >
                  y
                </Button>
              </div>

              <div className="flex gap-2">
                <Button onClick={evaluateExpression} disabled={isEvaluating || expression.length === 0}>
                  <Calculator className="h-4 w-4 mr-2" />
                  {language === 'en' ? 'Evaluate' : 'قيّم'}
                </Button>
                <Button variant="outline" onClick={clearExpression}>
                  {language === 'en' ? 'Clear' : 'مسح'}
                </Button>
              </div>

              {/* Result */}
              {result !== null && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-green-800">
                      {language === 'en' ? 'Result:' : 'النتيجة:'}
                    </span>
                  </div>
                  <div className="text-2xl font-mono text-green-700 mt-2">
                    {result}
                  </div>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-red-600" />
                    <span className="font-semibold text-red-800">
                      {language === 'en' ? 'Error:' : 'خطأ:'}
                    </span>
                  </div>
                  <div className="text-red-700 mt-2">
                    {error}
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="variables" className="space-y-4">
              <div className="space-y-4">
                {variables.map((variable, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {variable.name}
                      </label>
                      <p className="text-sm text-gray-500">
                        {variable.description}
                      </p>
                    </div>
                    <div className="w-32">
                      <Input
                        type="number"
                        value={variable.value}
                        onChange={(e) => updateVariableValue(variable.name, parseFloat(e.target.value) || 0)}
                        className="text-right"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="examples" className="space-y-4">
              <div className="grid gap-4">
                {examples.map((example) => (
                  <Card 
                    key={example.id} 
                    className={`cursor-pointer transition-colors ${
                      selectedExample === example.id ? 'ring-2 ring-blue-500' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => loadExample(example.id)}
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">
                        {language === 'en' ? example.titleEn : example.titleAr}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="font-mono text-lg mb-2">
                        {example.expression}
                      </div>
                      <p className="text-sm text-gray-600">
                        {language === 'en' ? example.descriptionEn : example.descriptionAr}
                      </p>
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

export default MathExpressionWorkspace