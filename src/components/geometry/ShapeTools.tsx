'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Square, Circle, Triangle, Ruler, Compass } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface ShapeToolsProps {
  activeShape: 'line' | 'rectangle' | 'circle' | 'triangle' | 'polygon'
  onShapeChange: (shape: 'line' | 'rectangle' | 'circle' | 'triangle' | 'polygon') => void
}

export default function ShapeTools({ activeShape, onShapeChange }: ShapeToolsProps) {
  const { t } = useLanguage()

  const shapes = [
    {
      id: 'line' as const,
      icon: <Ruler className="w-4 h-4" />,
      label: t('geometry.line'),
      description: t('geometry.line') // Using same for description for simplicity
    },
    {
      id: 'rectangle' as const,
      icon: <Square className="w-4 h-4" />,
      label: t('geometry.rectangle'),
      description: t('geometry.rectangle')
    },
    {
      id: 'circle' as const,
      icon: <Circle className="w-4 h-4" />,
      label: t('geometry.circle'),
      description: t('geometry.circle')
    },
    {
      id: 'triangle' as const,
      icon: <Triangle className="w-4 h-4" />,
      label: t('geometry.triangle'),
      description: t('geometry.triangle')
    },
    {
      id: 'polygon' as const,
      icon: <Compass className="w-4 h-4" />,
      label: t('geometry.polygon'),
      description: t('geometry.polygon')
    }
  ]

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">
          {t('geometry.shapes')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {shapes.map((shape) => (
          <Button
            key={shape.id}
            variant={activeShape === shape.id ? "default" : "outline"}
            className="w-full justify-start h-auto p-3"
            onClick={() => onShapeChange(shape.id)}
          >
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${
                activeShape === shape.id 
                  ? 'bg-white text-blue-600' 
                  : 'bg-slate-100 text-slate-600'
              }`}>
                {shape.icon}
              </div>
              <div className="text-left">
                <div className="font-medium text-sm">{shape.label}</div>
                <div className="text-xs text-slate-500">{shape.description}</div>
              </div>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}