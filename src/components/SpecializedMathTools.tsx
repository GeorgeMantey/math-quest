'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Calculator,
  FunctionSquare,
  Target,
  Square,
  BarChart3,
  Dice6,
  ChevronRight,
  BookOpen,
  Lightbulb
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface SpecializedMathToolsProps {
  lessonId: string
  topicId: string
}

export default function SpecializedMathTools({ lessonId, topicId }: SpecializedMathToolsProps) {
  const { language } = useLanguage()
  const [activeTool, setActiveTool] = useState<string | null>(null)

  // Simple calculator tool
  const SimpleCalculator = () => {
    const [display, setDisplay] = useState('0')
    const [previousValue, setPreviousValue] = useState<number | null>(null)
    const [operation, setOperation] = useState<string | null>(null)
    const [waitingForOperand, setWaitingForOperand] = useState(false)

    const inputNumber = (num: string) => {
      if (waitingForOperand) {
        setDisplay(num)
        setWaitingForOperand(false)
      } else {
        setDisplay(display === '0' ? num : display + num)
      }
    }

    const inputOperation = (nextOperation: string) => {
      const inputValue = parseFloat(display)

      if (previousValue === null) {
        setPreviousValue(inputValue)
      } else if (operation) {
        const currentValue = previousValue || 0
        const newValue = calculate(currentValue, inputValue, operation)

        setDisplay(String(newValue))
        setPreviousValue(newValue)
      }

      setWaitingForOperand(true)
      setOperation(nextOperation)
    }

    const calculate = (firstValue: number, secondValue: number, operation: string) => {
      switch (operation) {
        case '+':
          return firstValue + secondValue
        case '-':
          return firstValue - secondValue
        case '×':
          return firstValue * secondValue
        case '÷':
          return firstValue / secondValue
        default:
          return secondValue
      }
    }

    const handleEquals = () => {
      const inputValue = parseFloat(display)

      if (previousValue !== null && operation) {
        const newValue = calculate(previousValue, inputValue, operation)
        setDisplay(String(newValue))
        setPreviousValue(null)
        setOperation(null)
        setWaitingForOperand(false)
      }
    }

    const clear = () => {
      setDisplay('0')
      setPreviousValue(null)
      setOperation(null)
      setWaitingForOperand(false)
    }

    return (
      <div className="space-y-4">
        <div className="p-4 bg-gray-900 rounded-lg">
          <div className="text-right text-white text-3xl font-mono mb-4">
            {display}
          </div>
          <div className="grid grid-cols-4 gap-2">
            <Button onClick={clear} variant="outline" className="col-span-2">
              {language === 'en' ? 'Clear' : 'مسح'}
            </Button>
            <Button onClick={() => inputOperation('÷')} variant="outline">÷</Button>
            <Button onClick={() => inputOperation('×')} variant="outline">×</Button>
            
            <Button onClick={() => inputNumber('7')} variant="outline">7</Button>
            <Button onClick={() => inputNumber('8')} variant="outline">8</Button>
            <Button onClick={() => inputNumber('9')} variant="outline">9</Button>
            <Button onClick={() => inputOperation('-')} variant="outline">-</Button>
            
            <Button onClick={() => inputNumber('4')} variant="outline">4</Button>
            <Button onClick={() => inputNumber('5')} variant="outline">5</Button>
            <Button onClick={() => inputNumber('6')} variant="outline">6</Button>
            <Button onClick={() => inputOperation('+')} variant="outline">+</Button>
            
            <Button onClick={() => inputNumber('1')} variant="outline">1</Button>
            <Button onClick={() => inputNumber('2')} variant="outline">2</Button>
            <Button onClick={() => inputNumber('3')} variant="outline">3</Button>
            <Button onClick={handleEquals} className="row-span-2 bg-blue-600 hover:bg-blue-700 text-white">
              =
            </Button>
            
            <Button onClick={() => inputNumber('0')} variant="outline" className="col-span-2">0</Button>
            <Button onClick={() => inputNumber('.')} variant="outline">.</Button>
          </div>
        </div>
      </div>
    )
  }

  // Quick reference tool
  const QuickReference = () => {
    const references = [
      {
        titleEn: "Order of Operations",
        titleAr: "ترتيب العمليات",
        contentEn: "PEMDAS: Parentheses, Exponents, Multiplication/Division, Addition/Subtraction",
        contentAr: "PEMDAS: الأقواس، الأسس، الضرب/القسمة، الجمع/الطرح"
      },
      {
        titleEn: "Common Formulas",
        titleAr: "الصيغ الشائعة",
        contentEn: "Area of rectangle: l × w, Area of triangle: ½ × b × h, Area of circle: π × r²",
        contentAr: "مساحة المستطيل: ط × ع، مساحة المثلث: ½ × ق × ار، مساحة الدائرة: π × نق²"
      },
      {
        titleEn: "UAE Currency",
        titleAr: "العملة الإماراتية",
        contentEn: "1 AED = 100 Fils, VAT = 5%",
        contentAr: "1 درهم = 100 فلس، ضريبة القيمة المضافة = 5%"
      }
    ]

    return (
      <div className="space-y-3">
        {references.map((ref, index) => (
          <div key={index} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-1">
              {language === 'en' ? ref.titleEn : ref.titleAr}
            </h4>
            <p className="text-sm text-blue-700">
              {language === 'en' ? ref.contentEn : ref.contentAr}
            </p>
          </div>
        ))}
      </div>
    )
  }

  // Get available tools based on topic
  const getAvailableTools = () => {
    return [
      {
        id: 'calculator',
        titleEn: 'Calculator',
        titleAr: 'الحاسبة',
        descriptionEn: 'Basic calculator for arithmetic operations',
        descriptionAr: 'حاسبة أساسية للعمليات الحسابية',
        icon: Calculator,
        component: SimpleCalculator
      },
      {
        id: 'reference',
        titleEn: 'Quick Reference',
        titleAr: 'مرجع سريع',
        descriptionEn: 'Common formulas and mathematical references',
        descriptionAr: 'الصيغ الشائعة والمراجع الرياضية',
        icon: BookOpen,
        component: QuickReference
      }
    ]
  }

  const availableTools = getAvailableTools()
  const ActiveComponent = activeTool ? availableTools.find(t => t.id === activeTool)?.component : null

  if (activeTool && ActiveComponent) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Button 
            onClick={() => setActiveTool(null)}
            variant="outline"
            className="flex items-center gap-2"
          >
            <ChevronRight className="h-4 w-4 rotate-180" />
            {language === 'en' ? 'Back to Tools' : 'العودة إلى الأدوات'}
          </Button>
        </div>
        <ActiveComponent />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">
          {language === 'en' ? 'Available Mathematical Tools' : 'الأدوات الرياضية المتاحة'}
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          {language === 'en' 
            ? 'Select a tool to help you with your mathematical work'
            : 'اختر أداة لمساعدتك في عملك الرياضي'
          }
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {availableTools.map((tool) => (
          <Card 
            key={tool.id}
            className="cursor-pointer transition-colors hover:bg-gray-50"
            onClick={() => setActiveTool(tool.id)}
          >
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <tool.icon className="h-5 w-5 text-blue-600" />
                {language === 'en' ? tool.titleEn : tool.titleAr}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                {language === 'en' ? tool.descriptionEn : tool.descriptionAr}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}