'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { 
  Calculator, 
  CheckCircle, 
  XCircle, 
  RotateCcw, 
  ChevronDown, 
  ChevronUp,
  Trophy,
  Target,
  Lightbulb,
  MapPin,
  Building,
  Car,
  ShoppingCart,
  TrendingUp,
  Award,
  Star,
  Clock,
  Users,
  Scale,
  Ruler,
  Percent,
  DollarSign,
  Home,
  Camera,
  Download,
  Share2,
  BookOpen,
  Puzzle,
  Landmark,
  FunctionSquare
} from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface ActivityStep {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  type: 'calculation' | 'measurement' | 'estimation' | 'comparison' | 'creation'
  inputType?: 'number' | 'text' | 'select' | 'multiple'
  options?: Array<{ value: string; labelEn: string; labelAr: string }>
  correctAnswer?: string | number
  tolerance?: number // for estimation activities
  formula?: string // for calculation activities
  unit?: string
  hintEn?: string
  hintAr?: string
  uaeContextEn: string
  uaeContextAr: string
}

interface HandsOnActivity {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  category: 'finance' | 'measurement' | 'shopping' | 'construction' | 'travel' | 'culture'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedTime: number // in minutes
  materials: Array<{ icon: string; nameEn: string; nameAr: string }>
  steps: ActivityStep[]
  learningObjectives: Array<{ en: string; ar: string }>
}

interface UAEHandsOnActivityProps {
  activity: HandsOnActivity
  onComplete?: (score: number, timeSpent: number) => void
}

