'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Type, PenTool, Calculator, Pi, Sigma, Plus, Minus, X, Divide } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface AnnotationToolsProps {
  onAnnotate: (type: 'text' | 'equation' | 'formula', content: string) => void
}

export default function AnnotationTools({ onAnnotate }: AnnotationToolsProps) {
  const { t } = useLanguage()
  const [annotationType, setAnnotationType] = useState<'text' | 'equation' | 'formula'>('text')
  const [textContent, setTextContent] = useState('')
  const [equationContent, setEquationContent] = useState('')
  const [selectedSymbol, setSelectedSymbol] = useState('')

  const mathSymbols = [
    { symbol: 'π', label: 'Pi', icon: <Pi className="w-4 h-4" /> },
    { symbol: '√', label: 'Square Root', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '∑', label: 'Sum', icon: <Sigma className="w-4 h-4" /> },
    { symbol: '∫', label: 'Integral', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '∠', label: 'Angle', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '°', label: 'Degree', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '≈', label: 'Approx', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '≠', label: 'Not Equal', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '≤', label: 'Less Equal', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '≥', label: 'Greater Equal', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '∞', label: 'Infinity', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '⊥', label: 'Perpendicular', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '∥', label: 'Parallel', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '△', label: 'Triangle', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '○', label: 'Circle', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '□', label: 'Square', icon: <Calculator className="w-4 h-4" /> }
  ]

  const operators = [
    { symbol: '+', label: 'Add', icon: <Plus className="w-4 h-4" /> },
    { symbol: '-', label: 'Subtract', icon: <Minus className="w-4 h-4" /> },
    { symbol: '×', label: 'Multiply', icon: <X className="w-4 h-4" /> },
    { symbol: '÷', label: 'Divide', icon: <Divide className="w-4 h-4" /> },
    { symbol: '=', label: 'Equal', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '²', label: 'Square', icon: <Calculator className="w-4 h-4" /> },
    { symbol: '³', label: 'Cube', icon: <Calculator className="w-4 h-4" /> }
  ]

  const geometryFormulas = [
    { 
      en: 'Area = πr²', 
      ar: 'المساحة = π نق²',
      description: { en: 'Circle Area', ar: 'مساحة الدائرة' }
    },
    { 
      en: 'Area = ½bh', 
      ar: 'المساحة = ١/٢ ق ع',
      description: { en: 'Triangle Area', ar: 'مساحة المثلث' }
    },
    { 
      en: 'Area = lw', 
      ar: 'المساحة = ط ع',
      description: { en: 'Rectangle Area', ar: 'مساحة المستطيل' }
    },
    { 
      en: 'C = 2πr', 
      ar: 'المحيط = 2π نق',
      description: { en: 'Circle Circumference', ar: 'محيط الدائرة' }
    },
    { 
      en: 'V = lwh', 
      ar: 'الحجم = ط ع ار',
      description: { en: 'Rectangular Volume', ar: 'حجم المتوازي المستطيلات' }
    },
    { 
      en: 'a² + b² = c²', 
      ar: 'أ² + ب² = ج²',
      description: { en: 'Pythagorean Theorem', ar: 'نظرية فيثاغورس' }
    }
  ]

  const handleSymbolClick = (symbol: string) => {
    setEquationContent(prev => prev + symbol)
    setSelectedSymbol(symbol)
  }

  const handleFormulaSelect = (formula: string) => {
    setEquationContent(formula)
  }

  const handleAddAnnotation = () => {
    if (annotationType === 'text' && textContent.trim()) {
      onAnnotate('text', textContent)
      setTextContent('')
    } else if (annotationType === 'equation' && equationContent.trim()) {
      onAnnotate('equation', equationContent)
      setEquationContent('')
    } else if (annotationType === 'formula' && equationContent.trim()) {
      onAnnotate('formula', equationContent)
      setEquationContent('')
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">
          {t('geometry.annotations')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Annotation Type Selection */}
        <div className="space-y-2">
          <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {t('geometry.text')}
          </div>
          <Select value={annotationType} onValueChange={(value: any) => setAnnotationType(value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="text">
                <div className="flex items-center space-x-2">
                  <Type className="w-4 h-4" />
                  <span>{t('geometry.text')}</span>
                </div>
              </SelectItem>
              <SelectItem value="equation">
                <div className="flex items-center space-x-2">
                  <PenTool className="w-4 h-4" />
                  <span>{t('geometry.equation')}</span>
                </div>
              </SelectItem>
              <SelectItem value="formula">
                <div className="flex items-center space-x-2">
                  <Calculator className="w-4 h-4" />
                  <span>{t('geometry.formula')}</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Text Annotation */}
        {annotationType === 'text' && (
          <div className="space-y-2">
            <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {t('geometry.textContent')}
            </div>
            <Textarea
              placeholder={t('geometry.textContent')}
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              className="min-h-[80px] text-sm"
            />
          </div>
        )}

        {/* Equation/Formula Input */}
        {(annotationType === 'equation' || annotationType === 'formula') && (
          <div className="space-y-3">
            <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {t('geometry.equation')}
            </div>
            <Input
              placeholder={t('geometry.equation')}
              value={equationContent}
              onChange={(e) => setEquationContent(e.target.value)}
              className="font-mono text-sm"
            />

            {/* Quick Symbols */}
            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {t('geometry.mathSymbols')}
              </div>
              <div className="grid grid-cols-6 gap-1">
                {mathSymbols.slice(0, 12).map((item) => (
                  <Button
                    key={item.symbol}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSymbolClick(item.symbol)}
                    className="h-8 p-0 text-xs"
                    title={item.label}
                  >
                    {item.symbol}
                  </Button>
                ))}
              </div>
            </div>

            {/* Operators */}
            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {t('geometry.operators')}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {operators.map((item) => (
                  <Button
                    key={item.symbol}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSymbolClick(item.symbol)}
                    className="h-8 p-0 text-xs"
                    title={item.label}
                  >
                    {item.symbol}
                  </Button>
                ))}
              </div>
            </div>

            {/* Geometry Formulas */}
            {annotationType === 'formula' && (
              <div className="space-y-2">
                <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {t('geometry.geometryFormulas')}
                </div>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {geometryFormulas.map((formula, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      onClick={() => handleFormulaSelect(t('geometry.text') === 'نص' ? formula.ar : formula.en)}
                      className="w-full justify-start h-auto p-2 text-left"
                    >
                      <div className="space-y-1">
                        <div className="font-mono text-xs">
                          {t('geometry.text') === 'نص' ? formula.ar : formula.en}
                        </div>
                        <div className="text-xs text-slate-500">
                          {t('geometry.text') === 'نص' ? formula.description.ar : formula.description.en}
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Add Button */}
        <Button 
          onClick={handleAddAnnotation}
          className="w-full"
          disabled={
            (annotationType === 'text' && !textContent.trim()) ||
            ((annotationType === 'equation' || annotationType === 'formula') && !equationContent.trim())
          }
        >
          {t('geometry.addAnnotation')}
        </Button>

        {/* Examples */}
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
            {t('geometry.examples')}
          </div>
          <div className="space-y-1 text-xs text-slate-500">
            <div>• {t('geometry.triangle')}</div>
            <div>• {t('geometry.text') === 'نص' ? 'المساحة = ١/٢ × القاعدة × الارتفاع' : 'Area = ½ × base × height'}</div>
            <div>• ∠ABC = 90°</div>
            <div>• {t('geometry.text') === 'نص' ? 'أ² + ب² = ج²' : 'a² + b² = c²'}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}