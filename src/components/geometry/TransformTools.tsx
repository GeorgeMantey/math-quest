'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { RotateCcw, Move, Maximize2, Minimize2, FlipHorizontal, FlipVertical } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface TransformToolsProps {
  onRotate: (angle: number) => void
  onScale: (scale: number) => void
  onTranslate: (dx: number, dy: number) => void
}

export default function TransformTools({ onRotate, onScale, onTranslate }: TransformToolsProps) {
  const { t } = useLanguage()
  const [rotationAngle, setRotationAngle] = useState([0])
  const [scaleFactor, setScaleFactor] = useState([1])

  const handleRotate = (angle: number) => {
    setRotationAngle([angle])
    onRotate(angle)
  }

  const handleScale = (scale: number) => {
    setScaleFactor([scale])
    onScale(scale)
  }

  const handleFlipHorizontal = () => {
    onTranslate(-1, 1)
  }

  const handleFlipVertical = () => {
    onTranslate(1, -1)
  }

  const handleReset = () => {
    setRotationAngle([0])
    setScaleFactor([1])
    onRotate(0)
    onScale(1)
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">
          {t('geometry.transform')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Rotation */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <RotateCcw className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium">
                {t('geometry.rotation')}
              </span>
            </div>
            <Badge variant="outline" className="text-xs">
              {rotationAngle[0]}°
            </Badge>
          </div>
          <Slider
            value={rotationAngle}
            onValueChange={handleRotate}
            max={360}
            min={-360}
            step={15}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-500">
            <span>-180°</span>
            <span>0°</span>
            <span>180°</span>
          </div>
        </div>

        {/* Scaling */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Maximize2 className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium">
                {t('geometry.scale')}
              </span>
            </div>
            <Badge variant="outline" className="text-xs">
              {scaleFactor[0]}x
            </Badge>
          </div>
          <Slider
            value={scaleFactor}
            onValueChange={handleScale}
            max={3}
            min={0.1}
            step={0.1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-slate-500">
            <span>0.1x</span>
            <span>1x</span>
            <span>3x</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2">
          <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            {t('geometry.quickActions')}
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleFlipHorizontal}
              className="h-8"
            >
              <FlipHorizontal className="w-3 h-3 mr-1" />
              {t('geometry.flipHorizontal')}
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleFlipVertical}
              className="h-8"
            >
              <FlipVertical className="w-3 h-3 mr-1" />
              {t('geometry.flipVertical')}
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="w-full h-8"
          >
            <RotateCcw className="w-3 h-3 mr-1" />
            {t('geometry.reset')}
          </Button>
        </div>

        {/* Translation Controls */}
        <div className="space-y-2">
          <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {t('geometry.position')}
          </div>
          
          <div className="grid grid-cols-3 gap-1">
            <div></div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onTranslate(0, -10)}
              className="h-8"
            >
              ↑
            </Button>
            <div></div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => onTranslate(-10, 0)}
              className="h-8"
            >
              ←
            </Button>
            <div className="flex items-center justify-center">
              <Move className="w-3 h-3 text-slate-400" />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onTranslate(10, 0)}
              className="h-8"
            >
              →
            </Button>
            
            <div></div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onTranslate(0, 10)}
              className="h-8"
            >
              ↓
            </Button>
            <div></div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}