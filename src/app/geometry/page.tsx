'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  ArrowLeft, 
  Save, 
  Download, 
  RotateCcw, 
  Move, 
  Maximize2, 
  Minimize2, 
  Square, 
  Circle, 
  Triangle, 
  PenTool, 
  Type, 
  Eraser,
  Ruler,
  Compass,
  BookOpen,
  Play,
  Pause,
  Undo,
  Redo
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import GeometryCanvas from '@/components/geometry/GeometryCanvas'
import ShapeTools from '@/components/geometry/ShapeTools'
import TransformTools from '@/components/geometry/TransformTools'
import AnnotationTools from '@/components/geometry/AnnotationTools'
import TutorialPanel from '@/components/geometry/TutorialPanel'

interface SavedWork {
  id: string
  title: string
  timestamp: Date
  thumbnail?: string
}

export default function GeometryPage() {
  const { language, t } = useLanguage()
  const [activeTool, setActiveTool] = useState<'select' | 'move' | 'draw'>('select')
  const [activeShape, setActiveShape] = useState<'line' | 'rectangle' | 'circle' | 'triangle' | 'polygon'>('rectangle')
  const [isDrawing, setIsDrawing] = useState(false)
  const [savedWorks, setSavedWorks] = useState<SavedWork[]>([])
  const [showTutorial, setShowTutorial] = useState(false)
  const [canvasHistory, setCanvasHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // Load saved works from localStorage
    const saved = localStorage.getItem('geometry-works')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setSavedWorks(parsed.map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        })))
      } catch (error) {
        console.error('Failed to load saved works:', error)
      }
    }
  }, [])

  const handleSave = () => {
    if (!canvasRef.current) return
    
    const canvas = canvasRef.current
    const dataURL = canvas.toDataURL('image/png')
    const title = language === 'en' ? 'Geometry Work' : 'عمل هندسي'
    
    const newWork: SavedWork = {
      id: Date.now().toString(),
      title: `${title} ${savedWorks.length + 1}`,
      timestamp: new Date(),
      thumbnail: dataURL
    }
    
    const updatedWorks = [...savedWorks, newWork]
    setSavedWorks(updatedWorks)
    localStorage.setItem('geometry-works', JSON.stringify(updatedWorks))
    
    // Show success message
    alert(language === 'en' ? 'Work saved successfully!' : 'تم حفظ العمل بنجاح!')
  }

  const handleExport = () => {
    if (!canvasRef.current) return
    
    const canvas = canvasRef.current
    const link = document.createElement('a')
    link.download = `geometry-work-${Date.now()}.png`
    link.href = canvas.toDataURL()
    link.click()
  }

  const handleClear = () => {
    if (confirm(language === 'en' ? 'Clear the canvas?' : 'مسح اللوحة؟')) {
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d')
        if (ctx) {
          ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
        }
      }
    }
  }

  const getToolIcon = (tool: string) => {
    switch (tool) {
      case 'select': return <Move className="w-4 h-4" />
      case 'move': return <Move className="w-4 h-4" />
      case 'draw': return <PenTool className="w-4 h-4" />
      default: return <PenTool className="w-4 h-4" />
    }
  }

  const getShapeIcon = (shape: string) => {
    switch (shape) {
      case 'line': return <Ruler className="w-4 h-4" />
      case 'rectangle': return <Square className="w-4 h-4" />
      case 'circle': return <Circle className="w-4 h-4" />
      case 'triangle': return <Triangle className="w-4 h-4" />
      case 'polygon': return <Compass className="w-4 h-4" />
      default: return <Square className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-blue-100 dark:border-slate-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t('common.previous')}
            </Button>
            
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                  {t('geometry.title')}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {t('geometry.subtitle')}
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={() => setShowTutorial(!showTutorial)}>
              <BookOpen className="w-4 h-4 mr-2" />
              {t('geometry.tutorial')}
            </Button>
            
            <Button variant="outline" size="sm" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              {t('geometry.save')}
            </Button>
            
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              {t('geometry.export')}
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Tools Panel */}
          <div className="lg:col-span-1 space-y-4">
            {/* Tool Selection */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">
                  {t('geometry.tools')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Tabs value={activeTool} onValueChange={(value) => setActiveTool(value as any)}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="select" className="p-2">
                      <Move className="w-4 h-4" />
                    </TabsTrigger>
                    <TabsTrigger value="move" className="p-2">
                      <Move className="w-4 h-4" />
                    </TabsTrigger>
                    <TabsTrigger value="draw" className="p-2">
                      <PenTool className="w-4 h-4" />
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardContent>
            </Card>

            {/* Shape Tools */}
            <ShapeTools 
              activeShape={activeShape}
              onShapeChange={setActiveShape}
            />

            {/* Transform Tools */}
            <TransformTools 
              onRotate={() => {}}
              onScale={() => {}}
              onTranslate={() => {}}
            />

            {/* Annotation Tools */}
            <AnnotationTools 
              onAnnotate={() => {}}
            />

            {/* Saved Works */}
            {savedWorks.length > 0 && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">
                    {t('geometry.savedWorks')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {savedWorks.slice(-5).map((work) => (
                      <div key={work.id} className="p-2 border rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800">
                        <div className="text-sm font-medium">{work.title}</div>
                        <div className="text-xs text-slate-500">
                          {work.timestamp.toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Main Canvas Area */}
          <div className="lg:col-span-3">
            <Card className="h-full">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">
                      {t('geometry.canvas')}
                    </CardTitle>
                    <CardDescription>
                      {language === 'en' ? 'Create and explore geometric shapes' : 'أنشئ واستكشف الأشكال الهندسية'}
                    </CardDescription>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" onClick={handleClear}>
                      <Eraser className="w-4 h-4 mr-2" />
                      {t('geometry.clear')}
                    </Button>
                    
                    <Button variant="outline" size="sm">
                      <Undo className="w-4 h-4" />
                    </Button>
                    
                    <Button variant="outline" size="sm">
                      <Redo className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-0">
                <div className="relative bg-white rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600" style={{ height: '600px' }}>
                  <GeometryCanvas 
                    ref={canvasRef}
                    activeTool={activeTool}
                    activeShape={activeShape}
                    isDrawing={isDrawing}
                    onDrawingChange={setIsDrawing}
                  />
                  
                  {/* Canvas Overlay Info */}
                  <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-lg text-sm">
                    {t('geometry.clickAndDrag')}
                  </div>
                  
                  {/* Coordinates Display */}
                  <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-lg text-sm font-mono">
                    (0, 0)
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tutorial Panel */}
        {showTutorial && (
          <div className="mt-6">
            <TutorialPanel 
              language={language}
              onClose={() => setShowTutorial(false)}
            />
          </div>
        )}
      </div>
    </div>
  )
}