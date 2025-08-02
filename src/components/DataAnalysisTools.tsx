'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Calculator, 
  Plus, 
  Minus,
  Download,
  Upload,
  RotateCcw
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface DataPoint {
  label: string
  value: number
  category?: string
}

interface DataSet {
  name: string
  data: DataPoint[]
  type: 'bar' | 'pie' | 'line'
  color: string
}

interface Statistic {
  mean: number
  median: number
  mode: number[]
  range: number
  standardDeviation: number
}

const DataAnalysisTools = () => {
  const { language } = useLanguage()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [dataSets, setDataSets] = useState<DataSet[]>([])
  const [currentDataSet, setCurrentDataSet] = useState<DataSet>({
    name: '',
    data: [],
    type: 'bar',
    color: '#3B82F6'
  })
  const [statistics, setStatistics] = useState<Statistic>({
    mean: 0,
    median: 0,
    mode: [],
    range: 0,
    standardDeviation: 0
  })
  const [newDataPoint, setNewDataPoint] = useState({ label: '', value: '' })
  const [chartType, setChartType] = useState<'bar' | 'pie' | 'line'>('bar')

  const colors = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#14B8A6']

  const sampleDataSets: DataSet[] = [
    {
      name: language === 'en' ? 'UAE Temperature' : 'درجة حرارة الإمارات',
      data: [
        { label: language === 'en' ? 'Jan' : 'يناير', value: 24 },
        { label: language === 'en' ? 'Feb' : 'فبراير', value: 26 },
        { label: language === 'en' ? 'Mar' : 'مارس', value: 30 },
        { label: language === 'en' ? 'Apr' : 'أبريل', value: 35 },
        { label: language === 'en' ? 'May' : 'مايو', value: 40 },
        { label: language === 'en' ? 'Jun' : 'يونيو', value: 42 },
        { label: language === 'en' ? 'Jul' : 'يوليو', value: 42 },
        { label: language === 'en' ? 'Aug' : 'أغسطس', value: 41 },
        { label: language === 'en' ? 'Sep' : 'سبتمبر', value: 38 },
        { label: language === 'en' ? 'Oct' : 'أكتوبر', value: 33 },
        { label: language === 'en' ? 'Nov' : 'نوفمبر', value: 28 },
        { label: language === 'en' ? 'Dec' : 'ديسمبر', value: 25 }
      ],
      type: 'line',
      color: '#EF4444'
    },
    {
      name: language === 'en' ? 'UAE Tourists by Country' : 'السياح في الإمارات حسب الدولة',
      data: [
        { label: language === 'en' ? 'India' : 'الهند', value: 2.8 },
        { label: language === 'en' ? 'UK' : 'المملكة المتحدة', value: 1.2 },
        { label: language === 'en' ? 'Germany' : 'ألمانيا', value: 0.8 },
        { label: language === 'en' ? 'France' : 'فرنسا', value: 0.6 },
        { label: language === 'en' ? 'USA' : 'الولايات المتحدة', value: 0.5 }
      ],
      type: 'pie',
      color: '#10B981'
    },
    {
      name: language === 'en' ? 'Dubai Population Growth' : 'نمو سكان دبي',
      data: [
        { label: language === 'en' ? '2018' : '2018', value: 3.2 },
        { label: language === 'en' ? '2019' : '2019', value: 3.3 },
        { label: language === 'en' ? '2020' : '2020', value: 3.4 },
        { label: language === 'en' ? '2021' : '2021', value: 3.5 },
        { label: language === 'en' ? '2022' : '2022', value: 3.6 },
        { label: language === 'en' ? '2023' : '2023', value: 3.7 }
      ],
      type: 'bar',
      color: '#8B5CF6'
    }
  ]

  const calculateStatistics = (data: DataPoint[]) => {
    if (data.length === 0) return {
      mean: 0,
      median: 0,
      mode: [],
      range: 0,
      standardDeviation: 0
    }

    const values = data.map(d => d.value)
    const sum = values.reduce((a, b) => a + b, 0)
    const mean = sum / values.length

    const sortedValues = [...values].sort((a, b) => a - b)
    const median = sortedValues.length % 2 === 0
      ? (sortedValues[sortedValues.length / 2 - 1] + sortedValues[sortedValues.length / 2]) / 2
      : sortedValues[Math.floor(sortedValues.length / 2)]

    const frequency: Record<number, number> = {}
    values.forEach(value => {
      frequency[value] = (frequency[value] || 0) + 1
    })
    const maxFrequency = Math.max(...Object.values(frequency))
    const mode = Object.keys(frequency)
      .filter(key => frequency[Number(key)] === maxFrequency)
      .map(Number)

    const range = Math.max(...values) - Math.min(...values)

    const variance = values.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / values.length
    const standardDeviation = Math.sqrt(variance)

    return {
      mean: Number(mean.toFixed(2)),
      median: Number(median.toFixed(2)),
      mode,
      range: Number(range.toFixed(2)),
      standardDeviation: Number(standardDeviation.toFixed(2))
    }
  }

  const addDataPoint = () => {
    if (!newDataPoint.label || !newDataPoint.value) return

    const value = parseFloat(newDataPoint.value)
    if (isNaN(value)) return

    const updatedData = [...currentDataSet.data, { label: newDataPoint.label, value }]
    const updatedDataSet = { ...currentDataSet, data: updatedData }
    setCurrentDataSet(updatedDataSet)
    setNewDataPoint({ label: '', value: '' })
  }

  const removeDataPoint = (index: number) => {
    const updatedData = currentDataSet.data.filter((_, i) => i !== index)
    const updatedDataSet = { ...currentDataSet, data: updatedData }
    setCurrentDataSet(updatedDataSet)
  }

  const loadSampleData = (sampleDataSet: DataSet) => {
    setCurrentDataSet({ ...sampleDataSet })
    setChartType(sampleDataSet.type)
  }

  const clearData = () => {
    setCurrentDataSet({
      name: '',
      data: [],
      type: 'bar',
      color: '#3B82F6'
    })
    setNewDataPoint({ label: '', value: '' })
  }

  const drawChart = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    if (currentDataSet.data.length === 0) return

    const data = currentDataSet.data
    const padding = 40
    const chartWidth = canvas.width - 2 * padding
    const chartHeight = canvas.height - 2 * padding

    if (chartType === 'bar') {
      const maxValue = Math.max(...data.map(d => d.value))
      const barWidth = chartWidth / data.length * 0.8
      const barSpacing = chartWidth / data.length * 0.2

      data.forEach((point, index) => {
        const barHeight = (point.value / maxValue) * chartHeight
        const x = padding + index * (barWidth + barSpacing)
        const y = canvas.height - padding - barHeight

        ctx.fillStyle = currentDataSet.color
        ctx.fillRect(x, y, barWidth, barHeight)

        ctx.fillStyle = '#374151'
        ctx.font = '12px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(point.label, x + barWidth / 2, canvas.height - padding + 20)
        ctx.fillText(point.value.toString(), x + barWidth / 2, y - 5)
      })
    } else if (chartType === 'pie') {
      const total = data.reduce((sum, point) => sum + point.value, 0)
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const radius = Math.min(chartWidth, chartHeight) / 2

      let currentAngle = -Math.PI / 2

      data.forEach((point, index) => {
        const sliceAngle = (point.value / total) * 2 * Math.PI

        ctx.beginPath()
        ctx.moveTo(centerX, centerY)
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle)
        ctx.closePath()

        const colorIndex = index % colors.length
        ctx.fillStyle = colors[colorIndex]
        ctx.fill()

        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 2
        ctx.stroke()

        // Label
        const labelAngle = currentAngle + sliceAngle / 2
        const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7)
        const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7)

        ctx.fillStyle = '#ffffff'
        ctx.font = 'bold 12px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(point.label, labelX, labelY)
        ctx.fillText(`${((point.value / total) * 100).toFixed(1)}%`, labelX, labelY + 15)

        currentAngle += sliceAngle
      })
    } else if (chartType === 'line') {
      const maxValue = Math.max(...data.map(d => d.value))
      const minValue = Math.min(...data.map(d => d.value))
      const valueRange = maxValue - minValue

      ctx.strokeStyle = currentDataSet.color
      ctx.lineWidth = 2
      ctx.beginPath()

      data.forEach((point, index) => {
        const x = padding + (index / (data.length - 1)) * chartWidth
        const y = canvas.height - padding - ((point.value - minValue) / valueRange) * chartHeight

        if (index === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }

        // Draw point
        ctx.fillStyle = currentDataSet.color
        ctx.beginPath()
        ctx.arc(x, y, 4, 0, 2 * Math.PI)
        ctx.fill()

        // Label
        ctx.fillStyle = '#374151'
        ctx.font = '12px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(point.label, x, canvas.height - padding + 20)
        ctx.fillText(point.value.toString(), x, y - 10)
      })

      ctx.stroke()
    }
  }

  useEffect(() => {
    drawChart()
  }, [currentDataSet, chartType])

  useEffect(() => {
    setStatistics(calculateStatistics(currentDataSet.data))
  }, [currentDataSet.data])

  const getChartTypeName = (type: string) => {
    switch (type) {
      case 'bar':
        return language === 'en' ? 'Bar Chart' : 'مخطط شريطي'
      case 'pie':
        return language === 'en' ? 'Pie Chart' : 'مخطط دائري'
      case 'line':
        return language === 'en' ? 'Line Chart' : 'مخطط خطي'
      default:
        return type
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-6">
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
          <Tabs defaultValue="visualization" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="visualization">
                {language === 'en' ? 'Visualization' : 'التصور'}
              </TabsTrigger>
              <TabsTrigger value="statistics">
                {language === 'en' ? 'Statistics' : 'الإحصائيات'}
              </TabsTrigger>
              <TabsTrigger value="samples">
                {language === 'en' ? 'Sample Data' : 'بيانات عينة'}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="visualization" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Chart Display */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">
                      {language === 'en' ? 'Chart' : 'المخطط'}
                    </h3>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant={chartType === 'bar' ? 'default' : 'outline'}
                        onClick={() => setChartType('bar')}
                      >
                        <BarChart3 className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant={chartType === 'pie' ? 'default' : 'outline'}
                        onClick={() => setChartType('pie')}
                      >
                        <PieChart className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant={chartType === 'line' ? 'default' : 'outline'}
                        onClick={() => setChartType('line')}
                      >
                        <TrendingUp className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 bg-gray-50">
                    <canvas
                      ref={canvasRef}
                      width={400}
                      height={300}
                      className="border border-gray-300 bg-white rounded w-full"
                    />
                  </div>

                  <div className="text-center">
                    <Badge variant="outline">
                      {getChartTypeName(chartType)}
                    </Badge>
                  </div>
                </div>

                {/* Data Input */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {language === 'en' ? 'Data Input' : 'إدخال البيانات'}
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

                  {/* Data List */}
                  <div className="space-y-2">
                    <h4 className="font-medium">
                      {language === 'en' ? 'Current Data' : 'البيانات الحالية'}
                    </h4>
                    <div className="max-h-40 overflow-y-auto space-y-1">
                      {currentDataSet.data.map((point, index) => (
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
                      {currentDataSet.data.length === 0 && (
                        <div className="text-center text-gray-500 text-sm py-4">
                          {language === 'en' ? 'No data points yet' : 'لا توجد نقاط بيانات بعد'}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={clearData} variant="outline" className="flex-1">
                      <RotateCcw className="h-4 w-4 mr-2" />
                      {language === 'en' ? 'Clear' : 'مسح'}
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="statistics" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                      {language === 'en' ? 'Standard Deviation' : 'الانحراف المعياري'}
                    </span>
                  </div>
                  <div className="text-2xl font-mono text-orange-700">
                    {statistics.standardDeviation}
                  </div>
                </div>

                <div className="p-4 bg-red-50 border border-red-200 rounded-lg md:col-span-2 lg:col-span-1">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="h-5 w-5 text-red-600" />
                    <span className="font-semibold text-red-800">
                      {language === 'en' ? 'Mode' : 'المنوال'}
                    </span>
                  </div>
                  <div className="text-lg font-mono text-red-700">
                    {statistics.mode.length > 0 ? statistics.mode.join(', ') : language === 'en' ? 'No mode' : 'لا يوجد منوال'}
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
                    <span className="ml-2">{currentDataSet.data.length}</span>
                  </div>
                  <div>
                    <span className="font-medium">
                      {language === 'en' ? 'Min Value:' : 'الحد الأدنى:'}
                    </span>
                    <span className="ml-2">
                      {currentDataSet.data.length > 0 ? Math.min(...currentDataSet.data.map(d => d.value)) : 0}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium">
                      {language === 'en' ? 'Max Value:' : 'الحد الأقصى:'}
                    </span>
                    <span className="ml-2">
                      {currentDataSet.data.length > 0 ? Math.max(...currentDataSet.data.map(d => d.value)) : 0}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium">
                      {language === 'en' ? 'Total:' : 'المجموع:'}
                    </span>
                    <span className="ml-2">
                      {currentDataSet.data.reduce((sum, point) => sum + point.value, 0)}
                    </span>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="samples" className="space-y-4">
              <div className="grid gap-4">
                {sampleDataSets.map((sample, index) => (
                  <Card 
                    key={index} 
                    className="cursor-pointer transition-colors hover:bg-gray-50"
                    onClick={() => loadSampleData(sample)}
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{sample.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center">
                        <div>
                          <Badge variant="outline">
                            {getChartTypeName(sample.type)}
                          </Badge>
                          <span className="ml-2 text-sm text-gray-500">
                            {sample.data.length} {language === 'en' ? 'data points' : 'نقطة بيانات'}
                          </span>
                        </div>
                        <Button size="sm">
                          <Upload className="h-4 w-4 mr-2" />
                          {language === 'en' ? 'Load' : 'تحميل'}
                        </Button>
                      </div>
                      <div className="mt-2 text-sm text-gray-600">
                        {language === 'en' ? 'Sample values: ' : 'قيم عينة: '}
                        {sample.data.slice(0, 3).map(d => d.value).join(', ')}
                        {sample.data.length > 3 && '...'}
                      </div>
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

export default DataAnalysisTools