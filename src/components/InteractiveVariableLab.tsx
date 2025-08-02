'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Calculator, 
  Variable, 
  FunctionSquare, 
  Play,
  RotateCcw,
  TrendingUp,
  Target,
  RefreshCw,
  Plus,
  Minus,
  ArrowUp,
  ArrowDown,
  Activity,
  Zap,
  BarChart3,
  LineChart
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface VariableDefinition {
  name: string
  value: number
  min: number
  max: number
  step: number
  unit?: string
  descriptionEn: string
  descriptionAr: string
}

interface ExpressionTemplate {
  id: string
  titleEn: string
  titleAr: string
  expression: string
  variables: VariableDefinition[]
  uaeContextEn: string
  uaeContextAr: string
  category: 'finance' | 'physics' | 'business' | 'geometry'
}

interface CalculationResult {
  expression: string
  result: number
  variables: Record<string, number>
  timestamp: number
}

export default function InteractiveVariableLab() {
  const { language } = useLanguage()
  const [selectedTemplate, setSelectedTemplate] = useState<ExpressionTemplate | null>(null)
  const [variables, setVariables] = useState<Record<string, number>>({})
  const [currentResult, setCurrentResult] = useState<number | null>(null)
  const [calculationHistory, setCalculationHistory] = useState<CalculationResult[]>([])
  const [isRealTimeMode, setIsRealTimeMode] = useState(true)
  const [showAnalysis, setShowAnalysis] = useState(false)
  const [expressionInput, setExpressionInput] = useState('')

  // UAE-context expression templates
  const expressionTemplates: ExpressionTemplate[] = [
    {
      id: 'dubai_taxi',
      titleEn: 'Dubai Taxi Fare Calculator',
      titleAr: 'حاسبة أجرة سيارة الأجرة في دبي',
      expression: 'baseFare + (distance * ratePerKm)',
      variables: [
        {
          name: 'baseFare',
          value: 5,
          min: 3,
          max: 10,
          step: 0.5,
          unit: 'AED',
          descriptionEn: 'Base fare for any trip',
          descriptionAr: 'الأجر الأساسي لأي رحلة'
        },
        {
          name: 'distance',
          value: 8,
          min: 1,
          max: 50,
          step: 1,
          unit: 'km',
          descriptionEn: 'Trip distance in kilometers',
          descriptionAr: 'مسافة الرحلة بالكيلومترات'
        },
        {
          name: 'ratePerKm',
          value: 2,
          min: 1,
          max: 5,
          step: 0.1,
          unit: 'AED/km',
          descriptionEn: 'Rate per kilometer',
          descriptionAr: 'السعر لكل كيلومتر'
        }
      ],
      uaeContextEn: 'Calculate taxi fares in Dubai using the official RTA fare structure. Base fare covers the first few kilometers, with additional charges per kilometer.',
      uaeContextAr: 'احسب أجور سيارات الأجرة في دبي باستخدام هيكل الأسعار الرسمي لهيئة الطرق والمواصلات. الأجر الأساسي يغطي الكيلومترات الأولى، مع رسوم إضافية لكل كيلومتر.',
      category: 'finance'
    },
    {
      id: 'uae_vat',
      titleEn: 'UAE VAT Calculator',
      titleAr: 'حاسبة ضريبة القيمة المضافة الإماراتية',
      expression: 'price * (1 + vatRate / 100)',
      variables: [
        {
          name: 'price',
          value: 1000,
          min: 10,
          max: 10000,
          step: 50,
          unit: 'AED',
          descriptionEn: 'Original price before VAT',
          descriptionAr: 'السعر الأصلي قبل ضريبة القيمة المضافة'
        },
        {
          name: 'vatRate',
          value: 5,
          min: 0,
          max: 20,
          step: 1,
          unit: '%',
          descriptionEn: 'VAT percentage rate',
          descriptionAr: 'نسبة ضريبة القيمة المضافة'
        }
      ],
      uaeContextEn: 'Calculate the total cost including UAE VAT. Standard VAT rate is 5%, but some items may have different rates or be exempt.',
      uaeContextAr: 'احسب التكلفة الإجمالية شاملة ضريبة القيمة المضافة الإماراتية. معدل الضريبة القياسي هو 5%، ولكن بعض المواد قد يكون لها معدلات مختلفة أو معفاة.',
      category: 'finance'
    },
    {
      id: 'temperature_conversion',
      titleEn: 'Temperature Conversion',
      titleAr: 'تحويل درجة الحرارة',
      expression: '(celsius * 9/5) + 32',
      variables: [
        {
          name: 'celsius',
          value: 40,
          min: -20,
          max: 60,
          step: 1,
          unit: '°C',
          descriptionEn: 'Temperature in Celsius',
          descriptionAr: 'درجة الحرارة بالمئوية'
        }
      ],
      uaeContextEn: 'Convert between Celsius and Fahrenheit. Dubai summer temperatures can reach 40-45°C, which is 104-113°F.',
      uaeContextAr: 'حوّل بين المئوية والفهرنهايت. يمكن أن تصل درجات حرارة صيف دبي إلى 40-45°م، والتي تعادل 104-113°ف.',
      category: 'physics'
    },
    {
      id: 'business_profit',
      titleEn: 'Business Profit Calculator',
      titleAr: 'حاسبة أرباح الأعمال',
      expression: 'revenue - (fixedCosts + variableCosts * quantity)',
      variables: [
        {
          name: 'revenue',
          value: 50000,
          min: 1000,
          max: 200000,
          step: 1000,
          unit: 'AED',
          descriptionEn: 'Total revenue',
          descriptionAr: 'إجمالي الإيرادات'
        },
        {
          name: 'fixedCosts',
          value: 15000,
          min: 1000,
          max: 50000,
          step: 500,
          unit: 'AED',
          descriptionEn: 'Fixed operating costs',
          descriptionAr: 'التكاليف التشغيلية الثابتة'
        },
        {
          name: 'variableCosts',
          value: 25,
          min: 5,
          max: 100,
          step: 1,
          unit: 'AED/unit',
          descriptionEn: 'Cost per unit produced',
          descriptionAr: 'التكلفة لكل وحدة منتجة'
        },
        {
          name: 'quantity',
          value: 1000,
          min: 100,
          max: 5000,
          step: 50,
          unit: 'units',
          descriptionEn: 'Number of units produced/sold',
          descriptionAr: 'عدد الوحدات المنتجة/المباعة'
        }
      ],
      uaeContextEn: 'Calculate business profit for UAE-based companies. Consider Dubai\'s competitive market conditions and operating costs.',
      uaeContextAr: 'احسب أرباح الأعمال للشركات العاملة في الإمارات. ضع في اعتبارك ظروف السوق التنافسية في دبي والتكاليف التشغيلية.',
      category: 'business'
    },
    {
      id: 'rectangle_area',
      titleEn: 'Rectangle Area Calculator',
      titleAr: 'حاسبة مساحة المستطيل',
      expression: 'length * width',
      variables: [
        {
          name: 'length',
          value: 10,
          min: 1,
          max: 50,
          step: 0.5,
          unit: 'm',
          descriptionEn: 'Length of rectangle',
          descriptionAr: 'طول المستطيل'
        },
        {
          name: 'width',
          value: 6,
          min: 1,
          max: 30,
          step: 0.5,
          unit: 'm',
          descriptionEn: 'Width of rectangle',
          descriptionAr: 'عرض المستطيل'
        }
      ],
      uaeContextEn: 'Calculate the area of rectangular spaces. Useful for calculating room areas in UAE homes and offices.',
      uaeContextAr: 'احسب مساحة المساحات المستطيلة. مفيد لحساب مساحات الغرف في المنازل والمكاتب الإماراتية.',
      category: 'geometry'
    }
  ]

  // Evaluate expression with current variables
  const evaluateExpression = useCallback((expr: string, vars: Record<string, number>): number | null => {
    try {
      // Create a safe evaluation context
      const evalContext = { ...vars }
      
      // Replace variable names with their values
      let processedExpr = expr
      Object.keys(vars).forEach(varName => {
        const regex = new RegExp(`\\b${varName}\\b`, 'g')
        processedExpr = processedExpr.replace(regex, vars[varName].toString())
      })
      
      // Safe evaluation
      return Function('"use strict"; return (' + processedExpr + ')')()
    } catch (error) {
      console.error('Evaluation error:', error)
      return null
    }
  }, [])

  // Update calculation when variables change
  useEffect(() => {
    if (selectedTemplate && isRealTimeMode) {
      const result = evaluateExpression(selectedTemplate.expression, variables)
      setCurrentResult(result)
      
      if (result !== null) {
        const calculation: CalculationResult = {
          expression: selectedTemplate.expression,
          result,
          variables: { ...variables },
          timestamp: Date.now()
        }
        
        setCalculationHistory(prev => {
          const newHistory = [...prev, calculation]
          return newHistory.slice(-20) // Keep last 20 calculations
        })
      }
    }
  }, [variables, selectedTemplate, isRealTimeMode, evaluateExpression])

  // Load template
  const loadTemplate = (template: ExpressionTemplate) => {
    setSelectedTemplate(template)
    setExpressionInput(template.expression)
    
    const initialVars: Record<string, number> = {}
    template.variables.forEach(v => {
      initialVars[v.name] = v.value
    })
    setVariables(initialVars)
    setCurrentResult(null)
    setCalculationHistory([])
  }

  // Update variable value
  const updateVariable = (name: string, value: number) => {
    setVariables(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Calculate manually
  const calculateManually = () => {
    if (selectedTemplate && !isRealTimeMode) {
      const result = evaluateExpression(selectedTemplate.expression, variables)
      setCurrentResult(result)
      
      if (result !== null) {
        const calculation: CalculationResult = {
          expression: selectedTemplate.expression,
          result,
          variables: { ...variables },
          timestamp: Date.now()
        }
        
        setCalculationHistory(prev => [...prev, calculation])
      }
    }
  }

  // Reset to template defaults
  const resetToDefaults = () => {
    if (selectedTemplate) {
      const defaultVars: Record<string, number> = {}
      selectedTemplate.variables.forEach(v => {
        defaultVars[v.name] = v.value
      })
      setVariables(defaultVars)
      setCurrentResult(null)
      setCalculationHistory([])
    }
  }

  // Get trend analysis
  const getTrendAnalysis = () => {
    if (calculationHistory.length < 2) return null
    
    const recent = calculationHistory.slice(-10)
    const values = recent.map(c => c.result)
    const avg = values.reduce((a, b) => a + b, 0) / values.length
    const min = Math.min(...values)
    const max = Math.max(...values)
    const trend = values[values.length - 1] > values[0] ? 'increasing' : 'decreasing'
    
    return { avg, min, max, trend, values }
  }

  // Format number with units
  const formatWithUnits = (value: number, unit?: string) => {
    if (unit === 'AED') {
      return `${value.toLocaleString()} ${unit}`
    }
    return `${value} ${unit || ''}`
  }

  return (
    <div className="space-y-6">
      {/* Template Selection */}
      {!selectedTemplate && (
        <Card className="border-2 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-blue-600" />
              <span>{language === 'en' ? 'Choose an Activity' : 'اختر نشاطًا'}</span>
            </CardTitle>
            <CardDescription>
              {language === 'en' 
                ? 'Select a real-world scenario to explore how variables affect mathematical expressions'
                : 'اختر سيناريو واقعي لاستكشاف كيف تؤثر المتغيرات على التعبيرات الرياضية'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {expressionTemplates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => loadTemplate(template)}
                  className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-lg">
                      {language === 'en' ? template.titleEn : template.titleAr}
                    </h4>
                    <Badge variant="outline" className="text-xs">
                      {template.variables.length} {language === 'en' ? 'vars' : 'متغيرات'}
                    </Badge>
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded font-mono text-sm mb-2">
                    {template.expression}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {language === 'en' ? template.uaeContextEn : template.uaeContextAr}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Interactive Lab */}
      {selectedTemplate && (
        <>
          {/* Header */}
          <Card className="border-2 border-purple-200">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="w-5 h-5 text-purple-600" />
                    <span>{language === 'en' ? selectedTemplate.titleEn : selectedTemplate.titleAr}</span>
                  </CardTitle>
                  <CardDescription className="mt-2">
                    {language === 'en' ? selectedTemplate.uaeContextEn : selectedTemplate.uaeContextAr}
                  </CardDescription>
                </div>
                <Button 
                  onClick={() => setSelectedTemplate(null)}
                  variant="outline"
                  size="sm"
                >
                  {language === 'en' ? 'Back to Activities' : 'العودة للأنشطة'}
                </Button>
              </div>
            </CardHeader>
          </Card>

          {/* Main Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Variables Panel */}
            <Card className="border-2 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Variable className="w-5 h-5 text-green-600" />
                  <span>{language === 'en' ? 'Variables' : 'المتغيرات'}</span>
                </CardTitle>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="realtime"
                      checked={isRealTimeMode}
                      onChange={(e) => setIsRealTimeMode(e.target.checked)}
                      className="rounded"
                    />
                    <label htmlFor="realtime" className="text-sm">
                      {language === 'en' ? 'Real-time' : 'الوقت الفعلي'}
                    </label>
                  </div>
                  <Button onClick={resetToDefaults} variant="outline" size="sm">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    {language === 'en' ? 'Reset' : 'إعادة تعيين'}
                  </Button>
                  {!isRealTimeMode && (
                    <Button onClick={calculateManually} size="sm">
                      <Play className="w-4 h-4 mr-2" />
                      {language === 'en' ? 'Calculate' : 'احسب'}
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {selectedTemplate.variables.map((variable) => (
                  <div key={variable.name} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          {variable.name}
                        </label>
                        <p className="text-xs text-gray-500">
                          {language === 'en' ? variable.descriptionEn : variable.descriptionAr}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-blue-600">
                          {formatWithUnits(variables[variable.name] || variable.value, variable.unit)}
                        </div>
                        <div className="text-xs text-gray-500">
                          {variable.min} - {variable.max} {variable.unit}
                        </div>
                      </div>
                    </div>
                    
                    <Slider
                      value={[variables[variable.name] || variable.value]}
                      onValueChange={([value]) => updateVariable(variable.name, value)}
                      min={variable.min}
                      max={variable.max}
                      step={variable.step}
                      className="w-full"
                    />
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        onClick={() => updateVariable(variable.name, Math.max(variable.min, (variables[variable.name] || variable.value) - variable.step))}
                        variant="outline"
                        size="sm"
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <Input
                        type="number"
                        value={variables[variable.name] || variable.value}
                        onChange={(e) => updateVariable(variable.name, parseFloat(e.target.value) || variable.value)}
                        min={variable.min}
                        max={variable.max}
                        step={variable.step}
                        className="text-center"
                      />
                      <Button
                        onClick={() => updateVariable(variable.name, Math.min(variable.max, (variables[variable.name] || variable.value) + variable.step))}
                        variant="outline"
                        size="sm"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Results Panel */}
            <Card className="border-2 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5 text-blue-600" />
                  <span>{language === 'en' ? 'Results' : 'النتائج'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Expression Display */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {language === 'en' ? 'Expression' : 'التعبير'}
                  </label>
                  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded font-mono text-sm">
                    {selectedTemplate.expression}
                  </div>
                </div>

                {/* Current Result */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {language === 'en' ? 'Current Result' : 'النتيجة الحالية'}
                  </label>
                  <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    {currentResult !== null ? (
                      <div className="text-2xl font-bold text-blue-600">
                        {currentResult.toLocaleString()}
                      </div>
                    ) : (
                      <div className="text-gray-500">
                        {language === 'en' ? 'Adjust variables to see result' : 'عدل المتغيرات لرؤية النتيجة'}
                      </div>
                    )}
                  </div>
                </div>

                {/* Trend Analysis */}
                {calculationHistory.length > 1 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        {language === 'en' ? 'Trend Analysis' : 'تحليل الاتجاه'}
                      </label>
                      <Button
                        onClick={() => setShowAnalysis(!showAnalysis)}
                        variant="outline"
                        size="sm"
                      >
                        <TrendingUp className="w-4 h-4 mr-2" />
                        {showAnalysis ? (language === 'en' ? 'Hide' : 'إخفاء') : (language === 'en' ? 'Show' : 'إظهار')}
                      </Button>
                    </div>
                    
                    {showAnalysis && getTrendAnalysis() && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded text-sm">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-gray-500">{language === 'en' ? 'Average' : 'المتوسط'}:</span>
                            <span className="ml-2 font-medium">{getTrendAnalysis()?.avg?.toFixed(2)}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">{language === 'en' ? 'Range' : 'المدى'}:</span>
                            <span className="ml-2 font-medium">
                              {getTrendAnalysis()?.min?.toFixed(2)} - {getTrendAnalysis()?.max?.toFixed(2)}
                            </span>
                          </div>
                        </div>
                        <div className="mt-2 flex items-center space-x-2">
                          {getTrendAnalysis()?.trend === 'increasing' ? (
                            <ArrowUp className="w-4 h-4 text-green-600" />
                          ) : (
                            <ArrowDown className="w-4 h-4 text-red-600" />
                          )}
                          <span className="text-gray-500">
                            {language === 'en' ? 'Trend:' : 'الاتجاه:'} {language === 'en' ? getTrendAnalysis()?.trend : 
                              getTrendAnalysis()?.trend === 'increasing' ? 'متزايد' : 'متناقص'
                            }
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Quick Actions */}
                <div className="flex space-x-2">
                  <Button
                    onClick={() => setCalculationHistory([])}
                    variant="outline"
                    size="sm"
                    disabled={calculationHistory.length === 0}
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    {language === 'en' ? 'Clear History' : 'مسح التاريخ'}
                  </Button>
                  <Badge variant="outline" className="text-xs">
                    {calculationHistory.length} {language === 'en' ? 'calculations' : 'حسابات'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}