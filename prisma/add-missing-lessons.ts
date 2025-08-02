import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Adding missing lessons...')

  // Add lessons for Geometry & Measurement topic
  const geometryLessons = await Promise.all([
    prisma.lesson.create({
      data: {
        id: '6',
        topicId: '4',
        titleEn: 'Islamic Geometric Art',
        titleAr: 'الفن الهندسي الإسلامي',
        descriptionEn: 'Explore geometric patterns and shapes in Islamic art and architecture',
        descriptionAr: 'استكشف الأنماط والأشكال الهندسية في الفن والعمارة الإسلامية',
        order: 1,
        duration: 45,
        isActive: true,
      },
    }),
    prisma.lesson.create({
      data: {
        id: '7',
        topicId: '4',
        titleEn: 'Burj Khalifa Measurements',
        titleAr: 'قياسات برج خليفة',
        descriptionEn: 'Apply measurement concepts to the world\'s tallest building',
        descriptionAr: 'طبق مفاهيم القياس على أطول مبنى في العالم',
        order: 2,
        duration: 40,
        isActive: true,
      },
    }),
  ])

  // Add lessons for Data & Statistics topic
  const dataLessons = await Promise.all([
    prisma.lesson.create({
      data: {
        id: '8',
        topicId: '5',
        titleEn: 'UAE Population Analysis',
        titleAr: 'تحليل سكان الإمارات',
        descriptionEn: 'Analyze UAE population data using statistical methods',
        descriptionAr: 'حلل بيانات سكان الإمارات باستخدام الأساليب الإحصائية',
        order: 1,
        duration: 35,
        isActive: true,
      },
    }),
    prisma.lesson.create({
      data: {
        id: '9',
        topicId: '5',
        titleEn: 'Dubai Tourism Statistics',
        titleAr: 'إحصائيات سياحة دبي',
        descriptionEn: 'Interpret tourism data and create meaningful visualizations',
        descriptionAr: 'فسر بيانات السياحة وأنشئ تصورات هادفة',
        order: 2,
        duration: 30,
        isActive: true,
      },
    }),
  ])

  // Add lessons for Probability topic
  const probabilityLessons = await Promise.all([
    prisma.lesson.create({
      data: {
        id: '10',
        topicId: '6',
        titleEn: 'Camel Racing Probabilities',
        titleAr: 'احتمالات سباقات الهجن',
        descriptionEn: 'Calculate probabilities in traditional camel racing',
        descriptionAr: 'حسب الاحتمالات في سباقات الهجن التقليدية',
        order: 1,
        duration: 35,
        isActive: true,
      },
    }),
    prisma.lesson.create({
      data: {
        id: '11',
        topicId: '6',
        titleEn: 'UAE Weather Patterns',
        titleAr: 'أنماط طقس الإمارات',
        descriptionEn: 'Analyze weather patterns and calculate probabilities',
        descriptionAr: 'حلل أنماط الطقس واحسب الاحتمالات',
        order: 2,
        duration: 30,
        isActive: true,
      },
    }),
  ])

  // Add concepts for Geometry lessons
  const geometryConcepts = await Promise.all([
    // Lesson 6 - Islamic Geometric Art
    prisma.concept.create({
      data: {
        lessonId: '6',
        titleEn: 'Geometric Shapes',
        titleAr: 'الأشكال الهندسية',
        definitionEn: 'Closed figures created with points, lines, and angles',
        definitionAr: 'أرقام مغلقة تم إنشاؤها بنقاط وخطوط وزوايا',
        exampleEn: 'Triangles, squares, pentagons, hexagons',
        exampleAr: 'مثلثات، مربعات، خماسيات، سداسيات',
        uaeExampleEn: 'Islamic geometric patterns in Sheikh Zayed Grand Mosque use complex shapes',
        uaeExampleAr: 'الأنماط الهندسية الإسلامية في جامع الشيخ زايد الكبير تستخدم أشكالًا معقدة',
        order: 1,
      },
    }),
    prisma.concept.create({
      data: {
        lessonId: '6',
        titleEn: 'Symmetry',
        titleAr: 'التماثل',
        definitionEn: 'Balanced proportions that create mirror images',
        definitionAr: 'نسب متوازنة تنشئ صورًا معكوسة',
        exampleEn: 'A butterfly has bilateral symmetry',
        exampleAr: 'الفراشة لديها تماثل ثنائي',
        uaeExampleEn: 'Traditional Emirati tiles and patterns often show radial symmetry',
        uaeExampleAr: 'البلاط الإماراتي التقليدي والأنماط غالبًا ما تظهر تماثلًا شعاعيًا',
        order: 2,
      },
    }),
    // Lesson 7 - Burj Khalifa Measurements
    prisma.concept.create({
      data: {
        lessonId: '7',
        titleEn: 'Area and Perimeter',
        titleAr: 'المساحة والمحيط',
        definitionEn: 'Area is space inside a shape, perimeter is distance around it',
        definitionAr: 'المساحة هي المساحة داخل شكل، المحيط هو المسافة حوله',
        exampleEn: 'Square with side 4m: area = 16m², perimeter = 16m',
        exampleAr: 'مربع بطول 4م: مساحة = 16م²، محيط = 16م',
        uaeExampleEn: 'Burj Khalifa base area calculation for foundation planning',
        uaeExampleAr: 'حساب مساحة قاعدة برج خليفة لتخطيط الأساسات',
        order: 1,
      },
    }),
    prisma.concept.create({
      data: {
        lessonId: '7',
        titleEn: 'Volume',
        titleAr: 'الحجم',
        definitionEn: 'Amount of three-dimensional space occupied by an object',
        definitionAr: 'كمية الفضاء ثلاثي الأبعاد التي يشغلها جسم',
        exampleEn: 'Cube with side 3m: volume = 27m³',
        exampleAr: 'مكعب بطول 3م: حجم = 27م³',
        uaeExampleEn: 'Calculating volume of water in Dubai Marina swimming pools',
        uaeExampleAr: 'حساب حجم الماء في حمامات السباحة في دبي مارينا',
        order: 2,
      },
    }),
  ])

  // Add concepts for Data & Statistics lessons
  const dataConcepts = await Promise.all([
    // Lesson 8 - UAE Population Analysis
    prisma.concept.create({
      data: {
        lessonId: '8',
        titleEn: 'Mean and Median',
        titleAr: 'المتوسط والوسيط',
        definitionEn: 'Mean is average, median is middle value when data is ordered',
        definitionAr: 'المتوسط هو المتوسط الحسابي، الوسيط هو القيمة الوسطى عندما ترتب البيانات',
        exampleEn: 'Data: 2, 4, 6, 8, 10. Mean = 6, Median = 6',
        exampleAr: 'بيانات: 2، 4، 6، 8، 10. المتوسط = 6، الوسيط = 6',
        uaeExampleEn: 'Analyzing average income vs median income in UAE emirates',
        uaeExampleAr: 'تحليل متوسط الدخل مقابل الدخل المتوسط في إمارات الإمارات',
        order: 1,
      },
    }),
    prisma.concept.create({
      data: {
        lessonId: '8',
        titleEn: 'Data Representation',
        titleAr: 'تمثيل البيانات',
        definitionEn: 'Visual display of data using charts and graphs',
        definitionAr: 'عرض مرئي للبيانات باستخدام المخططات والرسوم البيانية',
        exampleEn: 'Bar charts, pie charts, line graphs',
        exampleAr: 'المخططات الشريطية، المخططات الدائرية، المخططات الخطية',
        uaeExampleEn: 'UAE government uses charts to show population growth across emirates',
        uaeExampleAr: 'حكومة الإمارات تستخدم المخططات لإظهار النمو السكاني عبر الإمارات',
        order: 2,
      },
    }),
    // Lesson 9 - Dubai Tourism Statistics
    prisma.concept.create({
      data: {
        lessonId: '9',
        titleEn: 'Percentage Change',
        titleAr: 'التغير المئوي',
        definitionEn: 'Rate of change expressed as a percentage',
        definitionAr: 'معدل التغير معبرًا عنه كنسبة مئوية',
        exampleEn: 'From 100 to 120: 20% increase',
        exampleAr: 'من 100 إلى 120: زيادة 20%',
        uaeExampleEn: 'Dubai tourism growth: 16 million visitors in 2023 vs 14 million in 2022',
        uaeExampleAr: 'نمو سياحة دبي: 16 مليون زائر في 2023 مقابل 14 مليون في 2022',
        order: 1,
      },
    }),
  ])

  // Add concepts for Probability lessons
  const probabilityConcepts = await Promise.all([
    // Lesson 10 - Camel Racing Probabilities
    prisma.concept.create({
      data: {
        lessonId: '10',
        titleEn: 'Basic Probability',
        titleAr: 'الاحتمال الأساسي',
        definitionEn: 'Likelihood of an event occurring, expressed as a fraction or decimal',
        definitionAr: 'احتمال وقوع حدث، معبرًا عنه ككسر أو رقم عشري',
        exampleEn: 'Coin flip: P(heads) = 1/2 = 0.5 = 50%',
        exampleAr: 'قلب العملة: احتمال (الوجه) = 1/2 = 0.5 = 50%',
        uaeExampleEn: 'Camel with equal ability: P(winning) = 1/8 for 8 camels',
        uaeExampleAr: 'جمل بقدرة متساوية: احتمال (الفوز) = 1/8 لـ 8 جمال',
        order: 1,
      },
    }),
    prisma.concept.create({
      data: {
        lessonId: '10',
        titleEn: 'Independent Events',
        titleAr: 'الأحداث المستقلة',
        definitionEn: 'Events where the outcome of one does not affect the other',
        definitionAr: 'أحداث لا يؤثر نتيجة أحدها على الآخر',
        exampleEn: 'Rolling a die and flipping a coin are independent',
        exampleAr: 'رمي النرد وقلب العملة مستقلان',
        uaeExampleEn: 'Multiple camel races where each race outcome is independent',
        uaeExampleAr: 'سباقات هجن متعددة حيث كل نتيجة سباق مستقلة',
        order: 2,
      },
    }),
    // Lesson 11 - UAE Weather Patterns
    prisma.concept.create({
      data: {
        lessonId: '11',
        titleEn: 'Theoretical vs Experimental Probability',
        titleAr: 'الاحتمال النظري مقابل التجريبي',
        definitionEn: 'Theoretical is calculated mathematically, experimental is based on actual trials',
        definitionAr: 'النظري يحسب رياضيًا، التجريبي يعتمد على المحاولات الفعلية',
        exampleEn: 'Die roll: theoretical P(1) = 1/6, experimental may vary',
        exampleAr: 'رمي النرد: احتمال نظري (1) = 1/6، التجريبي قد يختلف',
        uaeExampleEn: 'Weather forecast vs actual weather occurrence in UAE',
        uaeExampleAr: 'توقعات الطقس مقابل الطقس الفعلي في الإمارات',
        order: 1,
      },
    }),
  ])

  // Add objectives for all new lessons
  const objectives = await Promise.all([
    // Lesson 6 objectives
    prisma.learningObjective.create({
      data: {
        lessonId: '6',
        objectiveEn: 'Identify geometric shapes in Islamic art',
        objectiveAr: 'تحديد الأشكال الهندسية في الفن الإسلامي',
        order: 1,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '6',
        objectiveEn: 'Understand and apply symmetry concepts',
        objectiveAr: 'فهم وتطبيق مفاهيم التماثل',
        order: 2,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '6',
        objectiveEn: 'Create geometric patterns using shapes',
        objectiveAr: 'إنشاء أنماط هندسية باستخدام الأشكال',
        order: 3,
      },
    }),
    // Lesson 7 objectives
    prisma.learningObjective.create({
      data: {
        lessonId: '7',
        objectiveEn: 'Calculate area and perimeter of shapes',
        objectiveAr: 'حساب مساحة ومحيط الأشكال',
        order: 1,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '7',
        objectiveEn: 'Calculate volume of three-dimensional objects',
        objectiveAr: 'حساب حجم الأجسام ثلاثية الأبعاد',
        order: 2,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '7',
        objectiveEn: 'Apply measurement concepts to real UAE structures',
        objectiveAr: 'تطبيق مفاهيم القياس على هياكل الإمارات الحقيقية',
        order: 3,
      },
    }),
    // Lesson 8 objectives
    prisma.learningObjective.create({
      data: {
        lessonId: '8',
        objectiveEn: 'Calculate mean and median of data sets',
        objectiveAr: 'حساب المتوسط والوسيط لمجموعات البيانات',
        order: 1,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '8',
        objectiveEn: 'Create appropriate charts for different data types',
        objectiveAr: 'إنشاء مخططات مناسبة لأنواع البيانات المختلفة',
        order: 2,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '8',
        objectiveEn: 'Interpret UAE population statistics',
        objectiveAr: 'تفسير إحصائيات سكان الإمارات',
        order: 3,
      },
    }),
    // Lesson 9 objectives
    prisma.learningObjective.create({
      data: {
        lessonId: '9',
        objectiveEn: 'Calculate percentage change in data',
        objectiveAr: 'حساب التغير المئوي في البيانات',
        order: 1,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '9',
        objectiveEn: 'Analyze tourism trends using statistics',
        objectiveAr: 'تحليل اتجاهات السياحة باستخدام الإحصائيات',
        order: 2,
      },
    }),
    // Lesson 10 objectives
    prisma.learningObjective.create({
      data: {
        lessonId: '10',
        objectiveEn: 'Calculate basic probabilities',
        objectiveAr: 'حساب الاحتمالات الأساسية',
        order: 1,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '10',
        objectiveEn: 'Identify independent and dependent events',
        objectiveAr: 'تحديد الأحداث المستقلة والمعتمدة',
        order: 2,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '10',
        objectiveEn: 'Apply probability to camel racing scenarios',
        objectiveAr: 'تطبيق الاحتمال على سيناريوهات سباقات الهجن',
        order: 3,
      },
    }),
    // Lesson 11 objectives
    prisma.learningObjective.create({
      data: {
        lessonId: '11',
        objectiveEn: 'Distinguish between theoretical and experimental probability',
        objectiveAr: 'التمييز بين الاحتمال النظري والتجريبي',
        order: 1,
      },
    }),
    prisma.learningObjective.create({
      data: {
        lessonId: '11',
        objectiveEn: 'Calculate probabilities for weather events',
        objectiveAr: 'حساب احتمالات الأحداث الجوية',
        order: 2,
      },
    }),
  ])

  console.log('Missing lessons added successfully!')
  console.log(`Created ${geometryLessons.length} geometry lessons`)
  console.log(`Created ${dataLessons.length} data & statistics lessons`)
  console.log(`Created ${probabilityLessons.length} probability lessons`)
  console.log(`Created ${geometryConcepts.length} geometry concepts`)
  console.log(`Created ${dataConcepts.length} data concepts`)
  console.log(`Created ${probabilityConcepts.length} probability concepts`)
  console.log(`Created ${objectives.length} learning objectives`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })