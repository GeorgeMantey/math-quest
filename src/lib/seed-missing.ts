import { db } from './db'

async function main() {
  console.log('Seeding database with missing concepts and objectives...')

  // Get existing topics and lessons
  const topics = await db.topic.findMany({
    orderBy: { order: 'asc' }
  })

  // === COMPLETE MISSING LESSONS ===

  // 1. Geometry & Measurement - Volume and Surface Area Lesson
  const geometryLessons = await db.lesson.findMany({
    where: { topicId: topics[3].id }, // Geometry & Measurement
    orderBy: { order: 'asc' }
  })

  const volumeLesson = geometryLessons[2] // Volume and Surface Area lesson

  // Learning Objectives for Volume and Surface Area
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: volumeLesson.id,
        objectiveEn: 'Calculate volume of rectangular prisms and cylinders',
        objectiveAr: 'حساب حجم المتوازيات المستطيلة والأسطوانات',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: volumeLesson.id,
        objectiveEn: 'Calculate surface area of 3D shapes',
        objectiveAr: 'حساب مساحة السطح للأشكال ثلاثية الأبعاد',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: volumeLesson.id,
        objectiveEn: 'Apply volume calculations to UAE architecture and engineering',
        objectiveAr: 'تطبيق حسابات الحجم في العمارة والهندسة في الإمارات',
        order: 3
      }
    })
  ])

  // Concepts for Volume and Surface Area
  const volumeConcepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: volumeLesson.id,
        titleEn: 'Volume of Rectangular Prisms',
        titleAr: 'حجم المتوازيات المستطيلة',
        definitionEn: 'Volume is the amount of space occupied by a 3D object. For rectangular prisms, volume = length × width × height.',
        definitionAr: 'الحجم هو مقدار الفراغ الذي يشغله جسم ثلاثي الأبعاد. للمتوازيات المستطيلة، الحجم = الطول × العرض × الارتفاع.',
        exampleEn: 'A box with length 4cm, width 3cm, and height 2cm has volume = 4 × 3 × 2 = 24 cubic centimeters.',
        exampleAr: 'صندوق طول 4سم وعرض 3سم وارتفاع 2سم حجمه = 4 × 3 × 2 = 24 سنتيمتر مكعب.',
        uaeExampleEn: 'A standard UAE shipping container is 12m long, 2.4m wide, and 2.6m high. Volume = 12 × 2.4 × 2.6 = 74.88 cubic meters.',
        uaeExampleAr: 'حاوية شحن قياسية في الإمارات طولها 12م وعرضها 2.4م وارتفاعها 2.6م. الحجم = 12 × 2.4 × 2.6 = 74.88 متر مكعب.',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: volumeLesson.id,
        titleEn: 'Volume of Cylinders',
        titleAr: 'حجم الأسطوانات',
        definitionEn: 'The volume of a cylinder is calculated using the formula V = πr²h, where r is the radius and h is the height.',
        definitionAr: 'حجم الأسطوانة يحسب باستخدام الصيغة ح = π نق²ع، حيث نق هو نصف القطر و ع هو الارتفاع.',
        exampleEn: 'A cylinder with radius 3cm and height 8cm has volume = π × 3² × 8 = π × 9 × 8 = 72π ≈ 226.2 cubic centimeters.',
        exampleAr: 'أسطوانة نصف قطرها 3سم وارتفاعها 8سم حجمها = π × 3² × 8 = π × 9 × 8 = 72π ≈ 226.2 سنتيمتر مكعب.',
        uaeExampleEn: 'Water storage tanks in UAE desalination plants are cylindrical. A tank with 5m radius and 10m height holds π × 5² × 10 = 785.4 cubic meters of water.',
        uaeExampleAr: 'خزانات تخزين المياه في محطات تحلية المياه في الإمارات أسطوانية. خزان نصف قطره 5م وارتفاعه 10م يستوعب π × 5² × 10 = 785.4 متر مكعب من المياه.',
        order: 2
      }
    }),
    db.concept.create({
      data: {
        lessonId: volumeLesson.id,
        titleEn: 'Surface Area',
        titleAr: 'مساحة السطح',
        definitionEn: 'Surface area is the total area covering the outside of a 3D object. For rectangular prisms: SA = 2(lw + lh + wh).',
        definitionAr: 'مساحة السطح هي إجمالي المساحة تغطي خارج جسم ثلاثي الأبعاد. للمتوازيات المستطيلة: مساحة السطح = 2(طع + طار + عر).',
        exampleEn: 'A box with length 4cm, width 3cm, and height 2cm has surface area = 2(4×3 + 4×2 + 3×2) = 2(12 + 8 + 6) = 2(26) = 52 square centimeters.',
        exampleAr: 'صندوق طول 4سم وعرض 3سم وارتفاع 2سم مساحة سطحه = 2(4×3 + 4×2 + 3×2) = 2(12 + 8 + 6) = 2(26) = 52 سنتيمتر مربع.',
        uaeExampleEn: 'The Burj Khalifa has a massive surface area that requires special materials and cooling systems to manage the extreme UAE temperatures.',
        uaeExampleAr: 'برج خليفة لديه مساحة سطح هائلة تتطلب مواد وأنظمة تبريد خاصة للتعامل مع درجات الحرارة القصوى في الإمارات.',
        order: 3
      }
    })
  ])

  // Exercises for Volume and Surface Area
  const volumeExercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: volumeConcepts[0].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'A rectangular aquarium in a Dubai hotel is 2m long, 1.5m wide, and 1m high. What is its volume in cubic meters?',
        questionAr: 'حوض مائي مستطيل في فندق بدبي طوله 2م وعرضه 1.5م وارتفاعه 1م. ما هو حجمه بالمتر المكعب؟',
        answer: '3',
        explanationEn: 'Volume = length × width × height = 2 × 1.5 × 1 = 3 cubic meters.',
        explanationAr: 'الحجم = الطول × العرض × الارتفاع = 2 × 1.5 × 1 = 3 متر مكعب.',
        difficulty: 2,
        order: 1
      }
    }),
    db.exercise.create({
      data: {
        conceptId: volumeConcepts[1].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'A cylindrical water tank in Abu Dhabi has a radius of 3 meters and height of 8 meters. Calculate its volume. (Use π = 3.14)',
        questionAr: 'خزان مياه أسطواني في أبوظبي نصف قطره 3 أمتار وارتفاعه 8 أمتار. احسب حجمه. (استخدم π = 3.14)',
        answer: '226.08',
        explanationEn: 'Volume = πr²h = 3.14 × 3² × 8 = 3.14 × 9 × 8 = 226.08 cubic meters.',
        explanationAr: 'الحجم = π نق²ع = 3.14 × 3² × 8 = 3.14 × 9 × 8 = 226.08 متر مكعب.',
        difficulty: 3,
        order: 2
      }
    }),
    db.exercise.create({
      data: {
        conceptId: volumeConcepts[2].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'A gift box measures 10cm by 8cm by 6cm. What is its surface area?',
        questionAr: 'صندوق هدايا مقاساته 10سم × 8سم × 6سم. ما هي مساحة سطحه؟',
        answer: 'C',
        explanationEn: 'Surface area = 2(lw + lh + wh) = 2(10×8 + 10×6 + 8×6) = 2(80 + 60 + 48) = 2(188) = 376 square centimeters.',
        explanationAr: 'مساحة السطح = 2(طع + طار + عر) = 2(10×8 + 10×6 + 8×6) = 2(80 + 60 + 48) = 2(188) = 376 سنتيمتر مربع.',
        difficulty: 3,
        order: 3
      }
    })
  ])

  // Exercise Options for Volume and Surface Area
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: volumeExercises[2].id,
        optionEn: 'A) 320 cm²',
        optionAr: 'أ) 320 سم²',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: volumeExercises[2].id,
        optionEn: 'B) 360 cm²',
        optionAr: 'ب) 360 سم²',
        isCorrect: false,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: volumeExercises[2].id,
        optionEn: 'C) 376 cm²',
        optionAr: 'ج) 376 سم²',
        isCorrect: true,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: volumeExercises[2].id,
        optionEn: 'D) 480 cm²',
        optionAr: 'د) 480 سم²',
        isCorrect: false,
        order: 4
      }
    })
  ])

  console.log('✅ Completed Volume and Surface Area lesson')

  // 2. Ratios & Proportions - Proportions and Scale Lesson
  const ratiosLessons = await db.lesson.findMany({
    where: { topicId: topics[4].id }, // Ratios & Proportions
    orderBy: { order: 'asc' }
  })

  const proportionsLesson = ratiosLessons[1] // Proportions and Scale lesson

  // Learning Objectives for Proportions and Scale
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: proportionsLesson.id,
        objectiveEn: 'Solve proportions using cross-multiplication',
        objectiveAr: 'حل التناسب باستخدام الضرب التبادلي',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: proportionsLesson.id,
        objectiveEn: 'Work with scale drawings and maps',
        objectiveAr: 'العمل مع الرسومات بمقياس والخرائط',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: proportionsLesson.id,
        objectiveEn: 'Apply proportions to UAE architectural models',
        objectiveAr: 'تطبيق التناسب في النماذج المعمارية في الإمارات',
        order: 3
      }
    })
  ])

  // Concepts for Proportions and Scale
  const proportionsConcepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: proportionsLesson.id,
        titleEn: 'Solving Proportions',
        titleAr: 'حل التناسب',
        definitionEn: 'A proportion is an equation that states two ratios are equal. To solve proportions, use cross-multiplication: if a/b = c/d, then ad = bc.',
        definitionAr: 'التناسب هو معادلة تنص على أن نسبتين متساويتين. لحل التناسب، استخدم الضرب التبادلي: إذا أ/ب = ج/د، فإن أد = بج.',
        exampleEn: 'Solve: 3/4 = x/12. Cross-multiply: 3 × 12 = 4 × x → 36 = 4x → x = 9.',
        exampleAr: 'حل: 3/4 = س/12. اضرب تبادلياً: 3 × 12 = 4 × س → 36 = 4س → س = 9.',
        uaeExampleEn: 'In UAE cooking, if a recipe for 4 people requires 2 cups of rice, then for 6 people: 4/2 = 6/x → 4x = 12 → x = 3 cups of rice.',
        uaeExampleAr: 'في الطبخ الإماراتي، إذا كانت وصفة لـ 4 أشخاص تتطلب كوبين من الأرز، فـ لـ 6 أشخاص: 4/2 = 6/س → 4س = 12 → س = 3 أكواب من الأرز.',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: proportionsLesson.id,
        titleEn: 'Scale Drawings',
        titleAr: 'الرسومات بمقياس',
        definitionEn: 'Scale drawings represent real objects with reduced or enlarged dimensions. The scale ratio compares drawing dimensions to actual dimensions.',
        definitionAr: 'الرسومات بمقياس تمثل أشياء حقيقية بأبعاد مصغرة أو مكبرة. نسبة المقياس تقارن أبعاد الرسم بالأبعاد الفعلية.',
        exampleEn: 'A scale of 1:100 means 1cm on the drawing represents 100cm (1m) in real life. A 5cm drawing represents 500cm or 5m.',
        exampleAr: 'مقياس 1:100 يعني أن 1سم على الرسم يمثل 100سم (1م) في الحياة الواقعية. رسم 5سم يمثل 500سم أو 5م.',
        uaeExampleEn: 'Architectural models of Dubai skyscrapers often use a 1:500 scale, where 1cm represents 500cm or 5m of the actual building height.',
        uaeExampleAr: 'النماذج المعمارية لناطحات سحاب دبي تستخدم غالباً مقياس 1:500، حيث 1سم يمثل 500سم أو 5م من ارتفاع المبنى الفعلي.',
        order: 2
      }
    })
  ])

  // Exercises for Proportions and Scale
  const proportionsExercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: proportionsConcepts[0].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'A UAE car travels 180 km in 2 hours. Using proportion, how far will it travel in 5 hours at the same speed?',
        questionAr: 'سيارة إماراتية تسافر 180 كم في ساعتين. باستخدام التناسب، كم ستسافر في 5 ساعات بنفس السرعة؟',
        answer: '450',
        explanationEn: 'Set up proportion: 180/2 = x/5. Cross-multiply: 180 × 5 = 2 × x → 900 = 2x → x = 450 km.',
        explanationAr: 'أعد التناسب: 180/2 = س/5. اضرب تبادلياً: 180 × 5 = 2 × س → 900 = 2س → س = 450 كم.',
        difficulty: 2,
        order: 1
      }
    }),
    db.exercise.create({
      data: {
        conceptId: proportionsConcepts[1].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'A map of Abu Dhabi has a scale of 1:50,000. If the distance between two locations on the map is 8cm, what is the actual distance?',
        questionAr: 'خريطة أبوظبي لها مقياس 1:50,000. إذا كانت المسافة بين موقعين على الخريطة 8سم، ما هي المسافة الفعلية؟',
        answer: 'B',
        explanationEn: 'Scale 1:50,000 means 1cm = 50,000cm = 500m. 8cm = 8 × 500m = 4,000m = 4km.',
        explanationAr: 'المقياس 1:50,000 يعني 1سم = 50,000سم = 500م. 8سم = 8 × 500م = 4,000م = 4كم.',
        difficulty: 3,
        order: 2
      }
    })
  ])

  // Exercise Options for Proportions and Scale
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: proportionsExercises[1].id,
        optionEn: 'A) 2 km',
        optionAr: 'أ) 2 كم',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: proportionsExercises[1].id,
        optionEn: 'B) 4 km',
        optionAr: 'ب) 4 كم',
        isCorrect: true,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: proportionsExercises[1].id,
        optionEn: 'C) 8 km',
        optionAr: 'ج) 8 كم',
        isCorrect: false,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: proportionsExercises[1].id,
        optionEn: 'D) 40 km',
        optionAr: 'د) 40 كم',
        isCorrect: false,
        order: 4
      }
    })
  ])

  console.log('✅ Completed Proportions and Scale lesson')

  // 3. Data & Probability - Basic Probability Lesson
  const dataLessons = await db.lesson.findMany({
    where: { topicId: topics[5].id }, // Data & Probability
    orderBy: { order: 'asc' }
  })

  const probabilityLesson = dataLessons[1] // Basic Probability lesson

  // Learning Objectives for Basic Probability
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: probabilityLesson.id,
        objectiveEn: 'Understand basic probability concepts',
        objectiveAr: 'فهم مفاهيم الاحتمالات الأساسية',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: probabilityLesson.id,
        objectiveEn: 'Calculate probability of simple events',
        objectiveAr: 'حساب احتمال الأحداث البسيطة',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: probabilityLesson.id,
        objectiveEn: 'Apply probability to UAE weather and sports scenarios',
        objectiveAr: 'تطبيق الاحتمالات في سيناريوهات الطقس والرياضة في الإمارات',
        order: 3
      }
    })
  ])

  // Concepts for Basic Probability
  const probabilityConcepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: probabilityLesson.id,
        titleEn: 'Basic Probability',
        titleAr: 'الاحتمالات الأساسية',
        definitionEn: 'Probability is the likelihood of an event occurring, calculated as P(event) = Number of favorable outcomes ÷ Total number of possible outcomes.',
        definitionAr: 'الاحتمال هو احتمال وقوع حدث، يحسب كـ اح(حدث) = عدد النتائج المرجوة ÷ إجمالي عدد النتائج الممكنة.',
        exampleEn: 'A coin has 2 possible outcomes (heads, tails). P(heads) = 1 ÷ 2 = 0.5 or 50%.',
        exampleAr: 'العملة المعدنية لها نتيجتان محتملتان (وجه، كتابة). اح(وجه) = 1 ÷ 2 = 0.5 أو 50%.',
        uaeExampleEn: 'In UAE weather forecasting, if it rains on average 15 days per year in Dubai, P(rain on any random day) = 15 ÷ 365 ≈ 0.041 or 4.1%.',
        uaeExampleAr: 'في التنبؤات الجوية في الإمارات، إذا أمطرت في المتوسط 15 يوماً في السنة في دبي، اح(المطر في أي يوم عشوائي) = 15 ÷ 365 ≈ 0.041 أو 4.1%.',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: probabilityLesson.id,
        titleEn: 'Experimental vs Theoretical Probability',
        titleAr: 'الاحتمال التجريبي مقابل النظري',
        definitionEn: 'Theoretical probability is calculated mathematically. Experimental probability is based on actual trials: P(event) = Number of times event occurs ÷ Total number of trials.',
        definitionAr: 'الاحتمال النظري يحسب رياضياً. الاحتمال التجريبي يعتمد على المحاولات الفعلية: اح(حدث) = عدد مرات وقوع الحدث ÷ إجمالي عدد المحاولات.',
        exampleEn: 'Theoretical P(heads) = 0.5. If you flip a coin 100 times and get 48 heads, experimental P(heads) = 48 ÷ 100 = 0.48.',
        exampleAr: 'احتمال نظري(وجه) = 0.5. إذا رميت عملة 100 مرة وحصلت على 48 وجه، احتمال تجريبي(وجه) = 48 ÷ 100 = 0.48.',
        uaeExampleEn: 'UAE cricket teams analyze batting averages. If a player scores in 45 out of 100 matches, their experimental probability of scoring is 45%.',
        uaeExampleAr: 'فرق الكريكيت في الإمارات تحلل متوسطات الضرب. إذا سجل لاعب في 45 من أصل 100 مباراة، احتمالهم التجريبي للتسجيل هو 45%.',
        order: 2
      }
    })
  ])

  // Exercises for Basic Probability
  const probabilityExercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: probabilityConcepts[0].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'A bag contains 3 red, 5 blue, and 2 green marbles. What is the probability of randomly selecting a blue marble?',
        questionAr: 'كيس يحتوي على 3 حمراء و5 زرقاء و2 خضراء. ما هو احتمال اختيار زرقاء عشوائياً؟',
        answer: 'C',
        explanationEn: 'Total marbles = 3 + 5 + 2 = 10. Blue marbles = 5. P(blue) = 5 ÷ 10 = 0.5 or 50%.',
        explanationAr: 'إجمالي الكرات = 3 + 5 + 2 = 10. الكرات الزرقاء = 5. اح(زرقاء) = 5 ÷ 10 = 0.5 أو 50%.',
        difficulty: 2,
        order: 1
      }
    }),
    db.exercise.create({
      data: {
        conceptId: probabilityConcepts[1].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'In a UAE camel race, if a camel wins 12 out of 20 races, what is the experimental probability of winning? (Answer as decimal)',
        questionAr: 'في سباق الجمال في الإمارات، إذا فصل جمل في 12 من أصل 20 سباقاً، ما هو الاحتمال التجريبي للفوز؟ (أجب كعدد عشري)',
        answer: '0.6',
        explanationEn: 'Experimental probability = Number of wins ÷ Total races = 12 ÷ 20 = 0.6 or 60%.',
        explanationAr: 'الاحتمال التجريبي = عدد الفوز ÷ إجمالي السباقات = 12 ÷ 20 = 0.6 أو 60%.',
        difficulty: 2,
        order: 2
      }
    })
  ])

  // Exercise Options for Basic Probability
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: probabilityExercises[0].id,
        optionEn: 'A) 1/10',
        optionAr: 'أ) 1/10',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: probabilityExercises[0].id,
        optionEn: 'B) 2/5',
        optionAr: 'ب) 2/5',
        isCorrect: false,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: probabilityExercises[0].id,
        optionEn: 'C) 1/2',
        optionAr: 'ج) 1/2',
        isCorrect: true,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: probabilityExercises[0].id,
        optionEn: 'D) 3/5',
        optionAr: 'د) 3/5',
        isCorrect: false,
        order: 4
      }
    })
  ])

  console.log('✅ Completed Basic Probability lesson')
  console.log('🎉 All missing concepts and objectives have been created!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })