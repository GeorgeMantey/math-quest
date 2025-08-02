'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { X, Play, Square, Circle, Triangle, Ruler, Compass, Type, Move, RotateCcw, Maximize2 } from 'lucide-react'

interface TutorialPanelProps {
  language: 'en' | 'ar'
  onClose: () => void
}

export default function TutorialPanel({ language, onClose }: TutorialPanelProps) {
  const [activeTab, setActiveTab] = useState('getting-started')

  const tutorials = {
    'getting-started': {
      title: language === 'en' ? 'Getting Started' : 'البدء',
      description: language === 'en' ? 'Learn the basics of the geometry tools' : 'تعلم أساسيات أدوات الهندسة',
      steps: [
        {
          icon: <Move className="w-5 h-5" />,
          title: language === 'en' ? 'Select Tool' : 'أداة التحديد',
          content: language === 'en' 
            ? 'Use the Select tool to choose and move shapes on the canvas. Click on any shape to select it.' 
            : 'استخدم أداة التحديد لاختيار وتحريك الأشكال على اللوحة. انقر على أي شكل لتحديده.'
        },
        {
          icon: <Move className="w-5 h-5" />,
          title: language === 'en' ? 'Move Tool' : 'أداة التحريك',
          content: language === 'en' 
            ? 'The Move tool allows you to drag shapes around the canvas. Select a shape then drag to reposition.' 
            : 'تسمح لك أداة التحريك بسحب الأشكال حول اللوحة. اختر شكلاً ثم اسحبه لإعادة وضعه.'
        },
        {
          icon: <Ruler className="w-5 h-5" />,
          title: language === 'en' ? 'Draw Tool' : 'أداة الرسم',
          content: language === 'en' 
            ? 'Switch to Draw mode to create new shapes. Choose a shape type and click-drag on the canvas.' 
            : 'انتقل إلى وضع الرسم لإنشاء أشكال جديدة. اختر نوع الشكل وانقر واسحب على اللوحة.'
        }
      ]
    },
    shapes: {
      title: language === 'en' ? 'Drawing Shapes' : 'رسم الأشكال',
      description: language === 'en' ? 'Master drawing different geometric shapes' : 'أتقن رسم الأشكال الهندسية المختلفة',
      steps: [
        {
          icon: <Square className="w-5 h-5" />,
          title: language === 'en' ? 'Rectangles' : 'المستطيلات',
          content: language === 'en' 
            ? 'Click and drag to create rectangles. The first click sets one corner, drag to set the opposite corner.' 
            : 'انقر واسحب لإنشاء المستطيلات. النقرة الأولى تحدد زاوية واحدة، اسحب لتحديد الزاوية المقابلة.'
        },
        {
          icon: <Circle className="w-5 h-5" />,
          title: language === 'en' ? 'Circles' : 'الدوائر',
          content: language === 'en' 
            ? 'Click to set the center point, then drag to set the radius. Release to complete the circle.' 
            : 'انقر لتحديد نقطة المركز، ثم اسحب لتحديد نصف القطر. حرر لإكمال الدائرة.'
        },
        {
          icon: <Triangle className="w-5 h-5" />,
          title: language === 'en' ? 'Triangles' : 'المثلثات',
          content: language === 'en' 
            ? 'Click three points to create a triangle. Each click sets a vertex of the triangle.' 
            : 'انقر ثلاث نقاط لإنشاء مثلث. كل نقرة تحدد رأساً من رؤوس المثلث.'
        },
        {
          icon: <Ruler className="w-5 h-5" />,
          title: language === 'en' ? 'Lines' : 'الخطوط',
          content: language === 'en' 
            ? 'Click to set the start point, then drag to set the end point. Release to complete the line.' 
            : 'انقر لتحديد نقطة البداية، ثم اسحب لتحديد نقطة النهاية. حرر لإكمال الخط.'
        },
        {
          icon: <Compass className="w-5 h-5" />,
          title: language === 'en' ? 'Polygons' : 'المضلعات',
          content: language === 'en' 
            ? 'Click to add vertices. Double-click to complete the polygon. Minimum 3 vertices required.' 
            : 'انقر لإضافة الرؤوس. انقر نقراً مزدوجاً لإكمال المضلع. الحد الأدنى 3 رؤوس.'
        }
      ]
    },
    transformations: {
      title: language === 'en' ? 'Transformations' : 'التحويلات',
      description: language === 'en' ? 'Learn to transform and manipulate shapes' : 'تعلم تحويل ومعالجة الأشكال',
      steps: [
        {
          icon: <RotateCcw className="w-5 h-5" />,
          title: language === 'en' ? 'Rotation' : 'الدوران',
          content: language === 'en' 
            ? 'Use the rotation slider to rotate selected shapes. Values range from -180° to 180°.' 
            : 'استخدم شريط التمرير لتدوير الأشكال المحددة. تتراوح القيم من -180° إلى 180°.'
        },
        {
          icon: <Maximize2 className="w-5 h-5" />,
          title: language === 'en' ? 'Scaling' : 'التحجيم',
          content: language === 'en' 
            ? 'Adjust the scale slider to make shapes larger or smaller. Range: 0.1x to 3x original size.' 
            : 'اضبط شريط التمرير لجعل الأشكال أكبر أو أصغر. النطاق: 0.1x إلى 3x الحجم الأصلي.'
        },
        {
          icon: <Move className="w-5 h-5" />,
          title: language === 'en' ? 'Translation' : 'النقل',
          content: language === 'en' 
            ? 'Use the position controls or drag with the Move tool to translate shapes on the canvas.' 
            : 'استخدم عناصر التحكم في الموضع أو اسحب بأداة التحريك لنقل الأشكال على اللوحة.'
        },
        {
          icon: <RotateCcw className="w-5 h-5" />,
          title: language === 'en' ? 'Flipping' : 'القلب',
          content: language === 'en' 
            ? 'Use the flip buttons to mirror shapes horizontally or vertically.' 
            : 'استخدم أزرار القلب لعكس الأشكال أفقياً أو رأسياً.'
        }
      ]
    },
    annotations: {
      title: language === 'en' ? 'Annotations' : 'التعليقات',
      description: language === 'en' ? 'Add mathematical annotations to your work' : 'أضف تعليقات رياضية لعملك',
      steps: [
        {
          icon: <Type className="w-5 h-5" />,
          title: language === 'en' ? 'Text Annotations' : 'التعليقات النصية',
          content: language === 'en' 
            ? 'Add text labels, descriptions, and explanations to your geometric constructions.' 
            : 'أضف تسميات نصية وأوصافاً وتفسيرات إلى إنشاءاتك الهندسية.'
        },
        {
          icon: <Type className="w-5 h-5" />,
          title: language === 'en' ? 'Mathematical Equations' : 'المعادلات الرياضية',
          content: language === 'en' 
            ? 'Insert mathematical equations using the equation editor with built-in math symbols.' 
            : 'أدخل المعادلات الرياضية باستخدام محرر المعادلات مع الرموز الرياضية المدمجة.'
        },
        {
          icon: <Type className="w-5 h-5" />,
          title: language === 'en' ? 'Geometry Formulas' : 'المعادلات الهندسية',
          content: language === 'en' 
            ? 'Quickly insert common geometry formulas like area, perimeter, and the Pythagorean theorem.' 
            : 'أدخل بسرعة المعادلات الهندسية الشائعة مثل المساحة والمحيط ونظرية فيثاغورس.'
        },
        {
          icon: <Type className="w-5 h-5" />,
          title: language === 'en' ? 'Math Symbols' : 'الرموز الرياضية',
          content: language === 'en' 
            ? 'Access a comprehensive library of mathematical symbols including π, √, ∑, ∫, and many more.' 
            : 'الوصول إلى مكتبة شاملة من الرموز الرياضية بما في ذلك π, √, ∑, ∫, والعديد أكثر.'
        }
      ]
    },
    advanced: {
      title: language === 'en' ? 'Advanced Features' : 'الميزات المتقدمة',
      description: language === 'en' ? 'Explore advanced tools and features' : 'استكشف الأدوات والميزات المتقدمة',
      steps: [
        {
          icon: <Move className="w-5 h-5" />,
          title: language === 'en' ? 'Grid Snapping' : 'الالتصاق بالشبكة',
          content: language === 'en' 
            ? 'Shapes automatically snap to the grid for precise positioning and alignment.' 
            : 'تلتصق الأشكال تلقائياً بالشبكة لتحديد الموضع والمحاذاة بدقة.'
        },
        {
          icon: <Move className="w-5 h-5" />,
          title: language === 'en' ? 'Selection and Editing' : 'التحديد والتحرير',
          content: language === 'en' 
            ? 'Click to select shapes, use Delete key to remove selected shapes.' 
            : 'انقر لتحديد الأشكال، استخدم مفتاح الحذف لإزالة الأشكال المحددة.'
        },
        {
          icon: <Move className="w-5 h-5" />,
          title: language === 'en' ? 'Undo/Redo' : 'تراجع/إعادة',
          content: language === 'en' 
            ? 'Use the undo and redo buttons to correct mistakes or experiment with different designs.' 
            : 'استخدم أزرار التراجع والإعادة لتصحيح الأخطاء أو تجربة تصاميم مختلفة.'
        },
        {
          icon: <Move className="w-5 h-5" />,
          title: language === 'en' ? 'Save and Export' : 'الحفظ والتصدير',
          content: language === 'en' 
            ? 'Save your work to the browser or export as PNG images for sharing and printing.' 
            : 'احفظ عملك في المتصفح أو صدّره كصور PNG للمشاركة والطباعة.'
        }
      ]
    }
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl">
              {language === 'en' ? 'Geometry Tutorial' : 'دليل الهندسة'}
            </CardTitle>
            <CardDescription>
              {language === 'en' ? 'Learn how to use the geometry tools' : 'تعلم كيفية استخدام أدوات الهندسة'}
            </CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            {Object.entries(tutorials).map(([key, tutorial]) => (
              <TabsTrigger key={key} value={key} className="text-xs p-2">
                {tutorial.title}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {Object.entries(tutorials).map(([key, tutorial]) => (
            <TabsContent key={key} value={key} className="space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">{tutorial.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {tutorial.description}
                </p>
              </div>
              
              <div className="space-y-4">
                {tutorial.steps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-300">
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm mb-1">{step.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {step.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h4 className="font-medium text-sm mb-2 text-blue-800 dark:text-blue-200">
                  {language === 'en' ? 'Pro Tip:' : 'نصيحة احترافية:'}
                </h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  {key === 'getting-started' && (
                    language === 'en' 
                      ? 'Start with simple shapes and practice the basic tools before moving to complex constructions.'
                      : 'ابدأ بأشكال بسيطة وتمرن على الأدوات الأساسية قبل الانتقال إلى الإنشاءات المعقدة.'
                  )}
                  {key === 'shapes' && (
                    language === 'en' 
                      ? 'Use the grid to help align your shapes and create precise geometric constructions.'
                      : 'استخدم الشبكة لمحاذاة أشكالك وإنشاء إنشاءات هندسية دقيقة.'
                  )}
                  {key === 'transformations' && (
                    language === 'en' 
                      ? 'Combine multiple transformations to create complex geometric patterns and designs.'
                      : 'اجمع بين تحويلات متعددة لإنشاء أنماط وتصاميم هندسية معقدة.'
                  )}
                  {key === 'annotations' && (
                    language === 'en' 
                      ? 'Use annotations to explain your geometric reasoning and label important measurements.'
                      : 'استخدم التعليقات لشرح استدلالك الهندسي وتسمية القياسات المهمة.'
                  )}
                  {key === 'advanced' && (
                    language === 'en' 
                      ? 'Save your work frequently and use the export feature to share your geometric creations.'
                      : 'احفظ عملك بشكل متكرر واستخدم ميزة التصدير لمشاركة إنشاءاتك الهندسية.'
                  )}
                </p>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}