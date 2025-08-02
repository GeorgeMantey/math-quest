'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Square, Triangle, Calculator, RotateCcw } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const GeometryToolsSimple = () => {
  const { language } = useLanguage()
  const [selectedShape, setSelectedShape] = useState<'rectangle' | 'triangle' | 'circle'>('rectangle')
  const [dimensions, setDimensions] = useState({
    length: '',
    width: '',
    base: '',
    height: '',
    radius: ''
  })

  const handleDimensionChange = (dimension: string, value: string) => {
    setDimensions(prev => ({ ...prev, [dimension]: value }))
  }

  const calculateMeasurements = () => {
    switch (selectedShape) {
      case 'rectangle':
        const length = parseFloat(dimensions.length) || 0
        const width = parseFloat(dimensions.width) || 0
        return {
          area: length * width,
          perimeter: 2 * (length + width)
        }
      case 'triangle':
        const base = parseFloat(dimensions.base) || 0
        const height = parseFloat(dimensions.height) || 0
        return {
          area: 0.5 * base * height,
          perimeter: 'N/A'
        }
      case 'circle':
        const radius = parseFloat(dimensions.radius) || 0
        return {
          area: Math.PI * radius * radius,
          perimeter: 2 * Math.PI * radius
        }
      default:
        return { area: 0, perimeter: 0 }
    }
  }

  const measurements = calculateMeasurements()

  const clearDimensions = () => {
    setDimensions({
      length: '',
      width: '',
      base: '',
      height: '',
      radius: ''
    })
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-6 w-6" />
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
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="shapes">
                {language === 'en' ? 'Shapes' : 'الأشكال'}
              </TabsTrigger>
              <TabsTrigger value="calculator">
                {language === 'en' ? 'Calculator' : 'الحاسبة'}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="shapes" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'en' ? 'Select Shape' : 'اختر الشكل'}
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      variant={selectedShape === 'rectangle' ? "default" : "outline"}
                      className="h-20 flex flex-col gap-2"
                      onClick={() => setSelectedShape('rectangle')}
                    >
                      <Square className="h-6 w-6" />
                      <span className="text-xs">
                        {language === 'en' ? 'Rectangle' : 'مستطيل'}
                      </span>
                    </Button>
                    <Button
                      variant={selectedShape === 'triangle' ? "default" : "outline"}
                      className="h-20 flex flex-col gap-2"
                      onClick={() => setSelectedShape('triangle')}
                    >
                      <Triangle className="h-6 w-6" />
                      <span className="text-xs">
                        {language === 'en' ? 'Triangle' : 'مثلث'}
                      </span>
                    </Button>
                    <Button
                      variant={selectedShape === 'circle' ? "default" : "outline"}
                      className="h-20 flex flex-col gap-2"
                      onClick={() => setSelectedShape('circle')}
                    >
                      <div className="w-6 h-6 rounded-full border-2 border-current mx-auto" />
                      <span className="text-xs">
                        {language === 'en' ? 'Circle' : 'دائرة'}
                      </span>
                    </Button>
                  </div>

                  <div className="p-4 bg-gray-50 border rounded-lg">
                    <div className="text-center text-gray-500 py-8">
                      <Square className="h-12 w-12 mx-auto mb-2" />
                      <p className="text-sm">
                        {language === 'en' ? 'Shape visualization would appear here' : 'سيظهر تصور الشكل هنا'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'en' ? 'Dimensions' : 'الأبعاد'}
                  </h3>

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
                            value={dimensions.length}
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
                            value={dimensions.width}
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
                            value={dimensions.base}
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
                            value={dimensions.height}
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
                          value={dimensions.radius}
                          onChange={(e) => handleDimensionChange('radius', e.target.value)}
                        />
                      </div>
                    )}
                  </div>

                  <Button onClick={clearDimensions} variant="outline" className="w-full">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    {language === 'en' ? 'Clear' : 'مسح'}
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="calculator" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'en' ? 'Input' : 'الإدخال'}
                  </h3>
                  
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
                            value={dimensions.length}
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
                            value={dimensions.width}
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
                            value={dimensions.base}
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
                            value={dimensions.height}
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
                          value={dimensions.radius}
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
                    <div className="p-4 bg-blue-50 border rounded-lg">
                      <div className="text-sm font-medium text-blue-700 mb-2">
                        {language === 'en' ? 'Area' : 'المساحة'}
                      </div>
                      <div className="text-xl font-mono">
                        {measurements.area.toFixed(2)}
                      </div>
                    </div>

                    <div className="p-4 bg-green-50 border rounded-lg">
                      <div className="text-sm font-medium text-green-700 mb-2">
                        {language === 'en' ? 'Perimeter' : 'المحيط'}
                      </div>
                      <div className="text-xl font-mono">
                        {typeof measurements.perimeter === 'number' ? measurements.perimeter.toFixed(2) : measurements.perimeter}
                      </div>
                    </div>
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

export default GeometryToolsSimple