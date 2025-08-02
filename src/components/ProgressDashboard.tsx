'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useLanguage } from '@/contexts/LanguageContext'
import { 
  TrendingUp, 
  Clock, 
  Award, 
  Target, 
  BookOpen, 
  Calculator,
  CheckCircle,
  BarChart3,
  PieChart,
  Calendar,
  Trophy
} from 'lucide-react'

interface ProgressData {
  overallProgress: number
  completedLessons: number
  totalLessons: number
  completedExercises: number
  totalExercises: number
  averageScore: number
  timeSpent: number
  streak: number
  lastActivity: string
}

interface TopicProgress {
  id: string
  titleEn: string
  titleAr: string
  progress: number
  completedLessons: number
  totalLessons: number
  timeSpent: number
  averageScore: number
}

interface Achievement {
  id: string
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  icon: string
  unlocked: boolean
  unlockedAt?: string
}

interface WeeklyActivity {
  day: string
  minutes: number
  exercises: number
}

export default function ProgressDashboard() {
  const { language, isRTL, t } = useLanguage()
  const [progressData, setProgressData] = useState<ProgressData | null>(null)
  const [topicProgress, setTopicProgress] = useState<TopicProgress[]>([])
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [weeklyActivity, setWeeklyActivity] = useState<WeeklyActivity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching progress data
    const fetchProgressData = () => {
      // Mock data - in a real app, this would come from an API
      const mockProgressData: ProgressData = {
        overallProgress: 42,
        completedLessons: 8,
        totalLessons: 19,
        completedExercises: 45,
        totalExercises: 67,
        averageScore: 78,
        timeSpent: 1250, // minutes
        streak: 7,
        lastActivity: new Date().toISOString()
      }

      const mockTopicProgress: TopicProgress[] = [
        {
          id: '1',
          titleEn: 'Number Systems',
          titleAr: 'أنظمة الأعداد',
          progress: 75,
          completedLessons: 6,
          totalLessons: 8,
          timeSpent: 320,
          averageScore: 85
        },
        {
          id: '2',
          titleEn: 'Algebra',
          titleAr: 'الجبر',
          progress: 60,
          completedLessons: 6,
          totalLessons: 10,
          timeSpent: 280,
          averageScore: 72
        },
        {
          id: '3',
          titleEn: 'Geometry',
          titleAr: 'الهندسة',
          progress: 40,
          completedLessons: 5,
          totalLessons: 12,
          timeSpent: 210,
          averageScore: 68
        },
        {
          id: '4',
          titleEn: 'Statistics & Probability',
          titleAr: 'الإحصاء والاحتمالات',
          progress: 20,
          completedLessons: 1,
          totalLessons: 6,
          timeSpent: 90,
          averageScore: 75
        },
        {
          id: '5',
          titleEn: 'Ratios & Proportions',
          titleAr: 'النسب والتناسب',
          progress: 0,
          completedLessons: 0,
          totalLessons: 7,
          timeSpent: 0,
          averageScore: 0
        },
        {
          id: '6',
          titleEn: 'Measurement',
          titleAr: 'القياس',
          progress: 0,
          completedLessons: 0,
          totalLessons: 5,
          timeSpent: 0,
          averageScore: 0
        }
      ]

      const mockAchievements: Achievement[] = [
        {
          id: '1',
          titleEn: 'First Steps',
          titleAr: 'الخطوات الأولى',
          descriptionEn: 'Complete your first lesson',
          descriptionAr: 'أكمل درسك الأول',
          icon: '🎯',
          unlocked: true,
          unlockedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: '2',
          titleEn: 'Exercise Master',
          titleAr: 'خبير التمارين',
          descriptionEn: 'Complete 25 exercises',
          descriptionAr: 'أكمل 25 تمرينًا',
          icon: '💪',
          unlocked: true,
          unlockedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: '3',
          titleEn: 'Week Warrior',
          titleAr: 'محارب الأسبوع',
          descriptionEn: 'Study for 7 consecutive days',
          descriptionAr: 'ادرس لمدة 7 أيام متتالية',
          icon: '🔥',
          unlocked: true,
          unlockedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: '4',
          titleEn: 'High Scorer',
          titleAr: 'الحاصل على درجات عالية',
          descriptionEn: 'Achieve an average score of 80% or higher',
          descriptionAr: 'احصل على متوسط درجات 80% أو أعلى',
          icon: '⭐',
          unlocked: false
        },
        {
          id: '5',
          titleEn: 'Topic Explorer',
          titleAr: 'مستكشف المواضيع',
          descriptionEn: 'Complete lessons in 3 different topics',
          descriptionAr: 'أكمل دروسًا في 3 مواضيع مختلفة',
          icon: '🗺️',
          unlocked: false
        }
      ]

      const mockWeeklyActivity: WeeklyActivity[] = [
        { day: 'Mon', minutes: 45, exercises: 8 },
        { day: 'Tue', minutes: 30, exercises: 5 },
        { day: 'Wed', minutes: 60, exercises: 12 },
        { day: 'Thu', minutes: 25, exercises: 4 },
        { day: 'Fri', minutes: 40, exercises: 7 },
        { day: 'Sat', minutes: 55, exercises: 9 },
        { day: 'Sun', minutes: 35, exercises: 6 }
      ]

      setProgressData(mockProgressData)
      setTopicProgress(mockTopicProgress)
      setAchievements(mockAchievements)
      setWeeklyActivity(mockWeeklyActivity)
      setLoading(false)
    }

    fetchProgressData()
  }, [])

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) {
      return language === 'en' ? `${hours}h ${mins}m` : `${hours}س ${mins}د`
    }
    return language === 'en' ? `${mins}m` : `${mins}د`
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString(language === 'en' ? 'en-US' : 'ar-AE', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 dark:text-green-400'
    if (score >= 60) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!progressData) {
    return (
      <div className="text-center py-8">
        <p className="text-slate-600 dark:text-slate-400">
          {language === 'en' ? 'No progress data available' : 'لا توجد بيانات تقدم متاحة'}
        </p>
      </div>
    )
  }

  return (
    <div className={`max-w-6xl mx-auto p-6 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
              {language === 'en' ? 'Progress Dashboard' : 'لوحة التقدم'}
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              {language === 'en' ? 'Track your learning journey and achievements' : 'تتبع رحلة التعلم وإنجازاتك'}
            </p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview" className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4" />
            <span>{language === 'en' ? 'Overview' : 'نظرة عامة'}</span>
          </TabsTrigger>
          <TabsTrigger value="topics" className="flex items-center space-x-2">
            <BookOpen className="w-4 h-4" />
            <span>{language === 'en' ? 'Topics' : 'المواضيع'}</span>
          </TabsTrigger>
          <TabsTrigger value="achievements" className="flex items-center space-x-2">
            <Trophy className="w-4 h-4" />
            <span>{language === 'en' ? 'Achievements' : 'الإنجازات'}</span>
          </TabsTrigger>
          <TabsTrigger value="activity" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>{language === 'en' ? 'Activity' : 'النشاط'}</span>
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Overall Progress Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-5 h-5" />
                <span>{language === 'en' ? 'Overall Progress' : 'التقدم العام'}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {language === 'en' ? 'Course Completion' : 'إكمال الدورة'}
                  </span>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {progressData.overallProgress}%
                  </span>
                </div>
                <Progress value={progressData.overallProgress} className="h-3" />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {progressData.completedLessons}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {language === 'en' ? 'Lessons' : 'دروس'}
                  </div>
                </div>
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {progressData.completedExercises}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {language === 'en' ? 'Exercises' : 'تمارين'}
                  </div>
                </div>
                <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <div className={`text-2xl font-bold ${getScoreColor(progressData.averageScore)}`}>
                    {progressData.averageScore}%
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {language === 'en' ? 'Avg Score' : 'متوسط الدرجات'}
                  </div>
                </div>
                <div className="text-center p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                    {progressData.streak}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {language === 'en' ? 'Day Streak' : 'أيام متتالية'}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
                  <Clock className="w-4 h-4" />
                  <span>{formatTime(progressData.timeSpent)} {language === 'en' ? 'studied' : 'دراسة'}</span>
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {language === 'en' ? 'Last activity:' : 'آخر نشاط:'} {formatDate(progressData.lastActivity)}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Topics Tab */}
        <TabsContent value="topics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topicProgress.map((topic) => (
              <Card key={topic.id}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">
                    {topic[`title${language === 'en' ? 'En' : 'Ar'}` as keyof TopicProgress]}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {language === 'en' ? 'Progress' : 'التقدم'}
                      </span>
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {topic.progress}%
                      </span>
                    </div>
                    <Progress value={topic.progress} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <div className="text-slate-600 dark:text-slate-400">
                        {language === 'en' ? 'Lessons' : 'الدروس'}
                      </div>
                      <div className="font-medium">
                        {topic.completedLessons}/{topic.totalLessons}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-600 dark:text-slate-400">
                        {language === 'en' ? 'Time' : 'الوقت'}
                      </div>
                      <div className="font-medium">
                        {formatTime(topic.timeSpent)}
                      </div>
                    </div>
                  </div>

                  {topic.averageScore > 0 && (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          {language === 'en' ? 'Average Score' : 'متوسط الدرجات'}
                        </span>
                        <span className={`text-sm font-medium ${getScoreColor(topic.averageScore)}`}>
                          {topic.averageScore}%
                        </span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <Card key={achievement.id} className={`transition-all duration-300 ${
                achievement.unlocked 
                  ? 'border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20' 
                  : 'opacity-50'
              }`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="text-3xl">{achievement.icon}</div>
                    {achievement.unlocked && (
                      <CheckCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                    )}
                  </div>
                  <CardTitle className="text-lg">
                    {achievement[`title${language === 'en' ? 'En' : 'Ar'}` as keyof Achievement]}
                  </CardTitle>
                  <CardDescription>
                    {achievement[`description${language === 'en' ? 'En' : 'Ar'}` as keyof Achievement]}
                  </CardDescription>
                </CardHeader>
                {achievement.unlocked && achievement.unlockedAt && (
                  <CardContent className="pt-0">
                    <div className="text-xs text-yellow-600 dark:text-yellow-400">
                      {language === 'en' ? 'Unlocked on:' : 'تم فتحه في:'} {formatDate(achievement.unlockedAt)}
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weekly Activity Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <PieChart className="w-5 h-5" />
                  <span>{language === 'en' ? 'Weekly Activity' : 'نشاط الأسبوع'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyActivity.map((day, index) => (
                    <div key={day.day} className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {day.day}
                      </span>
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${(day.minutes / 60) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-slate-600 dark:text-slate-400 w-12">
                            {day.minutes}m
                          </span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {day.exercises} {language === 'en' ? 'ex' : 'تمرين'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Study Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>{language === 'en' ? 'Study Statistics' : 'إحصائيات الدراسة'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      {Math.round(progressData.timeSpent / 60)}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      {language === 'en' ? 'Hours Studied' : 'ساعات الدراسة'}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-xl font-bold text-green-600 dark:text-green-400">
                      {progressData.completedExercises}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      {language === 'en' ? 'Exercises Done' : 'تمارين مكتملة'}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {language === 'en' ? 'Daily Average' : 'المتوسط اليومي'}
                    </span>
                    <span className="text-sm font-medium">
                      {Math.round(progressData.timeSpent / 7)} {language === 'en' ? 'min/day' : 'دقيقة/يوم'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {language === 'en' ? 'Exercise Rate' : 'معدل التمارين'}
                    </span>
                    <span className="text-sm font-medium">
                      {Math.round(progressData.completedExercises / (progressData.timeSpent / 60))} {language === 'en' ? 'ex/hour' : 'تمرين/ساعة'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {language === 'en' ? 'Completion Rate' : 'معدل الإكمال'}
                    </span>
                    <span className="text-sm font-medium">
                      {Math.round((progressData.completedLessons / progressData.totalLessons) * 100)}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}