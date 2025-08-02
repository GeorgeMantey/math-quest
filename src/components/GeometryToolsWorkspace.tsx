'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Square,
  Circle,
  Triangle,
  Ruler,
  Calculator,
  Move,
  RotateCcw,
  Maximize,
  Minimize,
  Target,
  TrendingUp,
  Cube,
  Sphere,
  Cylinder,
  Plus,
  Minus,
  RefreshCw,
  Eye,
  Pencil,
  Trash2
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface Shape2D {
  type: 'rectangle' | 'circle' | 'triangle' | 'square'
  dimensions: Record<string, number>
  position: { x: number; y: number }
  color: string
}

interface Shape3D {
  type: 'cube' | 'sphere' | 'cylinder' | 'rectangularPrism'
  dimensions: Record<string, number>
  color: string
}

interface GeometryCalculation {
  type: 'area' | 'perimeter' | 'volume' | 'surfaceArea'
  shape: string
  result: number
  formula: string
  steps: string[]
  uaeExample: string
}

export default function GeometryToolsWorkspace() {
  const { language } = useLanguage()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [selectedTool, setSelectedTool] = useState<'rectangle' | 'circle' | 'triangle' | 'measure'>('rectangle')
  const [shapes, setShapes] = useState<Shape2D[]>([])
  const [selectedShape, setSelectedShape] = useState<number | null>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [startPoint, setStartPoint] = useState({ x: 0, y: 0 })
  const [currentDimensions, setCurrentDimensions] = useState({
    length: 10,
    width: 6,
    radius: 5,
    base: 8,
    height: 6,
    side1: 5,
    side2: 7,
    side3: 9
  })
  const [calculations, setCalculations] = useState<GeometryCalculation[]>([])
  const [activeTab, setActiveTab] = useState('2d')
  const [showGrid, setShowGrid] = useState(true)

  // UAE context examples
  const uaeExamples = {
    rectangle: {
      areaEn: 'Calculate the area of a football pitch (105m × 68m) = 7,140 m²',
      areaAr: 'احسب مساحة ملعب كرة القدم (105م × 68م) = 7,140 م²',
      perimeterEn: 'Fencing around a Dubai villa (12m × 8m) needs 40m of fencing',
      perimeterAr: 'سياج حول فيلا في دبي (12م × 8م) يحتاج 40م من السياج'
    },
    circle: {
      areaEn: 'Burj Khalifa observation deck radius: 45m, area = 6,362 m²',
      areaAr: 'نصف قطر منصة المشاهدة في برج خليفة: 45م، المساحة = 6,362 م²',
      circumferenceEn: 'Dubai Fountain circle radius: 50m, circumference = 314m',
      circumferenceAr: 'نصف قطر دبي فاونتن: 50م، المحيط = 314م'
    },
    triangle: {
      areaEn: 'Calculate area of triangular sail on traditional dhow boat',
      areaAr: 'احسب مساحة الشراع المثلثي على السفينة التقليدية',
      perimeterEn: 'Triangular garden plot in Sharjah with sides 6m, 8m, 10m',
      perimeterAr: 'قطعة أرض مثلثية في الشارقة بأضلاع 6م، 8م، 10م'
    },
    cube: {
      volumeEn: 'Storage container in Jebel Ali port: 6m × 6m × 6m = 216 m³',
      volumeAr: 'حاوية تخزين في ميناء جبل علي: 6م × 6م × 6م = 216 م³',
      surfaceAreaEn: 'Surface area of storage container: 216 m²',
      surfaceAreaAr: 'مساحة سطح حاوية التخزين: 216 م²'
    },
    sphere: {
      volumeEn: 'Water storage sphere in Abu Dhabi with radius 5m: 524 m³',
      volumeAr: 'كرة تخزين المياه في أبو ظبي بنصف قطر 5م: 524 م³',
      surfaceAreaEn: 'Surface area of water sphere: 314 m²',
      surfaceAreaAr: 'مساحة سطح كرة المياه: 314 م²'
    },
    cylinder: {
      volumeEn: 'Oil drum in Ruwais with radius 0.6m, height 1m: 1.13 m³',
      volumeAr: 'برميل نفط في الرويس بنصف قطر 0.6م، ارتفاع 1م: 1.13 م³',
      surfaceAreaEn: 'Surface area of oil drum: 6.03 m²',
      surfaceAreaAr: 'مساحة سطح برميل النفط: 6.03 م²'
    }
  }

  // Calculate area for 2D shapes
  const calculateArea = (shape: string, dimensions: Record<string, number>): GeometryCalculation => {
    let result = 0
    let formula = ''
    let steps: string[] = []
    let uaeExample = ''

    switch (shape) {
      case 'rectangle':
      case 'square':
        result = dimensions.length * dimensions.width
        formula = 'length × width'
        steps = [
          language === 'en' ? 'Formula: Area = length × width' : 'الصيغة: المساحة = الطول × العرض',
          language === 'en' ? `Area = ${dimensions.length} × ${dimensions.width}` : `المساحة = ${dimensions.length} × ${dimensions.width}`,
          language === 'en' ? `Area = ${result} square units` : `المساحة = ${result} وحدات مربعة`
        ]
        uaeExample = language === 'en' ? uaeExamples.rectangle.areaEn : uaeExamples.rectangle.areaAr
        break
      case 'circle':
        result = Math.PI * dimensions.radius * dimensions.radius
        formula = 'π × radius²'
        steps = [
          language === 'en' ? 'Formula: Area = π × radius²' : 'الصيغة: المساحة = π × نصف القطر²',
          language === 'en' ? `Area = π × ${dimensions.radius}²` : `المساحة = π × ${dimensions.radius}²`,
          language === 'en' ? `Area = ${result.toFixed(2)} square units` : `المساحة = ${result.toFixed(2)} وحدات مربعة`
        ]
        uaeExample = language === 'en' ? uaeExamples.circle.areaEn : uaeExamples.circle.areaAr
        break
      case 'triangle':
        // Using Heron's formula
        const s = (dimensions.side1 + dimensions.side2 + dimensions.side3) / 2
        result = Math.sqrt(s * (s - dimensions.side1) * (s - dimensions.side2) * (s - dimensions.side3))
        formula = '√[s(s-a)(s-b)(s-c)] where s = (a+b+c)/2'
        steps = [
          language === 'en' ? 'Formula: Area = √[s(s-a)(s-b)(s-c)]' : 'الصيغة: المساحة = √[s(s-a)(s-b)(s-c)]',
          language === 'en' ? `s = (${dimensions.side1} + ${dimensions.side2} + ${dimensions.side3})/2 = ${s}` : `s = (${dimensions.side1} + ${dimensions.side2} + ${dimensions.side3})/2 = ${s}`,
          language === 'en' ? `Area = √[${s}(${s-dimensions.side1})(${s-dimensions.side2})(${s-dimensions.side3})]` : `المساحة = √[${s}(${s-dimensions.side1})(${s-dimensions.side2})(${s-dimensions.side3})]`,
          language === 'en' ? `Area = ${result.toFixed(2)} square units` : `المساحة = ${result.toFixed(2)} وحدات مربعة`
        ]
        uaeExample = language === 'en' ? uaeExamples.triangle.areaEn : uaeExamples.triangle.areaAr
        break
    }

    return {
      type: 'area',
      shape,
      result,
      formula,
      steps,
      uaeExample
    }
  }

  // Calculate perimeter for 2D shapes
  const calculatePerimeter = (shape: string, dimensions: Record<string, number>): GeometryCalculation => {
    let result = 0
    let formula = ''
    let steps: string[] = []
    let uaeExample = ''

    switch (shape) {
      case 'rectangle':
      case 'square':
        result = 2 * (dimensions.length + dimensions.width)
        formula = '2 × (length + width)'
        steps = [
          language === 'en' ? 'Formula: Perimeter = 2 × (length + width)' : 'الصيغة: المحيط = 2 × (الطول + العرض)',
          language === 'en' ? `Perimeter = 2 × (${dimensions.length} + ${dimensions.width})` : `المحيط = 2 × (${dimensions.length} + ${dimensions.width})`,
          language === 'en' ? `Perimeter = ${result} units` : `المحيط = ${result} وحدات`
        ]
        uaeExample = language === 'en' ? uaeExamples.rectangle.perimeterEn : uaeExamples.rectangle.perimeterAr
        break
      case 'circle':
        result = 2 * Math.PI * dimensions.radius
        formula = '2 × π × radius'
        steps = [
          language === 'en' ? 'Formula: Circumference = 2 × π × radius' : 'الصيغة: المحيط = 2 × π × نصف القطر',
          language === 'en' ? `Circumference = 2 × π × ${dimensions.radius}` : `المحيط = 2 × π × ${dimensions.radius}`,
          language === 'en' ? `Circumference = ${result.toFixed(2)} units` : `المحيط = ${result.toFixed(2)} وحدات`
        ]
        uaeExample = language === 'en' ? uaeExamples.circle.circumferenceEn : uaeExamples.circle.circumferenceAr
        break
      case 'triangle':
        result = dimensions.side1 + dimensions.side2 + dimensions.side3
        formula = 'side1 + side2 + side3'
        steps = [
          language === 'en' ? 'Formula: Perimeter = side1 + side2 + side3' : 'الصيغة: المحيط = الضلع1 + الضلع2 + الضلع3',
          language === 'en' ? `Perimeter = ${dimensions.side1} + ${dimensions.side2} + ${dimensions.side3}` : `المحيط = ${dimensions.side1} + ${dimensions.side2} + ${dimensions.side3}`,
          language === 'en' ? `Perimeter = ${result} units` : `المحيط = ${result} وحدات`
        ]
        uaeExample = language === 'en' ? uaeExamples.triangle.perimeterEn : uaeExamples.triangle.perimeterAr
        break
    }

    return {
      type: 'perimeter',
      shape,
      result,
      formula,
      steps,
      uaeExample
    }
  }

  // Calculate volume for 3D shapes
  const calculateVolume = (shape: string, dimensions: Record<string, number>): GeometryCalculation => {
    let result = 0
    let formula = ''
    let steps: string[] = []
    let uaeExample = ''

    switch (shape) {
      case 'cube':
        result = dimensions.side * dimensions.side * dimensions.side
        formula = 'side³'
        steps = [
          language === 'en' ? 'Formula: Volume = side³' : 'الصيغة: الحجم = الضلع³',
          language === 'en' ? `Volume = ${dimensions.side}³` : `الحجم = ${dimensions.side}³`,
          language === 'en' ? `Volume = ${result} cubic units` : `الحجم = ${result} وحدات مكعبة`
        ]
        uaeExample = language === 'en' ? uaeExamples.cube.volumeEn : uaeExamples.cube.volumeAr
        break
      case 'sphere':
        result = (4/3) * Math.PI * Math.pow(dimensions.radius, 3)
        formula = '(4/3) × π × radius³'
        steps = [
          language === 'en' ? 'Formula: Volume = (4/3) × π × radius³' : 'الصيغة: الحجم = (4/3) × π × نصف القطر³',
          language === 'en' ? `Volume = (4/3) × π × ${dimensions.radius}³` : `الحجم = (4/3) × π × ${dimensions.radius}³`,
          language === 'en' ? `Volume = ${result.toFixed(2)} cubic units` : `الحجم = ${result.toFixed(2)} وحدات مكعبة`
        ]
        uaeExample = language === 'en' ? uaeExamples.sphere.volumeEn : uaeExamples.sphere.volumeAr
        break
      case 'cylinder':
        result = Math.PI * dimensions.radius * dimensions.radius * dimensions.height
        formula = 'π × radius² × height'
        steps = [
          language === 'en' ? 'Formula: Volume = π × radius² × height' : 'الصيغة: الحجم = π × نصف القطر² × الارتفاع',
          language === 'en' ? `Volume = π × ${dimensions.radius}² × ${dimensions.height}` : `الحجم = π × ${dimensions.radius}² × ${dimensions.height}`,
          language === 'en' ? `Volume = ${result.toFixed(2)} cubic units` : `الحجم = ${result.toFixed(2)} وحدات مكعبة`
        ]
        uaeExample = language === 'en' ? uaeExamples.cylinder.volumeEn : uaeExamples.cylinder.volumeAr
        break
    }

    return {
      type: 'volume',
      shape,
      result,
      formula,
      steps,
      uaeExample
    }
  }

  // Calculate surface area for 3D shapes
  const calculateSurfaceArea = (shape: string, dimensions: Record<string, number>): GeometryCalculation => {
    let result = 0
    let formula = ''
    let steps: string[] = []
    let uaeExample = ''

    switch (shape) {
      case 'cube':
        result = 6 * dimensions.side * dimensions.side
        formula = '6 × side²'
        steps = [
          language === 'en' ? 'Formula: Surface Area = 6 × side²' : 'الصيغة: مساحة السطح = 6 × الضلع²',
          language === 'en' ? `Surface Area = 6 × ${dimensions.side}²` : `مساحة السطح = 6 × ${dimensions.side}²`,
          language === 'en' ? `Surface Area = ${result} square units` : `مساحة السطح = ${result} وحدات مربعة`
        ]
        uaeExample = language === 'en' ? uaeExamples.cube.surfaceAreaEn : uaeExamples.cube.surfaceAreaAr
        break
      case 'sphere':
        result = 4 * Math.PI * dimensions.radius * dimensions.radius
        formula = '4 × π × radius²'
        steps = [
          language === 'en' ? 'Formula: Surface Area = 4 × π × radius²' : 'الصيغة: مساحة السطح = 4 × π × نصف القطر²',
          language === 'en' ? `Surface Area = 4 × π × ${dimensions.radius}²` : `مساحة السطح = 4 × π × ${dimensions.radius}²`,
          language === 'en' ? `Surface Area = ${result.toFixed(2)} square units` : `مساحة السطح = ${result.toFixed(2)} وحدات مربعة`
        ]
        uaeExample = language === 'en' ? uaeExamples.sphere.surfaceAreaEn : uaeExamples.sphere.surfaceAreaAr
        break
      case 'cylinder':
        result = 2 * Math.PI * dimensions.radius * (dimensions.radius + dimensions.height)
        formula = '2 × π × radius × (radius + height)'
        steps = [
          language === 'en' ? 'Formula: Surface Area = 2 × π × radius × (radius + height)' : 'الصيغة: مساحة السطح = 2 × π × نصف القطر × (نصف القطر + الارتفاع)',
          language === 'en' ? `Surface Area = 2 × π × ${dimensions.radius} × (${dimensions.radius} + ${dimensions.height})` : `مساحة السطح = 2 × π × ${dimensions.radius} × (${dimensions.radius} + ${dimensions.height})`,
          language === 'en' ? `Surface Area = ${result.toFixed(2)} square units` : `مساحة السطح = ${result.toFixed(2)} وحدات مربعة`
        ]
        uaeExample = language === 'en' ? uaeExamples.cylinder.surfaceAreaEn : uaeExamples.cylinder.surfaceAreaAr
        break
    }

    return {
      type: 'surfaceArea',
      shape,
      result,
      formula,
      steps,
      uaeExample
    }
  }

  // Draw shapes on canvas
  const drawShapes = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw grid if enabled
    if (showGrid) {
      ctx.strokeStyle = '#e5e7eb'
      ctx.lineWidth = 1
      for (let x = 0; x <= canvas.width; x += 20) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = 0; y <= canvas.height; y += 20) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }
    }

    // Draw shapes
    shapes.forEach((shape, index) => {
      ctx.fillStyle = shape.color
      ctx.strokeStyle = index === selectedShape ? '#3b82f6' : '#374151'
      ctx.lineWidth = index === selectedShape ? 3 : 2

      switch (shape.type) {
        case 'rectangle':
        case 'square':
          ctx.fillRect(shape.position.x, shape.position.y, shape.dimensions.width * 20, shape.dimensions.length * 20)
          ctx.strokeRect(shape.position.x, shape.position.y, shape.dimensions.width * 20, shape.dimensions.length * 20)
          break
        case 'circle':
          ctx.beginPath()
          ctx.arc(shape.position.x, shape.position.y, shape.dimensions.radius * 20, 0, 2 * Math.PI)
          ctx.fill()
          ctx.stroke()
          break
        case 'triangle':
          ctx.beginPath()
          ctx.moveTo(shape.position.x, shape.position.y)
          ctx.lineTo(shape.position.x + shape.dimensions.base * 20, shape.position.y)
          ctx.lineTo(shape.position.x + (shape.dimensions.base * 20) / 2, shape.position.y - shape.dimensions.height * 20)
          ctx.closePath()
          ctx.fill()
          ctx.stroke()
          break
      }
    })
  }

  // Handle canvas mouse events
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (selectedTool === 'measure') return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setIsDrawing(true)
    setStartPoint({ x, y })

    // Create new shape
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
    const newShape: Shape2D = {
      type: selectedTool,
      dimensions: { ...currentDimensions },
      position: { x, y },
      color: colors[shapes.length % colors.length]
    }

    setShapes([...shapes, newShape])
    setSelectedShape(shapes.length)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || selectedShape === null) return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const updatedShapes = [...shapes]
    const shape = updatedShapes[selectedShape]

    // Update dimensions based on mouse movement
    if (shape.type === 'rectangle' || shape.type === 'square') {
      shape.dimensions.width = Math.abs(x - startPoint.x) / 20
      shape.dimensions.length = Math.abs(y - startPoint.y) / 20
    } else if (shape.type === 'circle') {
      const radius = Math.sqrt(Math.pow(x - startPoint.x, 2) + Math.pow(y - startPoint.y, 2)) / 20
      shape.dimensions.radius = radius
    }

    setShapes(updatedShapes)
    setCurrentDimensions(shape.dimensions)
  }

  const handleMouseUp = () => {
    setIsDrawing(false)
  }

  // Calculate and add calculation
  const addCalculation = (type: 'area' | 'perimeter' | 'volume' | 'surfaceArea') => {
    let calculation: GeometryCalculation

    if (activeTab === '2d') {
      if (type === 'area') {
        calculation = calculateArea(selectedTool, currentDimensions)
      } else {
        calculation = calculatePerimeter(selectedTool, currentDimensions)
      }
    } else {
      if (type === 'volume') {
        calculation = calculateVolume(selectedTool, currentDimensions)
      } else {
        calculation = calculateSurfaceArea(selectedTool, currentDimensions)
      }
    }

    setCalculations([calculation, ...calculations].slice(0, 10)) // Keep last 10 calculations
  }

  // Clear canvas
  const clearCanvas = () => {
    setShapes([])
    setSelectedShape(null)
    setCalculations([])
  }

  // Update canvas when shapes change
  useEffect(() => {
    drawShapes()
  }, [shapes, selectedShape, showGrid])

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-2 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-blue-600" />
            <span>{language === 'en' ? 'Geometry Tools Workspace' : 'مساحة أدوات الهندسة'}</span>
          </CardTitle>
          <CardDescription>
            {language === 'en' 
              ? 'Interactive geometry tools for calculating area, perimeter, volume, and surface area with UAE context'
              : 'أدوات هندسية تفاعلية لحساب المساحة والمحيط والحجم ومساحة السطح مع السياق الإماراتي'
            }
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="2d" className="flex items-center space-x-2">
            <Square className="w-4 h-4" />
            <span>{language === 'en' ? '2D Shapes' : 'أشكال ثنائية الأبعاد'}</span>
          </TabsTrigger>
          <TabsTrigger value="3d" className="flex items-center space-x-2">
            <Cube className="w-4 h-4" />
            <span>{language === 'en' ? '3D Shapes' : 'أشكال ثلاثية الأبعاد'}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="2d" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Drawing Canvas */}
            <Card className="border-2 border-green-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Pencil className="w-5 h-5 text-green-600" />
                    <span>{language === 'en' ? 'Drawing Canvas' : 'لوحة الرسم'}</span>
                  </CardTitle>
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => setShowGrid(!showGrid)}
                      variant="outline"
                      size="sm"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button onClick={clearCanvas} variant="outline" size="sm">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {/* Tool Selection */}
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => setSelectedTool('rectangle')}
                      variant={selectedTool === 'rectangle' ? 'default' : 'outline'}
                      size="sm"
                    >
                      <Square className="w-4 h-4 mr-2" />
                      {language === 'en' ? 'Rectangle' : 'مستطيل'}
                    </Button>
                    <Button
                      onClick={() => setSelectedTool('circle')}
                      variant={selectedTool === 'circle' ? 'default' : 'outline'}
                      size="sm"
                    >
                      <Circle className="w-4 h-4 mr-2" />
                      {language === 'en' ? 'Circle' : 'دائرة'}
                    </Button>
                    <Button
                      onClick={() => setSelectedTool('triangle')}
                      variant={selectedTool === 'triangle' ? 'default' : 'outline'}
                      size="sm"
                    >
                      <Triangle className="w-4 h-4 mr-2" />
                      {language === 'en' ? 'Triangle' : 'مثلث'}
                    </Button>
                  </div>

                  {/* Canvas */}
                  <div className="border-2 border-gray-300 rounded-lg overflow-hidden">
                    <canvas
                      ref={canvasRef}
                      width={400}
                      height={300}
                      className="bg-white cursor-crosshair"
                      onMouseDown={handleMouseDown}
                      onMouseMove={handleMouseMove}
                      onMouseUp={handleMouseUp}
                      onMouseLeave={handleMouseUp}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Controls and Calculations */}
            <Card className="border-2 border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5 text-purple-600" />
                  <span>{language === 'en' ? 'Controls & Calculations' : 'عناصر التحكم والحسابات'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Dimension Controls */}
                <div className="space-y-4">
                  <h4 className="font-medium">{language === 'en' ? 'Dimensions' : 'الأبعاد'}</h4>
                  
                  {selectedTool === 'rectangle' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          {language === 'en' ? 'Length' : 'الطول'}
                        </label>
                        <div className="flex items-center space-x-2">
                          <Slider
                            value={[currentDimensions.length]}
                            onValueChange={([value]) => setCurrentDimensions(prev => ({ ...prev, length: value }))}
                            min={1}
                            max={20}
                            step={0.5}
                            className="flex-1"
                          />
                          <Input
                            type="number"
                            value={currentDimensions.length}
                            onChange={(e) => setCurrentDimensions(prev => ({ ...prev, length: parseFloat(e.target.value) || 0 }))}
                            className="w-20 text-center"
                            min={1}
                            max={20}
                            step={0.5}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          {language === 'en' ? 'Width' : 'العرض'}
                        </label>
                        <div className="flex items-center space-x-2">
                          <Slider
                            value={[currentDimensions.width]}
                            onValueChange={([value]) => setCurrentDimensions(prev => ({ ...prev, width: value }))}
                            min={1}
                            max={20}
                            step={0.5}
                            className="flex-1"
                          />
                          <Input
                            type="number"
                            value={currentDimensions.width}
                            onChange={(e) => setCurrentDimensions(prev => ({ ...prev, width: parseFloat(e.target.value) || 0 }))}
                            className="w-20 text-center"
                            min={1}
                            max={20}
                            step={0.5}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedTool === 'circle' && (
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        {language === 'en' ? 'Radius' : 'نصف القطر'}
                      </label>
                      <div className="flex items-center space-x-2">
                        <Slider
                          value={[currentDimensions.radius]}
                          onValueChange={([value]) => setCurrentDimensions(prev => ({ ...prev, radius: value }))}
                          min={1}
                          max={15}
                          step={0.5}
                          className="flex-1"
                        />
                        <Input
                          type="number"
                          value={currentDimensions.radius}
                          onChange={(e) => setCurrentDimensions(prev => ({ ...prev, radius: parseFloat(e.target.value) || 0 }))}
                          className="w-20 text-center"
                          min={1}
                          max={15}
                          step={0.5}
                        />
                      </div>
                    </div>
                  )}

                  {selectedTool === 'triangle' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          {language === 'en' ? 'Base' : 'القاعدة'}
                        </label>
                        <div className="flex items-center space-x-2">
                          <Slider
                            value={[currentDimensions.base]}
                            onValueChange={([value]) => setCurrentDimensions(prev => ({ ...prev, base: value }))}
                            min={1}
                            max={20}
                            step={0.5}
                            className="flex-1"
                          />
                          <Input
                            type="number"
                            value={currentDimensions.base}
                            onChange={(e) => setCurrentDimensions(prev => ({ ...prev, base: parseFloat(e.target.value) || 0 }))}
                            className="w-20 text-center"
                            min={1}
                            max={20}
                            step={0.5}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          {language === 'en' ? 'Height' : 'الارتفاع'}
                        </label>
                        <div className="flex items-center space-x-2">
                          <Slider
                            value={[currentDimensions.height]}
                            onValueChange={([value]) => setCurrentDimensions(prev => ({ ...prev, height: value }))}
                            min={1}
                            max={15}
                            step={0.5}
                            className="flex-1"
                          />
                          <Input
                            type="number"
                            value={currentDimensions.height}
                            onChange={(e) => setCurrentDimensions(prev => ({ ...prev, height: parseFloat(e.target.value) || 0 }))}
                            className="w-20 text-center"
                            min={1}
                            max={15}
                            step={0.5}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Calculation Buttons */}
                <div className="space-y-3">
                  <h4 className="font-medium">{language === 'en' ? 'Calculations' : 'الحسابات'}</h4>
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => addCalculation('area')}
                      className="flex-1"
                      size="sm"
                    >
                      <Maximize className="w-4 h-4 mr-2" />
                      {language === 'en' ? 'Area' : 'المساحة'}
                    </Button>
                    <Button
                      onClick={() => addCalculation('perimeter')}
                      className="flex-1"
                      size="sm"
                    >
                      <Minimize className="w-4 h-4 mr-2" />
                      {language === 'en' ? 'Perimeter' : 'المحيط'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="3d" className="space-y-6">
          <Card className="border-2 border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Cube className="w-5 h-5 text-orange-600" />
                <span>{language === 'en' ? '3D Shape Calculator' : 'حاسبة الأشكال ثلاثية الأبعاد'}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  onClick={() => setSelectedTool('cube')}
                  variant={selectedTool === 'cube' ? 'default' : 'outline'}
                  className="h-20 flex flex-col"
                >
                  <Cube className="w-6 h-6 mb-2" />
                  {language === 'en' ? 'Cube' : 'مكعب'}
                </Button>
                <Button
                  onClick={() => setSelectedTool('sphere')}
                  variant={selectedTool === 'sphere' ? 'default' : 'outline'}
                  className="h-20 flex flex-col"
                >
                  <Sphere className="w-6 h-6 mb-2" />
                  {language === 'en' ? 'Sphere' : 'كرة'}
                </Button>
                <Button
                  onClick={() => setSelectedTool('cylinder')}
                  variant={selectedTool === 'cylinder' ? 'default' : 'outline'}
                  className="h-20 flex flex-col"
                >
                  <Cylinder className="w-6 h-6 mb-2" />
                  {language === 'en' ? 'Cylinder' : 'أسطوانة'}
                </Button>
              </div>

              {/* 3D Shape Controls */}
              <div className="mt-6 space-y-4">
                {selectedTool === 'cube' && (
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      {language === 'en' ? 'Side Length' : 'طول الضلع'}
                    </label>
                    <div className="flex items-center space-x-2">
                      <Slider
                        value={[currentDimensions.side || 5]}
                        onValueChange={([value]) => setCurrentDimensions(prev => ({ ...prev, side: value }))}
                        min={1}
                        max={20}
                        step={0.5}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        value={currentDimensions.side || 5}
                        onChange={(e) => setCurrentDimensions(prev => ({ ...prev, side: parseFloat(e.target.value) || 0 }))}
                        className="w-20 text-center"
                      />
                    </div>
                  </div>
                )}

                {selectedTool === 'sphere' && (
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      {language === 'en' ? 'Radius' : 'نصف القطر'}
                    </label>
                    <div className="flex items-center space-x-2">
                      <Slider
                        value={[currentDimensions.radius || 5]}
                        onValueChange={([value]) => setCurrentDimensions(prev => ({ ...prev, radius: value }))}
                        min={1}
                        max={15}
                        step={0.5}
                        className="flex-1"
                      />
                      <Input
                        type="number"
                        value={currentDimensions.radius || 5}
                        onChange={(e) => setCurrentDimensions(prev => ({ ...prev, radius: parseFloat(e.target.value) || 0 }))}
                        className="w-20 text-center"
                      />
                    </div>
                  </div>
                )}

                {selectedTool === 'cylinder' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        {language === 'en' ? 'Radius' : 'نصف القطر'}
                      </label>
                      <div className="flex items-center space-x-2">
                        <Slider
                          value={[currentDimensions.radius || 3]}
                          onValueChange={([value]) => setCurrentDimensions(prev => ({ ...prev, radius: value }))}
                          min={1}
                          max={10}
                          step={0.5}
                          className="flex-1"
                        />
                        <Input
                          type="number"
                          value={currentDimensions.radius || 3}
                          onChange={(e) => setCurrentDimensions(prev => ({ ...prev, radius: parseFloat(e.target.value) || 0 }))}
                          className="w-20 text-center"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        {language === 'en' ? 'Height' : 'الارتفاع'}
                      </label>
                      <div className="flex items-center space-x-2">
                        <Slider
                          value={[currentDimensions.height || 8]}
                          onValueChange={([value]) => setCurrentDimensions(prev => ({ ...prev, height: value }))}
                          min={1}
                          max={20}
                          step={0.5}
                          className="flex-1"
                        />
                        <Input
                          type="number"
                          value={currentDimensions.height || 8}
                          onChange={(e) => setCurrentDimensions(prev => ({ ...prev, height: parseFloat(e.target.value) || 0 }))}
                          className="w-20 text-center"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 3D Calculation Buttons */}
                <div className="flex space-x-2 pt-4">
                  <Button
                    onClick={() => addCalculation('volume')}
                    className="flex-1"
                  >
                    <Cube className="w-4 h-4 mr-2" />
                    {language === 'en' ? 'Volume' : 'الحجم'}
                  </Button>
                  <Button
                    onClick={() => addCalculation('surfaceArea')}
                    className="flex-1"
                  >
                    <Maximize className="w-4 h-4 mr-2" />
                    {language === 'en' ? 'Surface Area' : 'مساحة السطح'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Results */}
      {calculations.length > 0 && (
        <Card className="border-2 border-indigo-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              <span>{language === 'en' ? 'Calculation Results' : 'نتائج الحسابات'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {calculations.map((calc, index) => (
                <div key={index} className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">
                      {calc.shape} - {language === 'en' ? calc.type : 
                        calc.type === 'area' ? 'مساحة' :
                        calc.type === 'perimeter' ? 'محيط' :
                        calc.type === 'volume' ? 'حجم' : 'مساحة سطح'
                      }
                    </Badge>
                    <div className="text-lg font-bold text-blue-600">
                      {calc.result.toFixed(2)}
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-2">
                    <strong>{language === 'en' ? 'Formula: ' : 'الصيغة: '}</strong>
                    {calc.formula}
                  </div>

                  <div className="space-y-1 mb-2">
                    {calc.steps.map((step, stepIndex) => (
                      <div key={stepIndex} className="text-xs text-gray-500 font-mono">
                        {step}
                      </div>
                    ))}
                  </div>

                  <div className="text-xs text-green-600 bg-green-50 dark:bg-green-950 p-2 rounded">
                    <strong>{language === 'en' ? 'UAE Example: ' : 'مثال إماراتي: '}</strong>
                    {calc.uaeExample}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}