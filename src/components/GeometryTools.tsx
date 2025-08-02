'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Square, 
  Triangle, 
  Ruler, 
  Calculator, 
  RotateCcw, 
  Maximize, 
  Move,
  AlertCircle,
  CheckCircle
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface Shape {
  type: 'rectangle' | 'triangle' | 'circle'
  dimensions: {
    length?: number
    width?: number
    base?: number
    height?: number
    radius?: number
    side1?: number
    side2?: number
    side3?: number
  }
  position: { x: number; y: number }
  color: string
}

interface AngleMeasurement {
  degrees: number
  type: 'acute' | 'right' | 'obtuse' | 'straight'
}

const GeometryTools = () => {
  const { language } = useLanguage()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [selectedTool, setSelectedTool] = useState<'draw' | 'measure' | 'calculate'>('draw')
  const [selectedShape, setSelectedShape] = useState<'rectangle' | 'triangle' | 'circle'>('rectangle')
  const [shapes, setShapes] = useState<Shape[]>([])
  const [currentShape, setCurrentShape] = useState<Partial<Shape>>({})
  const [isDrawing, setIsDrawing] = useState(false)
  const [measurements, setMeasurements] = useState<{
    area: number
    perimeter: number
    angles?: AngleMeasurement[]
  }>({ area: 0, perimeter: 0 })
  const [dimensionInputs, setDimensionInputs] = useState({
    length: '',
    width: '',
    base: '',
    height: '',
    radius: '',
    side1: '',
    side2: '',
    side3: ''
  })

  const colors = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6']

  const getShapeInfo = (shapeType: string) => {
    switch (shapeType) {
      case 'rectangle':
        return {
          titleEn: 'Rectangle',
          titleAr: 'المستطيل',
          icon: Square,
          formulaEn: 'Area = length × width',
          formulaAr: 'المساحة = الطول × العرض',
          perimeterEn: 'Perimeter = 2 × (length + width)',
          perimeterAr: 'المحيط = 2 × (الطول + العرض)'
        }
      case 'triangle':
        return {
          titleEn: 'Triangle',
          titleAr: 'المثلث',
          icon: Triangle,
          formulaEn: 'Area = ½ × base × height',
          formulaAr: 'المساحة = ½ × القاعدة × الارتفاع',
          perimeterEn: 'Perimeter = side1 + side2 + side3',
          perimeterAr: 'المحيط = الضلع1 + الضلع2 + الضلع3'
        }
      case 'circle':
        return {
          titleEn: 'Circle',
          titleAr: 'الدائرة',
          icon: Maximize,
          formulaEn: 'Area = π × radius²',
          formulaAr: 'المساحة = π × نصف القطر²',
          perimeterEn: 'Circumference = 2 × π × radius',
          perimeterAr: 'المحيط = 2 × π × نصف القطر'
        }
      default:
        return {
          titleEn: 'Shape',
          titleAr: 'شكل',
          icon: Square,
          formulaEn: '',
          formulaAr: '',
          perimeterEn: '',
          perimeterAr: ''
        }
    }
  }

  const calculateMeasurements = () => {
    const inputs = dimensionInputs
    let area = 0
    let perimeter = 0
    let angles: AngleMeasurement[] = []

    switch (selectedShape) {
      case 'rectangle':
        const length = parseFloat(inputs.length) || 0
        const width = parseFloat(inputs.width) || 0
        area = length * width
        perimeter = 2 * (length + width)
        angles = [
          { degrees: 90, type: 'right' },
          { degrees: 90, type: 'right' },
          { degrees: 90, type: 'right' },
          { degrees: 90, type: 'right' }
        ]
        break
      case 'triangle':
        const base = parseFloat(inputs.base) || 0
        const height = parseFloat(inputs.height) || 0
        const side1 = parseFloat(inputs.side1) || 0
        const side2 = parseFloat(inputs.side2) || 0
        const side3 = parseFloat(inputs.side3) || 0
        area = 0.5 * base * height
        perimeter = side1 + side2 + side3
        
        // Calculate angles using Law of Cosines (simplified)
        if (side1 > 0 && side2 > 0 && side3 > 0) {
          const angle1 = Math.acos((side2 * side2 + side3 * side3 - side1 * side1) / (2 * side2 * side3)) * 180 / Math.PI
          const angle2 = Math.acos((side1 * side1 + side3 * side3 - side2 * side2) / (2 * side1 * side3)) * 180 / Math.PI
          const angle3 = 180 - angle1 - angle2
          
          angles = [
            { degrees: Math.round(angle1), type: getAngleType(angle1) },
            { degrees: Math.round(angle2), type: getAngleType(angle2) },
            { degrees: Math.round(angle3), type: getAngleType(angle3) }
          ]
        }
        break
      case 'circle':
        const radius = parseFloat(inputs.radius) || 0
        area = Math.PI * radius * radius
        perimeter = 2 * Math.PI * radius
        break
    }

    setMeasurements({ area, perimeter, angles })
  }

  const getAngleType = (degrees: number): 'acute' | 'right' | 'obtuse' | 'straight' => {
    if (degrees < 90) return 'acute'
    if (degrees === 90) return 'right'
    if (degrees < 180) return 'obtuse'
    return 'straight'
  }

  const getAngleTypeName = (type: string) => {
    switch (type) {
      case 'acute':
        return language === 'en' ? 'Acute' : 'حادة'
      case 'right':
        return language === 'en' ? 'Right' : 'قائمة'
      case 'obtuse':
        return language === 'en' ? 'Obtuse' : 'منفرجة'
      case 'straight':
        return language === 'en' ? 'Straight' : 'مستقيمة'
      default:
        return type
    }
  }

  const handleDimensionChange = (dimension: string, value: string) => {
    setDimensionInputs(prev => ({ ...prev, [dimension]: value }))
  }

  const clearCanvas = () => {
    setShapes([])
    setCurrentShape({})
    setMeasurements({ area: 0, perimeter: 0 })
    setDimensionInputs({
      length: '',
      width: '',
      base: '',
      height: '',
      radius: '',
      side1: '',
      side2: '',
      side3: ''
    })
  }

  const drawShape = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    shapes.forEach(shape => {
      ctx.fillStyle = shape.color
      ctx.strokeStyle = shape.color
      ctx.lineWidth = 2

      switch (shape.type) {
        case 'rectangle':
          if (shape.dimensions.length && shape.dimensions.width) {
            ctx.fillRect(shape.position.x, shape.position.y, shape.dimensions.length, shape.dimensions.width)
          }
          break
        case 'triangle':
          if (shape.dimensions.base && shape.dimensions.height) {
            ctx.beginPath()
            ctx.moveTo(shape.position.x, shape.position.y + shape.dimensions.height)
            ctx.lineTo(shape.position.x + shape.dimensions.base, shape.position.y + shape.dimensions.height)
            ctx.lineTo(shape.position.x + shape.dimensions.base / 2, shape.position.y)
            ctx.closePath()
            ctx.fill()
          }
          break
        case 'circle':
          if (shape.dimensions.radius) {
            ctx.beginPath()
            ctx.arc(shape.position.x, shape.position.y, shape.dimensions.radius, 0, 2 * Math.PI)
            ctx.fill()
          }
          break
      }
    })
  }

  useEffect(() => {
    drawShape()
  }, [shapes])

  useEffect(() => {
    calculateMeasurements()
  }, [dimensionInputs, selectedShape])

  const shapeInfo = getShapeInfo(selectedShape)
  const IconComponent = shapeInfo.icon

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ruler className="h-6 w-6" />
            {language === 'en' ? 'Geometry Tools' : 'أدوات الهندسة'}
          </CardTitle>
          <CardDescription>
            {language === 'en' 
              ? 'Interactive geometry tools for shapes, measurements, and calculations' 
              : 'أدوات هندسة تفاعلية للأشكال والقياسات والحسابات'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="shapes" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="shapes">
                {language === 'en' ? 'Shapes' : 'الأشكال'}
              </TabsTrigger>
              <TabsTrigger value="measurements">
                {language === 'en' ? 'Measurements' : 'القياسات'}
              </TabsTrigger>
              <TabsTrigger value="calculator">
                {language === 'en' ? 'Calculator' : 'الحاسبة'}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="shapes" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Shape Selection */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'en' ? 'Select Shape' : 'اختر الشكل'}
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {['rectangle', 'triangle', 'circle'].map((shape) => {
                      const info = getShapeInfo(shape)
                      const ShapeIcon = info.icon
                      return (
                        <Button
                          key={shape}
                          variant={selectedShape === shape ? "default" : "outline"}
                          className="h-20 flex flex-col gap-2"
                          onClick={() => setSelectedShape(shape as any)}
                        >
                          <ShapeIcon className="h-6 w-6" />
                          <span className="text-xs">
                            {language === 'en' ? info.titleEn : info.titleAr}
                          </span>
                        </Button>
                      )
                    })}
                  </div>

                  {/* Canvas */}
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <canvas
                      ref={canvasRef}
                      width={300}
                      height={200}
                      className="border border-gray-300 bg-white rounded"
                    />
                    <div className="mt-2 flex gap-2">
                      <Button size="sm" onClick={clearCanvas} variant="outline">
                        <RotateCcw className="h-4 w-4 mr-2" />
                        {language === 'en' ? 'Clear' : 'مسح'}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Shape Properties */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'en' ? 'Properties' : 'الخصائص'}
                  </h3>
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-gray-700">
                      {language === 'en' ? shapeInfo.formulaEn : shapeInfo.formulaAr}
                    </div>
                    <div className="text-sm font-medium text-gray-700">
                      {language === 'en' ? shapeInfo.perimeterEn : shapeInfo.perimeterAr}
                    </div>
                  </div>

                  {/* Dimension Inputs */}
                  <div className="space-y-3">
                    {selectedShape === 'rectangle' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            {language === 'en' ? 'Length' : 'الطول'}
                          </label>
                          <Input
                            type="number"
                            placeholder={language === 'en' ? 'Enter length' : 'أدخل الطول'}
                            value={dimensionInputs.length}
                            onChange={(e) => handleDimensionChange('length', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            {language === 'en' ? 'Width' : 'العرض'}
                          </label>
                          <Input
                            type="number"
                            placeholder={language === 'en' ? 'Enter width' : 'أدخل العرض'}
                            value={dimensionInputs.width}
                            onChange={(e) => handleDimensionChange('width', e.target.value)}
                          />
                        </div>
                      </>
                    )}

                    {selectedShape === 'triangle' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            {language === 'en' ? 'Base' : 'القاعدة'}
                          </label>
                          <Input
                            type="number"
                            placeholder={language === 'en' ? 'Enter base' : 'أدخل القاعدة'}
                            value={dimensionInputs.base}
                            onChange={(e) => handleDimensionChange('base', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            {language === 'en' ? 'Height' : 'الارتفاع'}
                          </label>
                          <Input
                            type="number"
                            placeholder={language === 'en' ? 'Enter height' : 'أدخل الارتفاع'}
                            value={dimensionInputs.height}
                            onChange={(e) => handleDimensionChange('height', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            {language === 'en' ? 'Side 1' : 'الضلع 1'}
                          </label>
                          <Input
                            type="number"
                            placeholder={language === 'en' ? 'Enter side 1' : 'أدخل الضلع 1'}
                            value={dimensionInputs.side1}
                            onChange={(e) => handleDimensionChange('side1', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            {language === 'en' ? 'Side 2' : 'الضلع 2'}
                          </label>
                          <Input
                            type="number"
                            placeholder={language === 'en' ? 'Enter side 2' : 'أدخل الضلع 2'}
                            value={dimensionInputs.side2}
                            onChange={(e) => handleDimensionChange('side2', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            {language === 'en' ? 'Side 3' : 'الضلع 3'}
                          </label>
                          <Input
                            type="number"
                            placeholder={language === 'en' ? 'Enter side 3' : 'أدخل الضلع 3'}
                            value={dimensionInputs.side3}
                            onChange={(e) => handleDimensionChange('side3', e.target.value)}
                          />
                        </div>
                      </>
                    )}

                    {selectedShape === 'circle' && (
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          {language === 'en' ? 'Radius' : 'نصف القطر'}
                        </label>
                        <Input
                          type="number"
                          placeholder={language === 'en' ? 'Enter radius' : 'أدخل نصف القطر'}
                          value={dimensionInputs.radius}
                          onChange={(e) => handleDimensionChange('radius', e.target.value)}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="measurements" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'en' ? 'Calculated Measurements' : 'القياسات المحسوبة'}
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Calculator className="h-5 w-5 text-blue-600" />
                        <span className="font-semibold text-blue-800">
                          {language === 'en' ? 'Area' : 'المساحة'}
                        </span>
                      </div>
                      <div className="text-2xl font-mono text-blue-700 mt-2">
                        {measurements.area.toFixed(2)}
                      </div>
                      <div className="text-sm text-blue-600 mt-1">
                        {language === 'en' ? 'square units' : 'وحدات مربعة'}
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Ruler className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-800">
                          {language === 'en' ? 'Perimeter' : 'المحيط'}
                        </span>
                      </div>
                      <div className="text-2xl font-mono text-green-700 mt-2">
                        {measurements.perimeter.toFixed(2)}
                      </div>
                      <div className="text-sm text-green-600 mt-1">
                        {language === 'en' ? 'units' : 'وحدات'}
                      </div>
                    </div>
                  </div>
                </div>

                {selectedShape === 'triangle' && measurements.angles && measurements.angles.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">
                      {language === 'en' ? 'Angles' : 'الزوايا'}
                    </h3>
                    <div className="space-y-2">
                      {measurements.angles.map((angle, index) => (
                        <div key={index} className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-purple-800">
                              {language === 'en' ? `Angle ${index + 1}` : `الزاوية ${index + 1}`}
                            </span>
                            <Badge variant="outline" className="text-purple-700 border-purple-300">
                              {getAngleTypeName(angle.type)}
                            </Badge>
                          </div>
                          <div className="text-lg font-mono text-purple-700">
                            {angle.degrees}°
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="calculator" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'en' ? 'Geometry Calculator' : 'حاسبة الهندسة'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {language === 'en' 
                      ? 'Enter dimensions to calculate area and perimeter automatically'
                      : 'أدخل الأبعاد لحساب المساحة والمحيط تلقائيًا'
                    }
                  </p>
                  
                  <div className="space-y-3">
                    {selectedShape === 'rectangle' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            {language === 'en' ? 'Length' : 'الطول'}
                          </label>
                          <Input
                            type="number"
                            placeholder={language === 'en' ? 'Enter length' : 'أدخل الطول'}
                            value={dimensionInputs.length}
                            onChange={(e) => handleDimensionChange('length', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            {language === 'en' ? 'Width' : 'العرض'}
                          </label>
                          <Input
                            type="number"
                            placeholder={language === 'en' ? 'Enter width' : 'أدخل العرض'}
                            value={dimensionInputs.width}
                            onChange={(e) => handleDimensionChange('width', e.target.value)}
                          />
                        </div>
                      </>
                    )}

                    {selectedShape === 'triangle' && (
                      <>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            {language === 'en' ? 'Base' : 'القاعدة'}
                          </label>
                          <Input
                            type="number"
                            placeholder={language === 'en' ? 'Enter base' : 'أدخل القاعدة'}
                            value={dimensionInputs.base}
                            onChange={(e) => handleDimensionChange('base', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">
                            {language === 'en' ? 'Height' : 'الارتفاع'}
                          </label>
                          <Input
                            type="number"
                            placeholder={language === 'en' ? 'Enter height' : 'أدخل الارتفاع'}
                            value={dimensionInputs.height}
                            onChange={(e) => handleDimensionChange('height', e.target.value)}
                          />
                        </div>
                      </>
                    )}

                    {selectedShape === 'circle' && (
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          {language === 'en' ? 'Radius' : 'نصف القطر'}
                        </label>
                        <Input
                          type="number"
                          placeholder={language === 'en' ? 'Enter radius' : 'أدخل نصف القطر'}
                          value={dimensionInputs.radius}
                          onChange={(e) => handleDimensionChange('radius', e.target.value)}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'en' ? 'Results' : 'النتائج'}
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="p-4 bg-gray-50 border rounded-lg">
                      <div className="text-sm font-medium text-gray-700 mb-2">
                        {language === 'en' ? 'Area' : 'المساحة'}
                      </div>
                      <div className="text-xl font-mono">
                        {measurements.area.toFixed(2)}
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 border rounded-lg">
                      <div className="text-sm font-medium text-gray-700 mb-2">
                        {language === 'en' ? 'Perimeter' : 'المحيط'}
                      </div>
                      <div className="text-xl font-mono">
                        {measurements.perimeter.toFixed(2)}
                      </div>
                    </div>

                    {selectedShape === 'triangle' && measurements.angles && (
                      <div className="p-4 bg-gray-50 border rounded-lg">
                        <div className="text-sm font-medium text-gray-700 mb-2">
                          {language === 'en' ? 'Angle Sum' : 'مجموع الزوايا'}
                        </div>
                        <div className="text-xl font-mono">
                          {measurements.angles.reduce((sum, angle) => sum + angle.degrees, 0)}°
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

export default GeometryTools