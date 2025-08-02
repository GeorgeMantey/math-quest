'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BarChart3, PieChart, TrendingUp, Calculator, Plus, Minus, RotateCcw } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface DataPoint {
  label: string
  value: number
  category?: string
}

const DataAnalysisToolsSimple = () => {
  const { language } = useLanguage()
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([
    { label: language === 'en' ? 'Jan' : 'يناير', value: 24 },
    { label: language === 'en' ? 'Feb' : 'فبراير', value: 26 },
    { label: language === 'en' ? 'Mar' : 'مارس', value: 30 },
  ])
  const [newDataPoint, setNewDataPoint] = useState({ label: '', value: '' })

  const addDataPoint = () => {
    if (!newDataPoint.label || !newDataPoint.value) return
    const value = parseFloat(newDataPoint.value)
    if (isNaN(value)) return

    const updatedData = [...dataPoints, { label: newDataPoint.label, value }]
    setDataPoints(updatedData)
    setNewDataPoint({ label: '', value: '' })
  }

  const removeDataPoint = (index: number) => {
    const updatedData = dataPoints.filter((_, i) => i !== index)
    setDataPoints(updatedData)
  }

  const clearData = () => {
    setDataPoints([])
    setNewDataPoint({ label: '', value: '' })
  }

  const calculateStatistics = () => {
    if (dataPoints.length === 0) {
      return {
        mean: 0,
        median: 0,
        range: 0,
        total: 0
      }
    }

    const values = dataPoints.map(d => d.value)
    const sum = values.reduce((a, b) => a + b, 0)
    const mean = sum / values.length
    const sortedValues = [...values].sort((a, b) => a - b)
    const median = sortedValues.length % 2 === 0
      ? (sortedValues[sortedValues.length / 2 - 1] + sortedValues[sortedValues.length / 2]) / 2
      : sortedValues[Math.floor(sortedValues.length / 2)]
    const range = Math.max(...values) - Math.min(...values)

    return {
      mean: Number(mean.toFixed(2)),
      median: Number(median.toFixed(2)),
      range: Number(range.toFixed(2)),
      total: sum
    }
  }

  const statistics = calculateStatistics()

  return (
    <div className="w-full max-w-4xl mx-auto p-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6" />
            {language === 'en' ? 'Data Analysis Tools' : 'أدوات تحليل البيانات'}
          </CardTitle>
          <CardDescription>
            {language === 'en' 
              ? 'Interactive data visualization and statistical analysis tools'
              : 'أدوات تفاعلية لتصور البيانات والتحليل الإحصائي'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="input" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="input">
                {language === 'en' ? 'Data Input' : 'إدخال البيانات'}
              </TabsTrigger>
              <TabsTrigger value="statistics">
                {language === 'en' ? 'Statistics' : 'الإحصائيات'}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="input" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'en' ? 'Add Data Points' : 'إضافة نقاط البيانات'}
                  </h3>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        placeholder={language === 'en' ? 'Label' : 'التسمية'}
                        value={newDataPoint.label}
                        onChange={(e) => setNewDataPoint(prev => ({ ...prev, label: e.target.value }))}
                      />
                      <Input
                        type="number"
                        placeholder={language === 'en' ? 'Value' : 'القيمة'}
                        value={newDataPoint.value}
                        onChange={(e) => setNewDataPoint(prev => ({ ...prev, value: e.target.value }))}
                      />
                    </div>
                    <Button onClick={addDataPoint} className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      {language === 'en' ? 'Add Data Point' : 'إضافة نقطة بيانات'}
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium">
                      {language === 'en' ? 'Current Data' : 'البيانات الحالية'}
                    </h4>
                    <div className="max-h-40 overflow-y-auto space-y-1">
                      {dataPoints.map((point, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <span className="text-sm">
                            {point.label}: {point.value}
                          </span>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => removeDataPoint(index)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                      {dataPoints.length === 0 && (
                        <div className="text-center text-gray-500 text-sm py-4">
                          {language === 'en' ? 'No data points yet' : 'لا توجد نقاط بيانات بعد'}
                        </div>
                      )}
                    </div>
                  </div>

                  <Button onClick={clearData} variant="outline" className="w-full">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    {language === 'en' ? 'Clear All' : 'مسح الكل'}
                  </Button>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'en' ? 'Data Visualization' : 'تصور البيانات'}
                  </h3>
                  <div className="p-4 bg-gray-50 border rounded-lg">
                    <div className="text-center text-gray-500 py-8">
                      <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                      <p className="text-sm">
                        {language === 'en' ? 'Chart visualization would appear here' : 'سيظهر تصور المخطط هنا'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="statistics" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Calculator className="h-5 w-5 text-blue-600" />
                    <span className="font-semibold text-blue-800">
                      {language === 'en' ? 'Mean' : 'المتوسط'}
                    </span>
                  </div>
                  <div className="text-2xl font-mono text-blue-700">
                    {statistics.mean}
                  </div>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-green-800">
                      {language === 'en' ? 'Median' : 'الوسيط'}
                    </span>
                  </div>
                  <div className="text-2xl font-mono text-green-700">
                    {statistics.median}
                  </div>
                </div>

                <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="h-5 w-5 text-purple-600" />
                    <span className="font-semibold text-purple-800">
                      {language === 'en' ? 'Range' : 'المدى'}
                    </span>
                  </div>
                  <div className="text-2xl font-mono text-purple-700">
                    {statistics.range}
                  </div>
                </div>

                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <PieChart className="h-5 w-5 text-orange-600" />
                    <span className="font-semibold text-orange-800">
                      {language === 'en' ? 'Total' : 'المجموع'}
                    </span>
                  </div>
                  <div className="text-2xl font-mono text-orange-700">
                    {statistics.total}
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gray-50 border rounded-lg">
                <h4 className="font-semibold mb-2">
                  {language === 'en' ? 'Data Summary' : 'ملخص البيانات'}
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="font-medium">
                      {language === 'en' ? 'Data Points:' : 'نقاط البيانات:'}
                    </span>
                    <span className="ml-2">{dataPoints.length}</span>
                  </div>
                  <div>
                    <span className="font-medium">
                      {language === 'en' ? 'Min Value:' : 'الحد الأدنى:'}
                    </span>
                    <span className="ml-2">
                      {dataPoints.length > 0 ? Math.min(...dataPoints.map(d => d.value)) : 0}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium">
                      {language === 'en' ? 'Max Value:' : 'الحد الأقصى:'}
                    </span>
                    <span className="ml-2">
                      {dataPoints.length > 0 ? Math.max(...dataPoints.map(d => d.value)) : 0}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium">
                      {language === 'en' ? 'Total:' : 'المجموع:'}
                    </span>
                    <span className="ml-2">
                      {statistics.total}
                    </span>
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

export default DataAnalysisToolsSimple