export default function UAEHandsOnActivity({ activity, onComplete }: UAEHandsOnActivityProps) {
  const { language } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState<Record<string, boolean>>({})
  const [showHints, setShowHints] = useState<Record<string, boolean>>({})
  const [completed, setCompleted] = useState(false)
  const [score, setScore] = useState(0)
  const [timeSpent, setTimeSpent] = useState(0)
  const [startTime, setStartTime] = useState<number | null>(null)
  const [workspaceNotes, setWorkspaceNotes] = useState('')
  const [showCalculator, setShowCalculator] = useState(false)
  const [calculatorInput, setCalculatorInput] = useState('')
  const [calculatorResult, setCalculatorResult] = useState('')
  const [showRuler, setShowRuler] = useState(false)
  const [showProtractor, setShowProtractor] = useState(false)
  const [rulerCm, setRulerCm] = useState('')
  const [protractorAngle, setProtractorAngle] = useState('')

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Calculator': return Calculator
      case 'ShoppingCart': return ShoppingCart
      case 'BookOpen': return BookOpen
      case 'MapPin': return MapPin
      case 'Ruler': return Ruler
      case 'Building': return Building
      case 'Camera': return Camera
      case 'Download': return Download
      case 'Share2': return Share2
      case 'Puzzle': return Puzzle
      case 'Scale': return Scale
      case 'DollarSign': return DollarSign
      case 'Home': return Home
      case 'Landmark': return Landmark
      default: return BookOpen
    }
  }

  const handleCalculatorInput = (value: string) => {
    setCalculatorInput(prev => prev + value)
  }

  const calculateResult = () => {
    try {
      // Basic calculator functionality
      const result = eval(calculatorInput.replace(/[^0-9+\-*/().]/g, ''))
      setCalculatorResult(result.toString())
    } catch (error) {
      setCalculatorResult('Error')
    }
  }

  const clearCalculator = () => {
    setCalculatorInput('')
    setCalculatorResult('')
  }

  const handleCalculatorKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      calculateResult()
    }
  }

  const cmToInches = (cm: number) => {
    return cm / 2.54
  }

  const getAngleType = (angle: number) => {
    if (angle < 90) return language === 'en' ? 'Acute' : 'حادة'
    if (angle === 90) return language === 'en' ? 'Right' : 'قائمة'
    if (angle < 180) return language === 'en' ? 'Obtuse' : 'منفرجة'
    return language === 'en' ? 'Straight' : 'مستقيمة'
  }

  // Timer effect
  useEffect(() => {
    if (isOpen && !completed && !startTime) {
      setStartTime(Date.now())
    }
    
    if (isOpen && !completed && startTime) {
      const timer = setInterval(() => {
        setTimeSpent(Math.floor((Date.now() - startTime) / 1000))
      }, 1000)
      
      return () => clearInterval(timer)
    }
  }, [isOpen, completed, startTime])

  const handleStepAnswer = (stepId: string, answer: string) => {
    setUserAnswers(prev => ({ ...prev, [stepId]: answer }))
    setShowResults(prev => ({ ...prev, [stepId]: true }))
    
    const step = activity.steps.find(s => s.id === stepId)
    if (step) {
      let isCorrect = false
      
      if (step.type === 'estimation' && step.tolerance) {
        const numAnswer = parseFloat(answer)
        const numCorrect = parseFloat(step.correctAnswer?.toString() || '0')
        const tolerance = step.tolerance / 100
        isCorrect = Math.abs(numAnswer - numCorrect) <= numCorrect * tolerance
      } else if (step.correctAnswer !== undefined) {
        isCorrect = answer.toLowerCase() === step.correctAnswer.toString().toLowerCase()
      }
      
      if (isCorrect) {
        setScore(prev => prev + 1)
      }
    }
  }

  const handleNextStep = () => {
    if (currentStep < activity.steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    } else {
      setCompleted(true)
      if (onComplete) {
        onComplete(score, timeSpent)
      }
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const resetActivity = () => {
    setCurrentStep(0)
    setUserAnswers({})
    setShowResults({})
    setShowHints({})
    setCompleted(false)
    setScore(0)
    setTimeSpent(0)
    setStartTime(null)
    setWorkspaceNotes('')
    setShowCalculator(false)
    setCalculatorInput('')
    setCalculatorResult('')
    setShowRuler(false)
    setRulerCm('')
    setShowProtractor(false)
    setProtractorAngle('')
    setIsOpen(false)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'finance': return <DollarSign className="w-5 h-5" />
      case 'measurement': return <Ruler className="w-5 h-5" />
      case 'shopping': return <ShoppingCart className="w-5 h-5" />
      case 'construction': return <Building className="w-5 h-5" />
      case 'travel': return <Car className="w-5 h-5" />
      case 'culture': return <Landmark className="w-5 h-5" />
      case 'algebra': return <FunctionSquare className="w-5 h-5" />
      default: return <Puzzle className="w-5 h-5" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'finance': return 'from-green-500 to-emerald-500'
      case 'measurement': return 'from-blue-500 to-cyan-500'
      case 'shopping': return 'from-purple-500 to-pink-500'
      case 'construction': return 'from-orange-500 to-red-500'
      case 'travel': return 'from-indigo-500 to-blue-500'
      case 'culture': return 'from-yellow-500 to-amber-500'
      case 'algebra': return 'from-purple-600 to-indigo-600'
      default: return 'from-gray-500 to-slate-500'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getScorePercentage = () => {
    return Math.round((score / activity.steps.length) * 100)
  }

  const currentActivityStep = activity.steps[currentStep]
  const progress = ((currentStep + 1) / activity.steps.length) * 100

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <Card className="border-2 border-dashed border-amber-200 hover:border-amber-400 transition-all shadow-sm">
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-amber-50 dark:hover:bg-amber-950 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${getCategoryColor(activity.category)} rounded-lg flex items-center justify-center`}>
                  {getCategoryIcon(activity.category)}
                </div>
                <div className="text-left">
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <span>{language === 'en' ? activity.titleEn : activity.titleAr}</span>
                    <Badge variant="outline" className="text-xs">
                      {activity.steps.length} {language === 'en' ? 'steps' : 'خطوات'}
                    </Badge>
                  </CardTitle>
                  <CardDescription className="flex items-center space-x-4 text-sm">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{activity.estimatedTime} {language === 'en' ? 'min' : 'دقيقة'}</span>
                    </span>
                    <Badge className={getDifficultyColor(activity.difficulty)}>
                      {language === 'en' ? activity.difficulty : 
                        activity.difficulty === 'beginner' ? 'مبتدئ' :
                        activity.difficulty === 'intermediate' ? 'متوسط' : 'متقدم'
                      }
                    </Badge>
                  </CardDescription>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {completed && (
                  <Badge className={`${getScorePercentage() >= 70 ? 'bg-green-500' : 'bg-orange-500'} text-white`}>
                    {getScorePercentage()}%
                  </Badge>
                )}
                {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </div>
            </div>
          </CardHeader>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <CardContent className="pt-0">
            {completed ? (
              <div className="text-center space-y-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Trophy className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    {language === 'en' ? 'Activity Complete!' : 'اكتمل النشاط!'}
                  </h3>
                  <p className={`text-4xl font-bold ${getScorePercentage() >= 70 ? 'text-green-600' : 'text-orange-600'}`}>
                    {getScorePercentage()}%
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 mt-2">
                    {language === 'en' 
                      ? `You completed ${score} out of ${activity.steps.length} steps correctly`
                      : `أكملت ${score} من أصل ${activity.steps.length} خطوات بشكل صحيح`
                    }
                  </p>
                  <div className="flex items-center justify-center space-x-4 mt-4 text-sm text-slate-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{formatTime(timeSpent)}</span>
                    </div>
                  </div>
                </div>
                
                {/* Learning Objectives Review */}
                <Card className="bg-blue-50 dark:bg-blue-950/20">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center space-x-2">
                      <Target className="w-5 h-5" />
                      <span>{language === 'en' ? 'What You Learned' : 'ما تعلمته'}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {activity.learningObjectives.map((objective, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{language === 'en' ? objective.en : objective.ar}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <div className="flex justify-center space-x-4">
                  <Button onClick={resetActivity} variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    {language === 'en' ? 'Try Again' : 'حاول مرة أخرى'}
                  </Button>
                  <Button onClick={() => setIsOpen(false)}>
                    {language === 'en' ? 'Close' : 'إغلاق'}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Activity Overview */}
                <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold mb-3 flex items-center space-x-2">
                          <BookOpen className="w-5 h-5" />
                          <span>{language === 'en' ? 'Description' : 'الوصف'}</span>
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {language === 'en' ? activity.descriptionEn : activity.descriptionAr}
                        </p>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-3 flex items-center space-x-2">
                          <Users className="w-5 h-5" />
                          <span>{language === 'en' ? 'Materials Needed' : 'المواد المطلوبة'}</span>
                        </h3>
                        <div className="grid grid-cols-2 gap-2">
                          {activity.materials.map((material, index) => {
                            const IconComponent = getIconComponent(material.icon)
                            return (
                              <div key={index} className="flex items-center space-x-2 text-sm">
                                <IconComponent className="w-4 h-4 text-slate-500" />
                                <span>{language === 'en' ? material.nameEn : material.nameAr}</span>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">
                      {language === 'en' ? 'Progress' : 'التقدم'}
                    </span>
                    <span className="font-medium">
                      {currentStep + 1} / {activity.steps.length}
                    </span>
                  </div>
                  <Progress value={progress} className="h-3" />
                </div>

                {/* Current Step */}
                <Card className="border-l-4 border-l-blue-500">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline">
                        {language === 'en' ? 'Step' : 'خطوة'} {currentStep + 1}
                      </Badge>
                      <div className="flex items-center space-x-2 text-sm text-slate-500">
                        <Clock className="w-4 h-4" />
                        <span>{formatTime(timeSpent)}</span>
                      </div>
                    </div>
                    
                    <CardTitle className="text-xl">
                      {language === 'en' ? currentActivityStep.titleEn : currentActivityStep.titleAr}
                    </CardTitle>
                    
                    <CardDescription className="text-base">
                      {language === 'en' ? currentActivityStep.descriptionEn : currentActivityStep.descriptionAr}
                    </CardDescription>
                    
                    <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded mt-3">
                      <div className="flex items-center space-x-2 mb-2">
                        <MapPin className="w-4 h-4 text-amber-600" />
                        <strong className="text-amber-800 dark:text-amber-300">
                          {language === 'en' ? 'UAE Context:' : 'السياق الإماراتي:'}
                        </strong>
                      </div>
                      <p className="text-sm text-amber-700 dark:text-amber-300">
                        {language === 'en' ? currentActivityStep.uaeContextEn : currentActivityStep.uaeContextAr}
                      </p>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <Tabs defaultValue="activity" className="w-full">
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="activity">
                          {language === 'en' ? 'Activity' : 'النشاط'}
                        </TabsTrigger>
                        <TabsTrigger value="workspace">
                          {language === 'en' ? 'Workspace' : 'مساحة العمل'}
                        </TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="activity" className="space-y-4">
                        {currentActivityStep.type === 'calculation' && (
                          <div className="space-y-4">
                            {currentActivityStep.formula && (
                              <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded">
                                <p className="text-sm font-medium text-blue-800 dark:text-blue-300">
                                  {language === 'en' ? 'Formula:' : 'الصيغة:'} {currentActivityStep.formula}
                                </p>
                              </div>
                            )}
                            <div className="flex space-x-2">
                              <Input
                                type="number"
                                placeholder={language === 'en' ? 'Enter your calculation...' : 'أدخل حسابك...'}
                                value={userAnswers[currentActivityStep.id] || ''}
                                onChange={(e) => setUserAnswers(prev => ({ ...prev, [currentActivityStep.id]: e.target.value }))}
                                disabled={showResults[currentActivityStep.id]}
                                className="flex-1"
                              />
                              {currentActivityStep.unit && (
                                <span className="flex items-center px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded text-sm">
                                  {currentActivityStep.unit}
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {currentActivityStep.type === 'measurement' && (
                          <div className="space-y-4">
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                              {language === 'en' 
                                ? 'Use your ruler or measuring tool to find the answer.'
                                : 'استخدم المسطرة أو أداة القياس للعثور على الإجابة.'
                              }
                            </p>
                            <div className="flex space-x-2">
                              <Input
                                type="number"
                                placeholder={language === 'en' ? 'Enter measurement...' : 'أدخل القياس...'}
                                value={userAnswers[currentActivityStep.id] || ''}
                                onChange={(e) => setUserAnswers(prev => ({ ...prev, [currentActivityStep.id]: e.target.value }))}
                                disabled={showResults[currentActivityStep.id]}
                                className="flex-1"
                              />
                              {currentActivityStep.unit && (
                                <span className="flex items-center px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded text-sm">
                                  {currentActivityStep.unit}
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {currentActivityStep.type === 'estimation' && (
                          <div className="space-y-4">
                            <div className="bg-yellow-50 dark:bg-yellow-950/20 p-3 rounded">
                              <p className="text-sm text-yellow-800 dark:text-yellow-300">
                                {language === 'en' 
                                  ? `Make your best estimate! You have ±${currentActivityStep.tolerance}% tolerance.`
                                  : `قم بأفضل تقدير لك! لديك مجال خطأ ±${currentActivityStep.tolerance}%.`
                                }
                              </p>
                            </div>
                            <div className="flex space-x-2">
                              <Input
                                type="number"
                                placeholder={language === 'en' ? 'Enter your estimate...' : 'أدخل تقديرك...'}
                                value={userAnswers[currentActivityStep.id] || ''}
                                onChange={(e) => setUserAnswers(prev => ({ ...prev, [currentActivityStep.id]: e.target.value }))}
                                disabled={showResults[currentActivityStep.id]}
                                className="flex-1"
                              />
                              {currentActivityStep.unit && (
                                <span className="flex items-center px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded text-sm">
                                  {currentActivityStep.unit}
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {currentActivityStep.type === 'select' && currentActivityStep.options && (
                          <div className="space-y-3">
                            {currentActivityStep.options.map((option) => {
                              const isSelected = userAnswers[currentActivityStep.id] === option.value
                              const showResult = showResults[currentActivityStep.id]
                              const isCorrect = option.value === currentActivityStep.correctAnswer?.toString()

                              return (
                                <button
                                  key={option.value}
                                  onClick={() => !showResult && handleStepAnswer(currentActivityStep.id, option.value)}
                                  disabled={showResult}
                                  className={`w-full text-left p-4 rounded-lg border transition-all ${
                                    isSelected
                                      ? showResult
                                        ? isCorrect
                                          ? 'border-green-500 bg-green-50 dark:bg-green-950'
                                          : 'border-red-500 bg-red-50 dark:bg-red-950'
                                        : 'border-blue-500 bg-blue-50 dark:bg-blue-950'
                                      : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950'
                                  } ${showResult ? 'cursor-default' : 'cursor-pointer'}`}
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="font-medium">
                                      {language === 'en' ? option.labelEn : option.labelAr}
                                    </span>
                                    {showResult && isSelected && (
                                      isCorrect ? (
                                        <CheckCircle className="w-5 h-5 text-green-600" />
                                      ) : (
                                        <XCircle className="w-5 h-5 text-red-600" />
                                      )
                                    )}
                                  </div>
                                </button>
                              )
                            })}
                          </div>
                        )}

                        <div className="flex space-x-3">
                          <Button
                            onClick={() => handleStepAnswer(currentActivityStep.id, userAnswers[currentActivityStep.id] || '')}
                            disabled={!userAnswers[currentActivityStep.id] || showResults[currentActivityStep.id]}
                            className="flex-1"
                          >
                            {language === 'en' ? 'Submit Answer' : 'إرسال الإجابة'}
                          </Button>
                          
                          {currentActivityStep.hintEn && (
                            <Button
                              onClick={() => setShowHints(prev => ({ 
                                ...prev, 
                                [currentActivityStep.id]: !prev[currentActivityStep.id] 
                              }))}
                              variant="outline"
                              className="flex items-center space-x-1"
                            >
                              <Lightbulb className="w-4 h-4" />
                              <span>{language === 'en' ? 'Hint' : 'تلميح'}</span>
                            </Button>
                          )}
                        </div>

                        {showHints[currentActivityStep.id] && currentActivityStep.hintEn && (
                          <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded border border-blue-200">
                            <p className="text-sm text-blue-800 dark:text-blue-300">
                              {language === 'en' ? currentActivityStep.hintEn : currentActivityStep.hintAr}
                            </p>
                          </div>
                        )}

                        {showResults[currentActivityStep.id] && (
                          <div className={`p-4 rounded-lg border ${
                            userAnswers[currentActivityStep.id] === currentActivityStep.correctAnswer?.toString() ||
                            (currentActivityStep.type === 'estimation' && currentActivityStep.tolerance && 
                             Math.abs(parseFloat(userAnswers[currentActivityStep.id] || '0') - parseFloat(currentActivityStep.correctAnswer?.toString() || '0')) <= 
                             parseFloat(currentActivityStep.correctAnswer?.toString() || '0') * (currentActivityStep.tolerance / 100))
                              ? 'bg-green-50 dark:bg-green-950/20 border-green-200'
                              : 'bg-red-50 dark:bg-red-950/20 border-red-200'
                          }`}>
                            <div className="flex items-start space-x-3">
                              {userAnswers[currentActivityStep.id] === currentActivityStep.correctAnswer?.toString() ||
                               (currentActivityStep.type === 'estimation' && currentActivityStep.tolerance && 
                                Math.abs(parseFloat(userAnswers[currentActivityStep.id] || '0') - parseFloat(currentActivityStep.correctAnswer?.toString() || '0')) <= 
                                parseFloat(currentActivityStep.correctAnswer?.toString() || '0') * (currentActivityStep.tolerance / 100)) ? (
                                <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
                              ) : (
                                <XCircle className="w-6 h-6 text-red-600 mt-1" />
                              )}
                              <div className="flex-1">
                                <h4 className="font-semibold mb-2">
                                  {userAnswers[currentActivityStep.id] === currentActivityStep.correctAnswer?.toString() ||
                                   (currentActivityStep.type === 'estimation' && currentActivityStep.tolerance && 
                                    Math.abs(parseFloat(userAnswers[currentActivityStep.id] || '0') - parseFloat(currentActivityStep.correctAnswer?.toString() || '0')) <= 
                                    parseFloat(currentActivityStep.correctAnswer?.toString() || '0') * (currentActivityStep.tolerance / 100))
                                    ? language === 'en' ? 'Excellent!' : 'ممتاز!'
                                    : language === 'en' ? 'Let\'s review' : 'لنراجع'
                                  }
                                </h4>
                                {currentActivityStep.type === 'estimation' ? (
                                  <p className="text-sm">
                                    {language === 'en' 
                                      ? `Your estimate: ${userAnswers[currentActivityStep.id]} ${currentActivityStep.unit}. Acceptable range: ${parseFloat(currentActivityStep.correctAnswer?.toString() || '0') * (1 - currentActivityStep.tolerance / 100).toFixed(1)} to ${parseFloat(currentActivityStep.correctAnswer?.toString() || '0') * (1 + currentActivityStep.tolerance / 100).toFixed(1)} ${currentActivityStep.unit}`
                                      : `تقديرك: ${userAnswers[currentActivityStep.id]} ${currentActivityStep.unit}. النطاق المقبول: ${parseFloat(currentActivityStep.correctAnswer?.toString() || '0') * (1 - currentActivityStep.tolerance / 100).toFixed(1)} إلى ${parseFloat(currentActivityStep.correctAnswer?.toString() || '0') * (1 + currentActivityStep.tolerance / 100).toFixed(1)} ${currentActivityStep.unit}`
                                    }
                                  </p>
                                ) : (
                                  <p className="text-sm">
                                    {language === 'en' 
                                      ? `Correct answer: ${currentActivityStep.correctAnswer} ${currentActivityStep.unit || ''}`
                                      : `الإجابة الصحيحة: ${currentActivityStep.correctAnswer} ${currentActivityStep.unit || ''}`
                                    }
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        {showResults[currentActivityStep.id] && (
                          <Button onClick={handleNextStep} className="w-full">
                            {language === 'en' 
                              ? (currentStep < activity.steps.length - 1 ? 'Next Step' : 'Complete Activity')
                              : (currentStep < activity.steps.length - 1 ? 'الخطوة التالية' : 'إكمال النشاط')
                            }
                          </Button>
                        )}
                      </TabsContent>
                      
                      <TabsContent value="workspace" className="space-y-4">
                        <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg border-2 border-dashed border-gray-300">
                          <div className="space-y-6">
                            <div className="flex items-center justify-between">
                              <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400">
                                {language === 'en' ? 'Your Workspace' : 'مساحة عملك'}
                              </h3>
                              <div className="flex space-x-2">
                                <Button variant="outline" size="sm">
                                  <Camera className="w-4 h-4 mr-2" />
                                  {language === 'en' ? 'Photo' : 'صورة'}
                                </Button>
                                <Button variant="outline" size="sm">
                                  <Download className="w-4 h-4 mr-2" />
                                  {language === 'en' ? 'Save' : 'حفظ'}
                                </Button>
                              </div>
                            </div>
                            
                            {/* Notes Area */}
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                {language === 'en' ? 'Notes & Observations' : 'الملاحظات والمراقبات'}
                              </label>
                              <textarea
                                placeholder={language === 'en' 
                                  ? 'Write your notes, calculations, or observations here...'
                                  : 'اكتب ملاحظاتك أو حساباتك أو ملاحظاتك هنا...'
                                }
                                value={workspaceNotes}
                                onChange={(e) => setWorkspaceNotes(e.target.value)}
                                className="w-full h-32 p-3 border border-gray-300 rounded resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                            
                            {/* Tools Section */}
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                                {language === 'en' ? 'Math Tools' : 'أدوات الرياضيات'}
                              </label>
                              <div className="flex flex-wrap justify-center gap-3">
                                <Button 
                                  onClick={() => setShowCalculator(!showCalculator)}
                                  variant={showCalculator ? "default" : "outline"} 
                                  size="sm"
                                  className="flex items-center space-x-2"
                                >
                                  <Calculator className="w-4 h-4" />
                                  <span>{language === 'en' ? 'Calculator' : 'آلة حاسبة'}</span>
                                </Button>
                                <Button 
                                  onClick={() => setShowRuler(!showRuler)}
                                  variant={showRuler ? "default" : "outline"} 
                                  size="sm"
                                  className="flex items-center space-x-2"
                                >
                                  <Ruler className="w-4 h-4" />
                                  <span>{language === 'en' ? 'Ruler' : 'مسطرة'}</span>
                                </Button>
                                <Button 
                                  onClick={() => setShowProtractor(!showProtractor)}
                                  variant={showProtractor ? "default" : "outline"} 
                                  size="sm"
                                  className="flex items-center space-x-2"
                                >
                                  <Scale className="w-4 h-4" />
                                  <span>{language === 'en' ? 'Protractor' : 'منقلة'}</span>
                                </Button>
                                {activity.category === 'algebra' && (
                                  <>
                                    <Button 
                                      onClick={() => setShowCalculator(!showCalculator)}
                                      variant={showCalculator ? "default" : "outline"} 
                                      size="sm"
                                      className="flex items-center space-x-2"
                                    >
                                      <FunctionSquare className="w-4 h-4" />
                                      <span>{language === 'en' ? 'Algebra Tools' : 'أدوات الجبر'}</span>
                                    </Button>
                                  </>
                                )}
                              </div>
                            </div>

                            {/* Calculator Tool */}
                            {showCalculator && (
                              <Card className="border-2 border-blue-200 bg-white dark:bg-gray-800">
                                <CardHeader className="pb-3">
                                  <CardTitle className="text-lg flex items-center space-x-2">
                                    <Calculator className="w-5 h-5 text-blue-600" />
                                    <span>{language === 'en' ? 'Calculator' : 'آلة حاسبة'}</span>
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                  <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded">
                                    <Input
                                      value={calculatorInput}
                                      onChange={(e) => setCalculatorInput(e.target.value)}
                                      onKeyPress={handleCalculatorKeyPress}
                                      placeholder={language === 'en' ? 'Enter calculation...' : 'أدخل الحساب...'}
                                      className="text-lg font-mono"
                                    />
                                    {calculatorResult && (
                                      <div className="mt-2 p-2 bg-green-100 dark:bg-green-900 rounded text-green-800 dark:text-green-200 font-mono">
                                        {language === 'en' ? 'Result: ' : 'النتيجة: '}{calculatorResult}
                                      </div>
                                    )}
                                  </div>
                                  
                                  {/* Calculator Buttons */}
                                  <div className="grid grid-cols-4 gap-2">
                                    {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+'].map((btn) => (
                                      <Button
                                        key={btn}
                                        onClick={() => btn === '=' ? calculateResult() : handleCalculatorInput(btn)}
                                        variant={btn === '=' ? "default" : "outline"}
                                        size="sm"
                                        className="h-12 text-lg"
                                      >
                                        {btn}
                                      </Button>
                                    ))}
                                  </div>
                                  
                                  <div className="flex space-x-2">
                                    <Button onClick={clearCalculator} variant="outline" size="sm" className="flex-1">
                                      {language === 'en' ? 'Clear' : 'مسح'}
                                    </Button>
                                    <Button onClick={calculateResult} variant="default" size="sm" className="flex-1">
                                      {language === 'en' ? 'Calculate' : 'احسب'}
                                    </Button>
                                  </div>
                                </CardContent>
                              </Card>
                            )}

                            {/* Ruler Tool */}
                            {showRuler && (
                              <Card className="border-2 border-green-200 bg-white dark:bg-gray-800">
                                <CardHeader className="pb-3">
                                  <CardTitle className="text-lg flex items-center space-x-2">
                                    <Ruler className="w-5 h-5 text-green-600" />
                                    <span>{language === 'en' ? 'Ruler' : 'مسطرة'}</span>
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                                    {/* Visual Ruler */}
                                    <div className="relative h-16 bg-white border-2 border-gray-300 rounded">
                                      <div className="absolute inset-0 flex">
                                        {[...Array(31)].map((_, i) => (
                                          <div key={i} className="flex-1 border-r border-gray-300 relative">
                                            {i % 5 === 0 && (
                                              <span className="absolute -top-5 left-1/2 transform -translate-x-1/2 text-xs text-gray-600">
                                                {i}
                                              </span>
                                            )}
                                            {i % 5 === 0 ? (
                                              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-px h-4 bg-gray-600"></div>
                                            ) : (
                                              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-px h-2 bg-gray-400"></div>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                    <p className="text-center text-sm text-gray-600 mt-2">
                                      {language === 'en' ? '30 cm Ruler' : 'مسطرة 30 سم'}
                                    </p>
                                  </div>
                                  
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        {language === 'en' ? 'Measure (cm)' : 'القياس (سم)'}
                                      </label>
                                      <Input 
                                        type="number" 
                                        placeholder="0" 
                                        value={rulerCm}
                                        onChange={(e) => setRulerCm(e.target.value)}
                                        className="text-center" 
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        {language === 'en' ? 'Convert to inches' : 'التحويل إلى بوصة'}
                                      </label>
                                      <Input 
                                        type="number" 
                                        placeholder="0" 
                                        value={rulerCm ? cmToInches(parseFloat(rulerCm)).toFixed(2) : ''}
                                        readOnly 
                                        className="text-center bg-gray-100 dark:bg-gray-700" 
                                      />
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            )}

                            {/* Protractor Tool */}
                            {showProtractor && (
                              <Card className="border-2 border-purple-200 bg-white dark:bg-gray-800">
                                <CardHeader className="pb-3">
                                  <CardTitle className="text-lg flex items-center space-x-2">
                                    <Scale className="w-5 h-5 text-purple-600" />
                                    <span>{language === 'en' ? 'Protractor' : 'منقلة'}</span>
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                                    {/* Visual Protractor */}
                                    <div className="relative w-64 h-32 mx-auto">
                                      <div className="absolute inset-0 border-2 border-gray-400 rounded-t-full"></div>
                                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-px h-16 bg-gray-600"></div>
                                      
                                      {/* Degree markings */}
                                      {[...Array(19)].map((_, i) => {
                                        const angle = i * 10;
                                        const radians = (angle * Math.PI) / 180;
                                        const x = 50 + 40 * Math.sin(radians);
                                        const y = 50 - 40 * Math.cos(radians);
                                        
                                        return (
                                          <div
                                            key={i}
                                            className="absolute w-px h-2 bg-gray-400 origin-bottom"
                                            style={{
                                              left: `${x}%`,
                                              top: `${y}%`,
                                              transform: `translate(-50%, -50%) rotate(${angle}deg)`
                                            }}
                                          >
                                            {angle % 30 === 0 && (
                                              <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-xs text-gray-600 whitespace-nowrap">
                                                {angle}°
                                              </span>
                                            )}
                                          </div>
                                        );
                                      })}
                                    </div>
                                    <p className="text-center text-sm text-gray-600 mt-4">
                                      {language === 'en' ? '180° Protractor' : 'منقلة 180°'}
                                    </p>
                                  </div>
                                  
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        {language === 'en' ? 'Angle (degrees)' : 'الزاوية (درجات)'}
                                      </label>
                                      <Input 
                                        type="number" 
                                        placeholder="0" 
                                        max="180"
                                        value={protractorAngle}
                                        onChange={(e) => setProtractorAngle(e.target.value)}
                                        className="text-center" 
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        {language === 'en' ? 'Angle Type' : 'نوع الزاوية'}
                                      </label>
                                      <Input 
                                        type="text" 
                                        value={protractorAngle ? getAngleType(parseFloat(protractorAngle)) : ''}
                                        readOnly 
                                        className="text-center bg-gray-100 dark:bg-gray-700" 
                                      />
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            )}
                          </div>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>

                {/* Navigation */}
                <div className="flex justify-between">
                  <Button
                    onClick={handlePreviousStep}
                    disabled={currentStep === 0}
                    variant="outline"
                  >
                    {language === 'en' ? 'Previous' : 'السابق'}
                  </Button>
                  
                  {showResults[currentActivityStep.id] ? (
                    <Button onClick={handleNextStep}>
                      {language === 'en' 
                        ? (currentStep < activity.steps.length - 1 ? 'Next Step' : 'Complete Activity')
                        : (currentStep < activity.steps.length - 1 ? 'الخطوة التالية' : 'إكمال النشاط')
                      }
                    </Button>
                  ) : (
                    <div className="text-sm text-slate-500">
                      {language === 'en' ? 'Complete the step to continue' : 'أكمل الخطوة للمتابعة'}
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  )
}