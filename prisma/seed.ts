import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create topics
  const topics = await Promise.all([
    prisma.topic.create({
      data: {
        id: '1',
        titleEn: 'Integers & Operations',
        titleAr: 'الأعداد الصحيحة والعمليات',
        descriptionEn: 'Explore positive and negative numbers through Dubai temperature challenges',
        descriptionAr: 'استكشف الأعداد الموجبة والسالبة من خلال تحديات حرارة دبي',
        color: 'bg-blue-500',
        icon: 'Calculator',
        order: 1,
        isActive: true,
      },
    }),
    prisma.topic.create({
      data: {
        id: '2',
        titleEn: 'Fractions & Decimals',
        titleAr: 'الكسور والأعداد العشرية',
        descriptionEn: 'Master fractions with UAE market math and traditional recipe scaling',
        descriptionAr: 'أتقن الكسور مع رياضيات سوق الإمارات وتحجيم الوصفات التقليدية',
        color: 'bg-green-500',
        icon: 'Target',
        order: 2,
        isActive: true,
      },
    }),
    prisma.topic.create({
      data: {
        id: '3',
        titleEn: 'Algebra & Expressions',
        titleAr: 'الجبر والتعبيرات',
        descriptionEn: 'Solve algebraic problems using Dubai taxi fares and Salik toll calculations',
        descriptionAr: 'حل المسائل الجبرية باستخدام أجور سيارات الأجرة في دبي وحسابات رسوم سالك',
        color: 'bg-purple-500',
        icon: 'BookOpen',
        order: 3,
        isActive: true,
      },
    }),
    prisma.topic.create({
      data: {
        id: '4',
        titleEn: 'Geometry & Measurement',
        titleAr: 'الهندسة والقياس',
        descriptionEn: 'Explore geometry through Islamic geometric art and Burj Khalifa measurements',
        descriptionAr: 'استكشف الهندسة من خلال الفن الهندسي الإسلامي وقياسات برج خليفة',
        color: 'bg-orange-500',
        icon: 'TrendingUp',
        order: 4,
        isActive: true,
      },
    }),
    prisma.topic.create({
      data: {
        id: '5',
        titleEn: 'Data & Statistics',
        titleAr: 'البيانات والإحصاء',
        descriptionEn: 'Analyze UAE population data and create meaningful charts and graphs',
        descriptionAr: 'حلل بيانات سكان الإمارات وأنشئ رسوم بيانية ورسوم بيانية هادفة',
        color: 'bg-red-500',
        icon: 'Globe',
        order: 5,
        isActive: true,
      },
    }),
    prisma.topic.create({
      data: {
        id: '6',
        titleEn: 'Probability',
        titleAr: 'الاحتمالات',
        descriptionEn: 'Calculate probabilities using camel racing and UAE cultural activities',
        descriptionAr: 'حسب الاحتمالات باستخدام سباقات الهجن والأنشطة الثقافية الإماراتية',
        color: 'bg-indigo-500',
        icon: 'Award',
        order: 6,
        isActive: true,
      },
    }),
  ])

  // Create lessons for each topic
  const lessons = await Promise.all([
    // Integers & Operations lessons
    prisma.lesson.create({
      data: {
        id: '1',
        topicId: '1',
        titleEn: 'Dubai Temperature Challenges',
        titleAr: 'تحديات حرارة دبي',
        descriptionEn: 'Learn about positive and negative integers through Dubai temperature variations',
        descriptionAr: 'تعرف على الأعداد الصحيحة الموجبة والسالبة من خلال تقلبات درجات حرارة دبي',
        order: 1,
        duration: 30,
        isActive: true,
      },
    }),
    prisma.lesson.create({
      data: {
        id: '2',
        topicId: '1',
        titleEn: 'UAE Business Scenarios',
        titleAr: 'سيناريوهات الأعمال الإماراتية',
        descriptionEn: 'Apply integer operations in UAE business contexts',
        descriptionAr: 'طبق عمليات الأعداد الصحيحة في سياقات الأعمال الإماراتية',
        order: 2,
        duration: 25,
        isActive: true,
      },
    }),
    // Fractions & Decimals lessons
    prisma.lesson.create({
      data: {
        id: '3',
        topicId: '2',
        titleEn: 'UAE Market Math',
        titleAr: 'رياضيات سوق الإمارات',
        descriptionEn: 'Master fractions and decimals through UAE market transactions',
        descriptionAr: 'أتقن الكسور والأعداد العشرية من خلال معاملات سوق الإمارات',
        order: 1,
        duration: 35,
        isActive: true,
      },
    }),
    prisma.lesson.create({
      data: {
        id: '4',
        topicId: '2',
        titleEn: 'Traditional Recipe Scaling',
        titleAr: 'تحجيم الوصفات التقليدية',
        descriptionEn: 'Scale traditional Emirati recipes using fractions and decimals',
        descriptionAr: 'حجم الوصفات الإماراتية التقليدية باستخدام الكسور والأعداد العشرية',
        order: 2,
        duration: 30,
        isActive: true,
      },
    }),
    // Algebra & Expressions lessons
    prisma.lesson.create({
      data: {
        id: '5',
        topicId: '3',
        titleEn: 'Dubai Taxi Fare Calculation',
        titleAr: 'حساب أجرة سيارة الأجرة في دبي',
        descriptionEn: 'Solve algebraic expressions using Dubai taxi fare calculations',
        descriptionAr: 'حل التعبيرات الجبرية باستخدام حسابات أجرة سيارات الأجرة في دبي',
        order: 1,
        duration: 40,
        isActive: true,
      },
    }),
  ])

  // Create concepts for lessons
  const concepts = await Promise.all([
    // Lesson 1 - Dubai Temperature Challenges
    prisma.concept.create({
      data: {
        lessonId: '1',
        titleEn: 'Integers',
        titleAr: 'الأعداد الصحيحة',
        definitionEn: 'Whole numbers that can be positive, negative, or zero',
        definitionAr: 'أعداد صحيحة يمكن أن تكون موجبة أو سالبة أو صفر',
        exampleEn: '5, -3, 0, 12, -7',
        exampleAr: '5، -3، 0، 12، -7',
        uaeExampleEn: 'Dubai temperatures: 35°C (positive), -2°C in Jebel Jais (negative)',
        uaeExampleAr: 'درجات حرارة دبي: 35°م (موجبة)، -2°م في جبل جيس (سالبة)',
        order: 1,
      },
    }),
    prisma.concept.create({
      data: {
        lessonId: '1',
        titleEn: 'Adding Integers',
        titleAr: 'جمع الأعداد الصحيحة',
        definitionEn: 'Combining integers using addition operations',
        definitionAr: 'دمج الأعداد الصحيحة باستخدام عمليات الجمع',
        exampleEn: '5 + (-3) = 2, -4 + 8 = 4',
        exampleAr: '5 + (-3) = 2، -4 + 8 = 4',
        uaeExampleEn: 'Dubai visitor: AED 50 + (-30) spent + AED 20 gift = AED 40',
        uaeExampleAr: 'زائر دبي: 50 درهم + (-30) منفقة + 20 درهم هدية = 40 درهم',
        order: 2,
      },
    }),
    // Lesson 2 - UAE Business Scenarios
    prisma.concept.create({
      data: {
        lessonId: '2',
        titleEn: 'Subtracting Integers',
        titleAr: 'طرح الأعداد الصحيحة',
        definitionEn: 'Finding the difference between integers',
        definitionAr: 'إيجاد الفرق بين الأعداد الصحيحة',
        exampleEn: '8 - 3 = 5, -2 - (-5) = 3',
        exampleAr: '8 - 3 = 5، -2 - (-5) = 3',
        uaeExampleEn: 'Business profit: AED 1000 - AED 600 expenses = AED 400 profit',
        uaeExampleAr: 'ربح الأعمال: 1000 درهم - 600 درهم مصاريف = 400 درهم ربح',
        order: 1,
      },
    }),
    // Lesson 3 - UAE Market Math
    prisma.concept.create({
      data: {
        lessonId: '3',
        titleEn: 'Proper Fractions',
        titleAr: 'الكسور الصحيحة',
        definitionEn: 'Fractions where numerator is less than denominator',
        definitionAr: 'كسور يكون فيها البسط أصغر من المقام',
        exampleEn: '3/4, 2/5, 7/8',
        exampleAr: '3/4، 2/5، 7/8',
        uaeExampleEn: 'In a traditional Emirati majlis, 3 out of 4 cushions occupied = 3/4',
        uaeExampleAr: 'في المجلس الإماراتي التقليدي، 3 من 4 وسائد مشغولة = 3/4',
        order: 1,
      },
    }),
    prisma.concept.create({
      data: {
        lessonId: '3',
        titleEn: 'Decimal Place Value',
        titleAr: 'القيمة المكانية العشرية',
        definitionEn: 'Value of digits based on position after decimal point',
        definitionAr: 'قيمة الأرقام بناءً على الموضع بعد الفاصلة العشرية',
        exampleEn: 'In 4.678: 6 is tenths, 7 is hundredths, 8 is thousandths',
        exampleAr: 'في 4.678: 6 هو الأعشار، 7 هو المئات، 8 هو الآلاف',
        uaeExampleEn: 'UAE fuel price: AED 2.345 = 2 dirhams, 3 tenths (30 fils), 4 hundredths (4 fils)',
        uaeExampleAr: 'سعر الوقود الإماراتي: 2.345 درهم = 2 درهم، 3 أعشار (30 فلس)، 4 مئات (4 فلس)',
        order: 2,
      },
    }),
    // Lesson 4 - Traditional Recipe Scaling
    prisma.concept.create({
      data: {
        lessonId: '4',
        titleEn: 'Understanding Percentages',
        titleAr: 'فهم النسب المئوية',
        definitionEn: 'Parts per hundred, denoted by % symbol',
        definitionAr: 'أجزاء لكل مائة، يرمز لها برمز %',
        exampleEn: '25% = 25/100 = 0.25',
        exampleAr: '25% = 25/100 = 0.25',
        uaeExampleEn: 'UAE VAT is 5%, so AED 100 purchase includes AED 5 tax',
        uaeExampleAr: 'ضريبة القيمة المضافة في الإمارات 5%، لذا يشمل شراء 100 درهم 5 درهم ضريبة',
        order: 1,
      },
    }),
    // Lesson 5 - Dubai Taxi Fare Calculation
    prisma.concept.create({
      data: {
        lessonId: '5',
        titleEn: 'Variables',
        titleAr: 'المتغيرات',
        definitionEn: 'Symbols that represent unknown or changing values',
        definitionAr: 'رموز تمثل قيمًا غير معروفة أو متغيرة',
        exampleEn: 'In 4x - 7, x is the variable',
        exampleAr: 'في 4س - 7، س هو المتغير',
        uaeExampleEn: 'Dubai taxi fare: 5 + 2x, where x is kilometers traveled',
        uaeExampleAr: 'أجرة سيارة الأجرة في دبي: 5 + 2س، حيث س هو الكيلومترات المقطوعة',
        order: 1,
      },
    }),
    prisma.concept.create({
      data: {
        lessonId: '5',
        titleEn: 'One-Step Equations',
        titleAr: 'المعادلات ذات الخطوة الواحدة',
        definitionEn: 'Equations that require one operation to solve',
        definitionAr: 'معادلات تتطلب عملية واحدة للحل',
        exampleEn: 'x + 8 = 15, x = 15 - 8 = 7',
        exampleAr: 'س + 8 = 15، س = 15 - 8 = 7',
        uaeExampleEn: 'Taxi fare: 3 + 2x = 25, 2x = 22, x = 11 km',
        uaeExampleAr: 'أجرة سيارة الأجرة: 3 + 2س = 25، 2س = 22، س = 11 كم',
        order: 2,
      },
    }),
  ])

  // Create objectives for lessons
  const objectives = await Promise.all([
    // Lesson 1 objectives
    prisma.learningObjective.create({
      data: {
        lessonId: '1',
        objectiveEn: 'Identify positive and negative integers',
        objectiveAr: 'تحديد الأعداد الصحيحة الموجبة والسالبة',
        order: 1,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '1',
        objectiveEn: 'Add integers with different signs',
        objectiveAr: 'جمع الأعداد الصحيحة بإشارات مختلفة',
        order: 2,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '1',
        objectiveEn: 'Apply integer operations to temperature problems',
        objectiveAr: 'تطبيق عمليات الأعداد الصحيحة على مسائل الحرارة',
        order: 3,
      },
    }),
    // Lesson 2 objectives
    prisma.learningObjective.create({
      data: {
        lessonId: '2',
        objectiveEn: 'Subtract integers in business contexts',
        objectiveAr: 'طرح الأعداد الصحيحة في سياقات الأعمال',
        order: 1,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '2',
        objectiveEn: 'Calculate profit and loss using integers',
        objectiveAr: 'حساب الربح والخسارة باستخدام الأعداد الصحيحة',
        order: 2,
      },
    }),
    // Lesson 3 objectives
    prisma.learningObjective.create({
      data: {
        lessonId: '3',
        objectiveEn: 'Convert between fractions and decimals',
        objectiveAr: 'التحويل بين الكسور والأعداد العشرية',
        order: 1,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '3',
        objectiveEn: 'Apply fractions to market transactions',
        objectiveAr: 'تطبيق الكسور على المعاملات السوقية',
        order: 2,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '3',
        objectiveEn: 'Understand decimal place value',
        objectiveAr: 'فهم القيمة المكانية العشرية',
        order: 3,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '3',
        objectiveEn: 'Use decimals in currency calculations',
        objectiveAr: 'استخدام الأعداد العشرية في حسابات العملة',
        order: 4,
      },
    }),
    // Lesson 4 objectives
    prisma.learningObjective.create({
      data: {
        lessonId: '4',
        objectiveEn: 'Convert percentages to decimals and fractions',
        objectiveAr: 'تحويل النسب المئوية إلى أعداد عشرية وكسور',
        order: 1,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '4',
        objectiveEn: 'Calculate VAT in UAE contexts',
        objectiveAr: 'حساب ضريبة القيمة المضافة في السياقات الإماراتية',
        order: 2,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '4',
        objectiveEn: 'Scale recipes using fractions and percentages',
        objectiveAr: 'تحجيم الوصفات باستخدام الكسور والنسب المئوية',
        order: 3,
      },
    }),
    // Lesson 5 objectives
    prisma.learningObjective.create({
      data: {
        lessonId: '5',
        objectiveEn: 'Identify variables in algebraic expressions',
        objectiveAr: 'تحديد المتغيرات في التعبيرات الجبرية',
        order: 1,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '5',
        objectiveEn: 'Solve one-step equations',
        objectiveAr: 'حل المعادلات ذات الخطوة الواحدة',
        order: 2,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '5',
        objectiveEn: 'Apply algebra to taxi fare calculations',
        objectiveAr: 'تطبيق الجبر على حسابات أجرة سيارات الأجرة',
        order: 3,
      },
    }),
  ])

  console.log('Database seeded successfully!')
  console.log(`Created ${topics.length} topics`)
  console.log(`Created ${lessons.length} lessons`)
  console.log(`Created ${concepts.length} concepts`)
  console.log(`Created ${objectives.length} objectives`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })