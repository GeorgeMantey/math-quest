'use client'

import { forwardRef, useEffect, useRef, useState } from 'react'

interface GeometryCanvasProps {
  activeTool: 'select' | 'move' | 'draw'
  activeShape: 'line' | 'rectangle' | 'circle' | 'triangle' | 'polygon'
  isDrawing: boolean
  onDrawingChange: (isDrawing: boolean) => void
}

interface Point {
  x: number
  y: number
}

interface Shape {
  type: 'line' | 'rectangle' | 'circle' | 'triangle' | 'polygon'
  points: Point[]
  color: string
  strokeWidth: number
  id: string
}

const GeometryCanvas = forwardRef<HTMLCanvasElement, GeometryCanvasProps>(
  ({ activeTool, activeShape, isDrawing, onDrawingChange }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [shapes, setShapes] = useState<Shape[]>([])
    const [currentShape, setCurrentShape] = useState<Shape | null>(null)
    const [selectedShape, setSelectedShape] = useState<string | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const [dragStart, setDragStart] = useState<Point>({ x: 0, y: 0 })
    const [mousePos, setMousePos] = useState<Point>({ x: 0, y: 0 })

    // Forward ref
    useEffect(() => {
      if (typeof ref === 'function') {
        ref(canvasRef.current)
      } else if (ref) {
        ref.current = canvasRef.current
      }
    }, [ref])

    useEffect(() => {
      const canvas = canvasRef.current
      if (!canvas) return

      // Set canvas size
      const resizeCanvas = () => {
        const container = canvas.parentElement
        if (container) {
          canvas.width = container.clientWidth
          canvas.height = container.clientHeight
          redrawCanvas()
        }
      }

      resizeCanvas()
      window.addEventListener('resize', resizeCanvas)
      return () => window.removeEventListener('resize', resizeCanvas)
    }, [])

    const redrawCanvas = () => {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext('2d')
      if (!ctx) return

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw grid
      drawGrid(ctx, canvas.width, canvas.height)

      // Draw all shapes
      shapes.forEach(shape => {
        drawShape(ctx, shape, shape.id === selectedShape)
      })

      // Draw current shape being created
      if (currentShape) {
        drawShape(ctx, currentShape, false)
      }
    }

    const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      ctx.strokeStyle = '#f0f0f0'
      ctx.lineWidth = 1
      
      const gridSize = 20
      
      // Vertical lines
      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      
      // Horizontal lines
      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }
    }

    const drawShape = (ctx: CanvasRenderingContext2D, shape: Shape, isSelected: boolean) => {
      ctx.strokeStyle = isSelected ? '#ff6b6b' : shape.color
      ctx.fillStyle = shape.color + '20' // Add transparency
      ctx.lineWidth = isSelected ? shape.strokeWidth + 2 : shape.strokeWidth

      switch (shape.type) {
        case 'line':
          if (shape.points.length >= 2) {
            ctx.beginPath()
            ctx.moveTo(shape.points[0].x, shape.points[0].y)
            ctx.lineTo(shape.points[1].x, shape.points[1].y)
            ctx.stroke()
          }
          break

        case 'rectangle':
          if (shape.points.length >= 2) {
            const start = shape.points[0]
            const end = shape.points[1]
            const width = end.x - start.x
            const height = end.y - start.y
            
            ctx.beginPath()
            ctx.rect(start.x, start.y, width, height)
            ctx.fill()
            ctx.stroke()
          }
          break

        case 'circle':
          if (shape.points.length >= 2) {
            const center = shape.points[0]
            const radius = Math.sqrt(
              Math.pow(shape.points[1].x - center.x, 2) + 
              Math.pow(shape.points[1].y - center.y, 2)
            )
            
            ctx.beginPath()
            ctx.arc(center.x, center.y, radius, 0, 2 * Math.PI)
            ctx.fill()
            ctx.stroke()
          }
          break

        case 'triangle':
          if (shape.points.length >= 3) {
            ctx.beginPath()
            ctx.moveTo(shape.points[0].x, shape.points[0].y)
            ctx.lineTo(shape.points[1].x, shape.points[1].y)
            ctx.lineTo(shape.points[2].x, shape.points[2].y)
            ctx.closePath()
            ctx.fill()
            ctx.stroke()
          }
          break

        case 'polygon':
          if (shape.points.length >= 3) {
            ctx.beginPath()
            ctx.moveTo(shape.points[0].x, shape.points[0].y)
            for (let i = 1; i < shape.points.length; i++) {
              ctx.lineTo(shape.points[i].x, shape.points[i].y)
            }
            ctx.closePath()
            ctx.fill()
            ctx.stroke()
          }
          break
      }
    }

    const getMousePos = (e: React.MouseEvent<HTMLCanvasElement>): Point => {
      const canvas = canvasRef.current
      if (!canvas) return { x: 0, y: 0 }

      const rect = canvas.getBoundingClientRect()
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      }
    }

    const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
      const pos = getMousePos(e)
      setMousePos(pos)

      if (activeTool === 'draw') {
        onDrawingChange(true)
        
        const newShape: Shape = {
          type: activeShape,
          points: [pos],
          color: '#3b82f6',
          strokeWidth: 2,
          id: Date.now().toString()
        }
        
        setCurrentShape(newShape)
      } else if (activeTool === 'select' || activeTool === 'move') {
        // Check if clicking on a shape
        const clickedShape = findShapeAtPoint(pos)
        if (clickedShape) {
          setSelectedShape(clickedShape.id)
          if (activeTool === 'move') {
            setIsDragging(true)
            setDragStart(pos)
          }
        } else {
          setSelectedShape(null)
        }
      }
    }

    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
      const pos = getMousePos(e)
      setMousePos(pos)

      if (isDrawing && currentShape) {
        const updatedShape = { ...currentShape }
        
        if (activeShape === 'line' || activeShape === 'rectangle' || activeShape === 'circle') {
          if (updatedShape.points.length < 2) {
            updatedShape.points.push(pos)
          } else {
            updatedShape.points[1] = pos
          }
        } else if (activeShape === 'triangle') {
          if (updatedShape.points.length < 3) {
            updatedShape.points.push(pos)
          } else {
            updatedShape.points[2] = pos
          }
        } else if (activeShape === 'polygon') {
          // For polygon, keep adding points until double click
          updatedShape.points.push(pos)
        }
        
        setCurrentShape(updatedShape)
        redrawCanvas()
      } else if (isDragging && selectedShape) {
        // Move the selected shape
        const dx = pos.x - dragStart.x
        const dy = pos.y - dragStart.y
        
        setShapes(prevShapes => 
          prevShapes.map(shape => 
            shape.id === selectedShape
              ? {
                  ...shape,
                  points: shape.points.map(point => ({
                    x: point.x + dx,
                    y: point.y + dy
                  }))
                }
              : shape
          )
        )
        
        setDragStart(pos)
        redrawCanvas()
      }
    }

    const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (isDrawing && currentShape) {
        // Finalize the shape
        if (currentShape.points.length >= 2) {
          setShapes(prev => [...prev, currentShape])
        }
        setCurrentShape(null)
        onDrawingChange(false)
      }
      
      setIsDragging(false)
    }

    const handleDoubleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (isDrawing && currentShape && activeShape === 'polygon') {
        // Finalize polygon on double click
        if (currentShape.points.length >= 3) {
          setShapes(prev => [...prev, currentShape])
        }
        setCurrentShape(null)
        onDrawingChange(false)
      }
    }

    const findShapeAtPoint = (point: Point): Shape | null => {
      // Simple hit detection - check if point is near any shape
      for (const shape of shapes) {
        for (const shapePoint of shape.points) {
          const distance = Math.sqrt(
            Math.pow(point.x - shapePoint.x, 2) + 
            Math.pow(point.y - shapePoint.y, 2)
          )
          if (distance < 10) {
            return shape
          }
        }
      }
      return null
    }

    // Redraw canvas when shapes change
    useEffect(() => {
      redrawCanvas()
    }, [shapes, currentShape, selectedShape])

    return (
      <canvas
        ref={canvasRef}
        className="absolute inset-0 cursor-crosshair"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onDoubleClick={handleDoubleClick}
        style={{ 
          cursor: activeTool === 'draw' ? 'crosshair' : 
                  activeTool === 'move' ? 'move' : 'default' 
        }}
      />
    )
  }
)

GeometryCanvas.displayName = 'GeometryCanvas'

export default GeometryCanvas