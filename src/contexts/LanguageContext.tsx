'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'en' | 'ar'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  isRTL: boolean
  t: (key: string) => string
  getMathTerm: (term: string) => string
  getOperation: (operation: string) => string
  getStep: (step: string) => string
  getDifficulty: (level: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  en: {
    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.submit': 'Submit',
    'common.tryAgain': 'Try Again',
    'common.continue': 'Continue',
    
    // Navigation
    'nav.home': 'Home',
    'nav.profile': 'Profile',
    'nav.progress': 'Progress',
    'nav.achievements': 'Achievements',
    
    // Topics
    'topics.title': 'Learning Topics',
    'topics.lessons': 'lessons',
    'topics.progress': 'Progress',
    'topics.duration': 'Duration',
    'topics.difficulty': 'Difficulty',
    
    // Lessons
    'lessons.objectives': 'Learning Objectives',
    'lessons.concepts': 'Key Concepts',
    'lessons.exercises': 'Exercises',
    'lessons.start': 'Start Lesson',
    'lessons.completed': 'Completed',
    
    // Exercises
    'exercises.question': 'Question',
    'exercises.answer': 'Your Answer',
    'exercises.check': 'Check Answer',
    'exercises.correct': 'Correct!',
    'exercises.incorrect': 'Incorrect',
    'exercises.explanation': 'Explanation',
    'exercises.next': 'Next Question',
    'exercises.previous': 'Previous Question',
    'exercises.finish': 'Finish Exercise',
    
    // Progress
    'progress.overall': 'Overall Progress',
    'progress.completed': 'Completed',
    'progress.inProgress': 'In Progress',
    'progress.notStarted': 'Not Started',
    'progress.timeSpent': 'Time Spent',
    'progress.score': 'Score',
    
    // Achievements
    'achievements.title': 'Achievements',
    'achievements.unlocked': 'Unlocked',
    'achievements.locked': 'Locked',
    'achievements.points': 'Points',
    
    // Messages
    'messages.welcome': 'Welcome to Math Learning Hub',
    'messages.success': 'Success!',
    'messages.error': 'Error',
    'messages.congratulations': 'Congratulations!',
    
    // UAE Context
    'uae.example': 'UAE Example',
    'uae.application': 'Real-world Application in UAE',
    'uae.examples': 'UAE Examples',
    'uae.aiSolver': 'AI Math Solver',
    'uae.applications': 'UAE Real-World Applications',
    'uae.discover': 'Discover how mathematics is used in everyday life across the United Arab Emirates',
    'uae.filterByTopic': 'Filter by Topic',
    'uae.selectTopic': 'Select Topic',
    'uae.allTopics': 'All Topics',
    'uae.scenario': 'Scenario',
    'uae.question': 'Question',
    'uae.solution': 'Solution',
    'uae.realWorldConnection': 'Real-World Connection',
    'uae.aiSolverDescription': 'Get step-by-step solutions to your math problems with AI assistance tailored for UAE context',
    'uae.selectDifficulty': 'Select Difficulty',
    'uae.enterQuestion': 'Enter your math question',
    'uae.generating': 'Generating Solution...',
    'uae.solve': 'Solve with AI',
    'uae.steps': 'Solution Steps',
    'uae.explanation': 'Explanation',
    'uae.answer': 'Answer',
    
    // Mathematical Terminology
    'math.terms.integers': 'Integers',
    'math.terms.fractions': 'Fractions',
    'math.terms.decimals': 'Decimals',
    'math.terms.percentages': 'Percentages',
    'math.terms.algebra': 'Algebra',
    'math.terms.equations': 'Equations',
    'math.terms.variables': 'Variables',
    'math.terms.geometry': 'Geometry',
    'math.terms.area': 'Area',
    'math.terms.perimeter': 'Perimeter',
    'math.terms.volume': 'Volume',
    'math.terms.statistics': 'Statistics',
    'math.terms.probability': 'Probability',
    'math.terms.ratio': 'Ratio',
    'math.terms.proportion': 'Proportion',
    'math.terms.coordinates': 'Coordinates',
    'math.terms.angle': 'Angle',
    'math.terms.triangle': 'Triangle',
    'math.terms.circle': 'Circle',
    'math.terms.square': 'Square',
    'math.terms.rectangle': 'Rectangle',
    'math.terms.polygon': 'Polygon',
    
    // Mathematical Operations
    'math.operations.add': 'Add',
    'math.operations.subtract': 'Subtract',
    'math.operations.multiply': 'Multiply',
    'math.operations.divide': 'Divide',
    'math.operations.calculate': 'Calculate',
    'math.operations.solve': 'Solve',
    'math.operations.simplify': 'Simplify',
    'math.operations.evaluate': 'Evaluate',
    'math.operations.convert': 'Convert',
    
    // Mathematical Steps
    'math.steps.analyze': 'Analyze the problem',
    'math.steps.identify': 'Identify the mathematical concepts',
    'math.steps.apply': 'Apply the relevant formulas',
    'math.steps.calculate': 'Calculate step by step',
    'math.steps.verify': 'Verify the solution',
    'math.steps.context': 'Provide real-world context',
    
    // Difficulty Levels
    'difficulty.beginner': 'Beginner',
    'difficulty.intermediate': 'Intermediate',
    'difficulty.advanced': 'Advanced',
    'difficulty.expert': 'Expert',
    
    // Geometry Tools
    'geometry.title': 'Geometry & Measurement',
    'geometry.subtitle': 'Interactive geometric tools',
    'geometry.tools': 'Tools',
    'geometry.shapes': 'Shapes',
    'geometry.transform': 'Transform',
    'geometry.annotations': 'Annotations',
    'geometry.canvas': 'Drawing Canvas',
    'geometry.tutorial': 'Tutorial',
    'geometry.save': 'Save',
    'geometry.export': 'Export',
    'geometry.clear': 'Clear',
    'geometry.select': 'Select',
    'geometry.move': 'Move',
    'geometry.draw': 'Draw',
    'geometry.line': 'Line',
    'geometry.rectangle': 'Rectangle',
    'geometry.circle': 'Circle',
    'geometry.triangle': 'Triangle',
    'geometry.polygon': 'Polygon',
    'geometry.rotation': 'Rotation',
    'geometry.scale': 'Scale',
    'geometry.position': 'Position',
    'geometry.text': 'Text',
    'geometry.equation': 'Equation',
    'geometry.formula': 'Formula',
    'geometry.addAnnotation': 'Add Annotation',
    'geometry.savedWorks': 'Saved Works',
    'geometry.quickActions': 'Quick Actions',
    'geometry.reset': 'Reset',
    'geometry.flipHorizontal': 'Flip H',
    'geometry.flipVertical': 'Flip V',
    'geometry.textContent': 'Text Content',
    'geometry.mathSymbols': 'Math Symbols',
    'geometry.operators': 'Operators',
    'geometry.geometryFormulas': 'Geometry Formulas',
    'geometry.examples': 'Examples',
    'geometry.gettingStarted': 'Getting Started',
    'geometry.drawingShapes': 'Drawing Shapes',
    'geometry.transformations': 'Transformations',
    'geometry.advancedFeatures': 'Advanced Features',
    'geometry.proTip': 'Pro Tip:',
    'geometry.clickAndDrag': 'Click and drag to draw',
    'geometry.coordinates': 'Coordinates'
  },
  ar: {
    // Common
    'common.loading': 'جاري التحميل...',
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.next': 'التالي',
    'common.previous': 'السابق',
    'common.submit': 'إرسال',
    'common.tryAgain': 'حاول مرة أخرى',
    'common.continue': 'استمر',
    
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.profile': 'الملف الشخصي',
    'nav.progress': 'التقدم',
    'nav.achievements': 'الإنجازات',
    
    // Topics
    'topics.title': 'مواضيع التعلم',
    'topics.lessons': 'دروس',
    'topics.progress': 'التقدم',
    'topics.duration': 'المدة',
    'topics.difficulty': 'الصعوبة',
    
    // Lessons
    'lessons.objectives': 'أهداف التعلم',
    'lessons.concepts': 'المفاهيم الرئيسية',
    'lessons.exercises': 'التمارين',
    'lessons.start': 'ابدأ الدرس',
    'lessons.completed': 'مكتمل',
    
    // Exercises
    'exercises.question': 'السؤال',
    'exercises.answer': 'إجابتك',
    'exercises.check': 'تحقق من الإجابة',
    'exercises.correct': 'صحيح!',
    'exercises.incorrect': 'غير صحيح',
    'exercises.explanation': 'الشرح',
    'exercises.next': 'السؤال التالي',
    'exercises.previous': 'السؤال السابق',
    'exercises.finish': 'إنهاء التمرين',
    
    // Progress
    'progress.overall': 'التقدم العام',
    'progress.completed': 'مكتمل',
    'progress.inProgress': 'قيد التقدم',
    'progress.notStarted': 'لم يبدأ',
    'progress.timeSpent': 'الوقت المستغرق',
    'progress.score': 'الدرجة',
    
    // Achievements
    'achievements.title': 'الإنجازات',
    'achievements.unlocked': 'مفتوح',
    'achievements.locked': 'مقفل',
    'achievements.points': 'النقاط',
    
    // Messages
    'messages.welcome': 'مرحبًا بك في مركز تعلم الرياضيات',
    'messages.success': 'نجاح!',
    'messages.error': 'خطأ',
    'messages.congratulations': 'تهانينا!',
    
    // UAE Context
    'uae.example': 'مثال من الإمارات',
    'uae.application': 'تطبيق واقعي في الإمارات',
    'uae.examples': 'أمثلة إماراتية',
    'uae.aiSolver': 'حلال الرياضيات بالذكاء الاصطناعي',
    'uae.applications': 'التطبيقات الواقعية في الإمارات',
    'uae.discover': 'اكتشف كيف تُستخدم الرياضيات في الحياة اليومية في جميع أنحاء دولة الإمارات العربية المتحدة',
    'uae.filterByTopic': 'التصفية حسب الموضوع',
    'uae.selectTopic': 'اختر الموضوع',
    'uae.allTopics': 'جميع المواضيع',
    'uae.scenario': 'السيناريو',
    'uae.question': 'السؤال',
    'uae.solution': 'الحل',
    'uae.realWorldConnection': 'الارتباط بالواقع',
    'uae.aiSolverDescription': 'احصل على حلول خطوة بخطوة لمسائلك الرياضية بمساعدة الذكاء الاصطناعي المخصصة لسياق الإمارات',
    'uae.selectDifficulty': 'اختر مستوى الصعوبة',
    'uae.enterQuestion': 'أدخل سؤالك الرياضي',
    'uae.generating': 'جاري إنشاء الحل...',
    'uae.solve': 'حل بالذكاء الاصطناعي',
    'uae.steps': 'خطوات الحل',
    'uae.explanation': 'الشرح',
    'uae.answer': 'الإجابة',
    
    // Mathematical Terminology (Enhanced Arabic)
    'math.terms.integers': 'الأعداد الصحيحة',
    'math.terms.fractions': 'الكسور',
    'math.terms.decimals': 'الأعداد العشرية',
    'math.terms.percentages': 'النسب المئوية',
    'math.terms.algebra': 'الجبر',
    'math.terms.equations': 'المعادلات',
    'math.terms.variables': 'المتغيرات',
    'math.terms.geometry': 'الهندسة',
    'math.terms.area': 'المساحة',
    'math.terms.perimeter': 'المحيط',
    'math.terms.volume': 'الحجم',
    'math.terms.statistics': 'الإحصاء',
    'math.terms.probability': 'الاحتمالات',
    'math.terms.ratio': 'النسبة',
    'math.terms.proportion': 'التناسب',
    'math.terms.coordinates': 'الإحداثيات',
    'math.terms.angle': 'الزاوية',
    'math.terms.triangle': 'المثلث',
    'math.terms.circle': 'الدائرة',
    'math.terms.square': 'المربع',
    'math.terms.rectangle': 'المستطيل',
    'math.terms.polygon': 'المضلع',
    
    // Mathematical Operations (Enhanced Arabic)
    'math.operations.add': 'جمع',
    'math.operations.subtract': 'طرح',
    'math.operations.multiply': 'ضرب',
    'math.operations.divide': 'قسمة',
    'math.operations.calculate': 'احسب',
    'math.operations.solve': 'حل',
    'math.operations.simplify': 'بسط',
    'math.operations.evaluate': 'قيم',
    'math.operations.convert': 'حوّل',
    
    // Mathematical Steps (Enhanced Arabic)
    'math.steps.analyze': 'حلل المسألة',
    'math.steps.identify': 'حدد المفاهيم الرياضية',
    'math.steps.apply': 'طبق الصيغ ذات الصلة',
    'math.steps.calculate': 'احسب خطوة بخطوة',
    'math.steps.verify': 'تحقق من الحل',
    'math.steps.context': 'قدم السياق الواقعي',
    
    // Difficulty Levels (Enhanced Arabic)
    'difficulty.beginner': 'مبتدئ',
    'difficulty.intermediate': 'متوسط',
    'difficulty.advanced': 'متقدم',
    'difficulty.expert': 'خبير',
    
    // Geometry Tools
    'geometry.title': 'الهندسة والقياس',
    'geometry.subtitle': 'أدوات هندسية تفاعلية',
    'geometry.tools': 'الأدوات',
    'geometry.shapes': 'الأشكال',
    'geometry.transform': 'التحويلات',
    'geometry.annotations': 'التعليقات',
    'geometry.canvas': 'لوحة الرسم',
    'geometry.tutorial': 'دليل',
    'geometry.save': 'حفظ',
    'geometry.export': 'تصدير',
    'geometry.clear': 'مسح',
    'geometry.select': 'تحديد',
    'geometry.move': 'تحريك',
    'geometry.draw': 'رسم',
    'geometry.line': 'خط',
    'geometry.rectangle': 'مستطيل',
    'geometry.circle': 'دائرة',
    'geometry.triangle': 'مثلث',
    'geometry.polygon': 'مضلع',
    'geometry.rotation': 'الدوران',
    'geometry.scale': 'المقياس',
    'geometry.position': 'الموضع',
    'geometry.text': 'نص',
    'geometry.equation': 'معادلة',
    'geometry.formula': 'معادلة رياضية',
    'geometry.addAnnotation': 'إضافة تعليق',
    'geometry.savedWorks': 'الأعمال المحفوظة',
    'geometry.quickActions': 'إجراءات سريعة',
    'geometry.reset': 'إعادة تعيين',
    'geometry.flipHorizontal': 'قلب أفقي',
    'geometry.flipVertical': 'قلب عمودي',
    'geometry.textContent': 'محتوى النص',
    'geometry.mathSymbols': 'رموز رياضية',
    'geometry.operators': 'العوامل',
    'geometry.geometryFormulas': 'معادلات هندسية',
    'geometry.examples': 'أمثلة',
    'geometry.gettingStarted': 'البدء',
    'geometry.drawingShapes': 'رسم الأشكال',
    'geometry.transformations': 'التحويلات',
    'geometry.advancedFeatures': 'الميزات المتقدمة',
    'geometry.proTip': 'نصيحة احترافية:',
    'geometry.clickAndDrag': 'انقر واسحب للرسم',
    'geometry.coordinates': 'الإحداثيات'
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    // Load language from localStorage
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ar')) {
      setLanguage(savedLanguage)
    }
  }, [])

  useEffect(() => {
    // Save language to localStorage
    localStorage.setItem('language', language)
    
    // Update document direction
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = language
  }, [language])

  const isRTL = language === 'ar'

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key
  }

  const getMathTerm = (term: string): string => {
    const termKey = `math.terms.${term.toLowerCase()}`
    return translations[language][termKey as keyof typeof translations['en']] || term
  }

  const getOperation = (operation: string): string => {
    const operationKey = `math.operations.${operation.toLowerCase()}`
    return translations[language][operationKey as keyof typeof translations['en']] || operation
  }

  const getStep = (step: string): string => {
    const stepKey = `math.steps.${step.toLowerCase()}`
    return translations[language][stepKey as keyof typeof translations['en']] || step
  }

  const getDifficulty = (level: string): string => {
    const difficultyKey = `difficulty.${level.toLowerCase()}`
    return translations[language][difficultyKey as keyof typeof translations['en']] || level
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isRTL, t, getMathTerm, getOperation, getStep, getDifficulty }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}