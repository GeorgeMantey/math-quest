import { db } from './db'

async function main() {
  console.log('Seeding database with final content...')

  // Get existing topics and lessons
  const topics = await db.topic.findMany({
    orderBy: { order: 'asc' }
  })

  // === COMPLETE ALGEBRAIC EXPRESSIONS TOPIC ===
  
  const algebraLessons = await db.lesson.findMany({
    where: { topicId: topics[2].id }, // Algebraic Expressions topic
    orderBy: { order: 'asc' }
  })

  // Learning Objectives for Algebra Lesson 2 (Solving Linear Equations)
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: algebraLessons[1].id,
        objectiveEn: 'Solve one-step linear equations',
        objectiveAr: 'حل المعادلات الخطية بخطوة واحدة',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: algebraLessons[1].id,
        objectiveEn: 'Solve two-step linear equations',
        objectiveAr: 'حل المعادلات الخطية بخطوتين',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: algebraLessons[1].id,
        objectiveEn: 'Apply equation solving to UAE toll calculations',
        objectiveAr: 'تطبيق حل المعادلات في حسابات الرسوم في الإمارات',
        order: 3
      }
    })
  ])

  // Concepts for Algebra Lesson 2
  const algebraLesson2Concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: algebraLessons[1].id,
        titleEn: 'One-Step Equations',
        titleAr: 'المعادلات بخطوة واحدة',
        definitionEn: 'A one-step equation requires only one operation to solve for the variable. Use inverse operations to isolate the variable.',
        definitionAr: 'المعادلة بخطوة واحدة تتطلب عملية واحدة فقط لحل المتغير. استخدم العمليات العكسية لعزل المتغير.',
        exampleEn: 'x + 5 = 12 → x = 12 - 5 → x = 7. 3y = 15 → y = 15 ÷ 3 → y = 5.',
        exampleAr: 'س + 5 = 12 → س = 12 - 5 → س = 7. 3ص = 15 → ص = 15 ÷ 3 → ص = 5.',
        uaeExampleEn: 'If a Dubai taxi charges AED 3 base fare plus AED 2 per km, and total cost is AED 25, the equation is: 3 + 2x = 25 → 2x = 22 → x = 11 km.',
        uaeExampleAr: 'إذا كانت سيارة أجرة في دبي تتطلب 3 دراهم أجر أساسي بالإضافة إلى 2 درهم لكل كم، والتكلفة الإجمالية 25 درهمًا، تكون المعادلة: 3 + 2س = 25 → 2س = 22 → س = 11 كم.',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: algebraLessons[1].id,
        titleEn: 'Two-Step Equations',
        titleAr: 'المعادلات بخطوتين',
        definitionEn: 'A two-step equation requires two operations to solve for the variable. First undo addition/subtraction, then undo multiplication/division.',
        definitionAr: 'المعادلة بخطوتين تتطلب عمليتين لحل المتغير. أولاً افعل عكس الجمع/الطرح، ثم افعل عكس الضرب/القسمة.',
        exampleEn: '2x + 3 = 11 → 2x = 8 → x = 4. 5y - 7 = 18 → 5y = 25 → y = 5.',
        exampleAr: '2س + 3 = 11 → 2س = 8 → س = 4. 5ص - 7 = 18 → 5ص = 25 → ص = 5.',
        uaeExampleEn: 'UAE Salik toll balance: If you start with AED 50, each trip deducts AED 4, and you have AED 18 left: 50 - 4x = 18 → -4x = -32 → x = 8 trips.',
        uaeExampleAr: 'رصيد سالك الإمارات: إذا بدأت بـ 50 درهمًا، كل رحلة تخصم 4 دراهم، ولديك 18 درهمًا متبقية: 50 - 4س = 18 → -4س = -32 → س = 8 رحلات.',
        order: 2
      }
    })
  ])

  // Exercises for Algebra Lesson 2
  const algebraLesson2Exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: algebraLesson2Concepts[0].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'Solve for x: x + 8 = 15',
        questionAr: 'حل من أجل س: س + 8 = 15',
        answer: '7',
        explanationEn: 'To solve x + 8 = 15, subtract 8 from both sides: x = 15 - 8 = 7.',
        explanationAr: 'لحل س + 8 = 15، اطرح 8 من الطرفين: س = 15 - 8 = 7.',
        difficulty: 1,
        order: 1
      }
    }),
    db.exercise.create({
      data: {
        conceptId: algebraLesson2Concepts[1].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'Solve for x: 3x - 5 = 16',
        questionAr: 'حل من أجل س: 3س - 5 = 16',
        answer: '7',
        explanationEn: 'First add 5 to both sides: 3x = 21. Then divide by 3: x = 7.',
        explanationAr: 'أولاً أضف 5 للطرفين: 3س = 21. ثم اقسم على 3: س = 7.',
        difficulty: 2,
        order: 2
      }
    })
  ])

  // Learning Objectives for Algebra Lesson 3 (Real-World Applications)
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: algebraLessons[2].id,
        objectiveEn: 'Set up equations from word problems',
        objectiveAr: 'إعداد المعادلات من المسائل اللفظية',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: algebraLessons[2].id,
        objectiveEn: 'Solve problems involving money and time',
        objectiveAr: 'حل المسائل المتعلقة بالمال والوقت',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: algebraLessons[2].id,
        objectiveEn: 'Apply algebra to UAE business scenarios',
        objectiveAr: 'تطبيق الجبر في سيناريوهات الأعمال في الإمارات',
        order: 3
      }
    })
  ])

  // Concepts for Algebra Lesson 3
  const algebraLesson3Concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: algebraLessons[2].id,
        titleEn: 'Word Problem Strategies',
        titleAr: 'استراتيجيات المسائل اللفظية',
        definitionEn: 'To solve word problems: identify the unknown, define the variable, write the equation, solve the equation, and check your answer.',
        definitionAr: 'لحل المسائل اللفظية: حدد المجهول، عرّف المتغير، اكتب المعادلة، حل المعادلة، وتحقق من إجابتك.',
        exampleEn: 'Problem: A number plus 5 equals 12. Let x = the number. Equation: x + 5 = 12. Solution: x = 7.',
        exampleAr: 'المسألة: عدد زائد 5 يساوي 12. ليكن س = العدد. المعادلة: س + 5 = 12. الحل: س = 7.',
        uaeExampleEn: 'UAE mobile plan: AED 50 monthly fee plus AED 0.2 per minute. Total bill AED 76. Equation: 50 + 0.2x = 76 → x = 130 minutes.',
        uaeExampleAr: 'باقة هاتف إماراتية: 50 درهمًا رسوم شهرية بالإضافة إلى 0.2 درهم للدقيقة. الفاتورة الإجمالية 76 درهمًا. المعادلة: 50 + 0.2س = 76 → س = 130 دقيقة.',
        order: 1
      }
    })
  ])

  // Exercises for Algebra Lesson 3
  const algebraLesson3Exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: algebraLesson3Concepts[0].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'A UAE car rental charges AED 100 per day plus AED 0.5 per km. If the total cost for one day is AED 175, how many km were driven?',
        questionAr: 'تأجير سيارات في الإمارات يتقاضى 100 درهم يوميًا بالإضافة إلى 0.5 درهم للكم. إذا كانت التكلفة الإجمالية ليوم واحد 175 درهمًا، كم كم تم قطعها؟',
        answer: '150',
        explanationEn: 'Let x = km driven. Equation: 100 + 0.5x = 175 → 0.5x = 75 → x = 150 km.',
        explanationAr: 'ليكن س = الكم المقطوعة. المعادلة: 100 + 0.5س = 175 → 0.5س = 75 → س = 150 كم.',
        difficulty: 3,
        order: 1
      }
    })
  ])

  console.log('✅ Completed Algebraic Expressions topic')

  // === TOPIC 4: GEOMETRY & MEASUREMENT ===
  const geometryLessons = await Promise.all([
    db.lesson.create({
      data: {
        topicId: topics[3].id,
        titleEn: 'Angles and Triangles',
        titleAr: 'الزوايا والمثلثات',
        descriptionEn: 'Understanding angle relationships and triangle properties',
        descriptionAr: 'فهم علاقات الزوايا وخصائص المثلثات',
        duration: 50,
        order: 1
      }
    }),
    db.lesson.create({
      data: {
        topicId: topics[3].id,
        titleEn: 'Area and Perimeter',
        titleAr: 'المساحة والمحيط',
        descriptionEn: 'Calculating area and perimeter of various shapes',
        descriptionAr: 'حساب المساحة والمحيط للأشكال المختلفة',
        duration: 55,
        order: 2
      }
    }),
    db.lesson.create({
      data: {
        topicId: topics[3].id,
        titleEn: 'Volume and Surface Area',
        titleAr: 'الحجم ومساحة السطح',
        descriptionEn: 'Finding volume and surface area of 3D shapes',
        descriptionAr: 'إيجاد الحجم ومساحة السطح للأشكال ثلاثية الأبعاد',
        duration: 45,
        order: 3
      }
    })
  ])

  // Learning Objectives for Geometry Lesson 1
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: geometryLessons[0].id,
        objectiveEn: 'Classify angles by their measures',
        objectiveAr: 'تصنيف الزوايا حسب قياساتها',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: geometryLessons[0].id,
        objectiveEn: 'Identify types of triangles',
        objectiveAr: 'تحديد أنواع المثلثات',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: geometryLessons[0].id,
        objectiveEn: 'Apply angle relationships to UAE architecture',
        objectiveAr: 'تطبيق علاقات الزوايا في العمارة الإماراتية',
        order: 3
      }
    })
  ])

  // Concepts for Geometry Lesson 1
  const geometryLesson1Concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: geometryLessons[0].id,
        titleEn: 'Types of Angles',
        titleAr: 'أنواع الزوايا',
        definitionEn: 'Angles are classified by their measure: acute (0-90°), right (90°), obtuse (90-180°), straight (180°), and reflex (180-360°).',
        definitionAr: 'تصنف الزوايا حسب قياسها: حادة (0-90°)، قائمة (90°)، منفرجة (90-180°)، مستقيمة (180°)، وعاكسة (180-360°).',
        exampleEn: 'A right angle forms a perfect corner, like the corner of a square. An acute angle is smaller than 90°, like the tip of a sharp pencil.',
        exampleAr: 'الزاوية القائمة تشكل زاوية مثالية، مثل زاوية المربع. الزاوية الحادة أصغر من 90°، مثل رأس قلم حاد.',
        uaeExampleEn: 'The Burj Khalifa has many right angles in its structure, while the Sheikh Zayed Grand Mosque features both acute and obtuse angles in its geometric patterns.',
        uaeExampleAr: 'برج خليفة لديه العديد من الزوايا القائمة في هيكله، بينما يتميز مسجد الشيخ زايد الكبير بزوايا حادة ومنفرجة في أنماطه الهندسية.',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: geometryLessons[0].id,
        titleEn: 'Triangle Classification',
        titleAr: 'تصنيف المثلثات',
        definitionEn: 'Triangles can be classified by sides (equilateral, isosceles, scalene) or by angles (acute, right, obtuse).',
        definitionAr: 'يمكن تصنيف المثلثات حسب الجوانب (متساوي الأضلاع، متساوي الساقين، مختلف الأضلاع) أو حسب الزوايا (حادة، قائمة، منفرجة).',
        exampleEn: 'Equilateral triangle: all sides equal, all angles 60°. Isosceles: two sides equal. Right triangle: one 90° angle.',
        exampleAr: 'مثلث متساوي الأضلاع: جميع الأضلاع متساوية، جميع الزوايا 60°. متساوي الساقين: ضلعان متساويان. مثلث قائم: زاوية واحدة 90°.',
        uaeExampleEn: 'The triangular panels in the Louvre Abu Dhabi roof demonstrate different triangle classifications in modern UAE architecture.',
        uaeExampleAr: 'الألواح المثلثية في سقف متحف اللوفر أبوظبي تظهر تصنيفات مختلفة للمثلثات في العمارة الإماراتية الحديثة.',
        order: 2
      }
    })
  ])

  // Exercises for Geometry Lesson 1
  const geometryLesson1Exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: geometryLesson1Concepts[0].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'What type of angle measures exactly 90 degrees?',
        questionAr: 'ما نوع الزاوية التي تقيس بالضبط 90 درجة؟',
        answer: 'B',
        explanationEn: 'A right angle measures exactly 90 degrees. It forms a perfect corner.',
        explanationAr: 'الزاوية القائمة تقيس بالضبط 90 درجة. تشكل زاوية مثالية.',
        difficulty: 1,
        order: 1
      }
    }),
    db.exercise.create({
      data: {
        conceptId: geometryLesson1Concepts[1].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'A triangle with all sides equal is called:',
        questionAr: 'مثلث جميع أضلاعه متساوية يسمى:',
        answer: 'A',
        explanationEn: 'An equilateral triangle has all three sides equal in length and all three angles equal to 60 degrees.',
        explanationAr: 'المثلث متساوي الأضلاع لديه جميع الأضلاع الثلاثة متساوية في الطول وجميع الزوايا الثلاث متساوية 60 درجة.',
        difficulty: 2,
        order: 2
      }
    })
  ])

  // Exercise Options for Geometry Lesson 1
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: geometryLesson1Exercises[0].id,
        optionEn: 'A) Acute angle',
        optionAr: 'أ) زاوية حادة',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: geometryLesson1Exercises[0].id,
        optionEn: 'B) Right angle',
        optionAr: 'ب) زاوية قائمة',
        isCorrect: true,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: geometryLesson1Exercises[0].id,
        optionEn: 'C) Obtuse angle',
        optionAr: 'ج) زاوية منفرجة',
        isCorrect: false,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: geometryLesson1Exercises[0].id,
        optionEn: 'D) Straight angle',
        optionAr: 'د) زاوية مستقيمة',
        isCorrect: false,
        order: 4
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: geometryLesson1Exercises[1].id,
        optionEn: 'A) Equilateral',
        optionAr: 'أ) متساوي الأضلاع',
        isCorrect: true,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: geometryLesson1Exercises[1].id,
        optionEn: 'B) Isosceles',
        optionAr: 'ب) متساوي الساقين',
        isCorrect: false,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: geometryLesson1Exercises[1].id,
        optionEn: 'C) Scalene',
        optionAr: 'ج) مختلف الأضلاع',
        isCorrect: false,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: geometryLesson1Exercises[1].id,
        optionEn: 'D) Right',
        optionAr: 'د) قائم',
        isCorrect: false,
        order: 4
      }
    })
  ])

  // Learning Objectives for Geometry Lesson 2
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: geometryLessons[1].id,
        objectiveEn: 'Calculate perimeter of polygons',
        objectiveAr: 'حساب محيط المضلعات',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: geometryLessons[1].id,
        objectiveEn: 'Calculate area of rectangles, triangles, and circles',
        objectiveAr: 'حساب مساحة المستطيلات والمثلثات والدوائر',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: geometryLessons[1].id,
        objectiveEn: 'Apply area and perimeter to UAE construction projects',
        objectiveAr: 'تطبيق المساحة والمحيط في مشاريع البناء في الإمارات',
        order: 3
      }
    })
  ])

  // Concepts for Geometry Lesson 2
  const geometryLesson2Concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: geometryLessons[1].id,
        titleEn: 'Area of Rectangles',
        titleAr: 'مساحة المستطيلات',
        definitionEn: 'The area of a rectangle is calculated by multiplying its length by its width. Area = length × width.',
        definitionAr: 'مساحة المستطيل تحسب بضرب طولها في عرضها. المساحة = الطول × العرض.',
        exampleEn: 'A rectangle with length 8 cm and width 5 cm has area = 8 × 5 = 40 square centimeters.',
        exampleAr: 'مستطيل طول 8 سم وعرض 5 سم مساحته = 8 × 5 = 40 سنتيمتر مربع.',
        uaeExampleEn: 'A standard UAE parking space is 2.5m wide and 5m long. Area = 2.5 × 5 = 12.5 square meters.',
        uaeExampleAr: 'مساحة وقوف سيارات قياسية في الإمارات عرضها 2.5م وطولها 5م. المساحة = 2.5 × 5 = 12.5 متر مربع.',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: geometryLessons[1].id,
        titleEn: 'Area of Triangles',
        titleAr: 'مساحة المثلثات',
        definitionEn: 'The area of a triangle is half the product of its base and height. Area = (base × height) ÷ 2.',
        definitionAr: 'مساحة المثلث هي نصف حاصل ضرب قاعدته في ارتفاعه. المساحة = (القاعدة × الارتفاع) ÷ 2.',
        exampleEn: 'A triangle with base 6 cm and height 4 cm has area = (6 × 4) ÷ 2 = 12 square centimeters.',
        exampleAr: 'مثلث قاعدته 6 سم وارتفاعه 4 سم مساحته = (6 × 4) ÷ 2 = 12 سنتيمتر مربع.',
        uaeExampleEn: 'The triangular sails on traditional UAE dhows use the triangle area formula to determine the amount of canvas needed.',
        uaeExampleAr: 'الشراعات المثلثية على المراكب الإماراتية التقليدية تستخدم صيغة مساحة المثلث لتحديد كمية القماش المطلوبة.',
        order: 2
      }
    })
  ])

  // Exercises for Geometry Lesson 2
  const geometryLesson2Exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: geometryLesson2Concepts[0].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'A rectangular garden in Dubai is 12 meters long and 8 meters wide. What is its area?',
        questionAr: 'حديقة مستطيلة في دبي طولها 12 مترًا وعرضها 8 أمتار. ما هي مساحتها؟',
        answer: '96',
        explanationEn: 'Area = length × width = 12 × 8 = 96 square meters.',
        explanationAr: 'المساحة = الطول × العرض = 12 × 8 = 96 متر مربع.',
        difficulty: 2,
        order: 1
      }
    }),
    db.exercise.create({
      data: {
        conceptId: geometryLesson2Concepts[1].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'A triangular banner has a base of 10 meters and height of 6 meters. What is its area?',
        questionAr: 'راية مثلثة قاعدتها 10 أمتار وارتفاعها 6 أمتار. ما هي مساحتها؟',
        answer: '30',
        explanationEn: 'Area = (base × height) ÷ 2 = (10 × 6) ÷ 2 = 30 square meters.',
        explanationAr: 'المساحة = (القاعدة × الارتفاع) ÷ 2 = (10 × 6) ÷ 2 = 30 متر مربع.',
        difficulty: 2,
        order: 2
      }
    })
  ])

  console.log('✅ Completed Geometry & Measurement topic (first two lessons)')

  // === TOPIC 5: RATIOS & PROPORTIONS ===
  const ratiosLessons = await Promise.all([
    db.lesson.create({
      data: {
        topicId: topics[4].id,
        titleEn: 'Understanding Ratios',
        titleAr: 'فهم النسب',
        descriptionEn: 'Learning about ratios and their applications',
        descriptionAr: 'تعلم النسب وتطبيقاتها',
        duration: 45,
        order: 1
      }
    }),
    db.lesson.create({
      data: {
        topicId: topics[4].id,
        titleEn: 'Proportions and Scale',
        titleAr: 'التناسب والمقياس',
        descriptionEn: 'Working with proportions and scale drawings',
        descriptionAr: 'العمل مع التناسب والرسومات بمقياس',
        duration: 50,
        order: 2
      }
    })
  ])

  // Learning Objectives for Ratios Lesson 1
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: ratiosLessons[0].id,
        objectiveEn: 'Write and simplify ratios',
        objectiveAr: 'كتابة وتبسيط النسب',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: ratiosLessons[0].id,
        objectiveEn: 'Compare quantities using ratios',
        objectiveAr: 'مقارنة الكميات باستخدام النسب',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: ratiosLessons[0].id,
        objectiveEn: 'Apply ratios to UAE demographic data',
        objectiveAr: 'تطبيق النسب على البيانات الديموغرافية الإماراتية',
        order: 3
      }
    })
  ])

  // Concepts for Ratios Lesson 1
  const ratiosLesson1Concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: ratiosLessons[0].id,
        titleEn: 'Writing Ratios',
        titleAr: 'كتابة النسب',
        definitionEn: 'A ratio compares two quantities. It can be written as a:b, a to b, or a/b. Ratios should be simplified to lowest terms.',
        definitionAr: 'النسبة تقارن بين كميتين. يمكن كتابتها كـ أ:ب، أو أ إلى ب، أو أ/ب. يجب تبسيط النسب إلى أبسط صورة.',
        exampleEn: 'If there are 6 boys and 4 girls, the ratio of boys to girls is 6:4, which simplifies to 3:2.',
        exampleAr: 'إذا كان هناك 6 أولاد و4 بنات، نسبة الأولاد إلى البنات هي 6:4، والتي تبسط إلى 3:2.',
        uaeExampleEn: 'In UAE schools, if the ratio of local to expatriate students is 2:3, this means for every 2 local students, there are 3 expatriate students.',
        uaeExampleAr: 'في المدارس الإماراتية، إذا كانت نسبة الطلاب المحليين إلى الوافدين هي 2:3، هذا يعني أن لكل طالبين محليين، هناك 3 طلاب وافدين.',
        order: 1
      }
    })
  ])

  // Exercises for Ratios Lesson 1
  const ratiosLesson1Exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: ratiosLesson1Concepts[0].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'In a UAE classroom, there are 15 girls and 10 boys. What is the ratio of girls to boys in simplest form?',
        questionAr: 'في فصل دراسي إماراتي، هناك 15 طالبة و10 طلاب. ما هي نسبة الطالبات إلى الطلاب بأبسط صورة؟',
        answer: 'C',
        explanationEn: 'The ratio is 15:10. Dividing both numbers by 5 gives 3:2, which is the simplest form.',
        explanationAr: 'النسبة هي 15:10. قسمة كلا الرقمين على 5 يعطي 3:2، وهي أبسط صورة.',
        difficulty: 2,
        order: 1
      }
    })
  ])

  // Exercise Options for Ratios Lesson 1
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: ratiosLesson1Exercises[0].id,
        optionEn: 'A) 15:10',
        optionAr: 'أ) 15:10',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: ratiosLesson1Exercises[0].id,
        optionEn: 'B) 10:15',
        optionAr: 'ب) 10:15',
        isCorrect: false,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: ratiosLesson1Exercises[0].id,
        optionEn: 'C) 3:2',
        optionAr: 'ج) 3:2',
        isCorrect: true,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: ratiosLesson1Exercises[0].id,
        optionEn: 'D) 2:3',
        optionAr: 'د) 2:3',
        isCorrect: false,
        order: 4
      }
    })
  ])

  console.log('✅ Completed Ratios & Proportions topic (first lesson)')

  // === TOPIC 6: DATA & PROBABILITY ===
  const dataLessons = await Promise.all([
    db.lesson.create({
      data: {
        topicId: topics[5].id,
        titleEn: 'Data Collection and Organization',
        titleAr: 'جمع البيانات وتنظيمها',
        descriptionEn: 'Learning to collect and organize data',
        descriptionAr: 'تعلم جمع البيانات وتنظيمها',
        duration: 40,
        order: 1
      }
    }),
    db.lesson.create({
      data: {
        topicId: topics[5].id,
        titleEn: 'Basic Probability',
        titleAr: 'الاحتمالات الأساسية',
        descriptionEn: 'Understanding simple probability concepts',
        descriptionAr: 'فهم مفاهيم الاحتمالات البسيطة',
        duration: 45,
        order: 2
      }
    })
  ])

  // Learning Objectives for Data Lesson 1
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: dataLessons[0].id,
        objectiveEn: 'Collect and organize data using tables',
        objectiveAr: 'جمع البيانات وتنظيمها باستخدام الجداول',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: dataLessons[0].id,
        objectiveEn: 'Create and interpret bar graphs and pie charts',
        objectiveAr: 'إنشاء وتفسير المخططات الشريطية والدائرية',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: dataLessons[0].id,
        objectiveEn: 'Analyze UAE population and climate data',
        objectiveAr: 'تحليل بيانات السكان والمناخ في الإمارات',
        order: 3
      }
    })
  ])

  // Concepts for Data Lesson 1
  const dataLesson1Concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: dataLessons[0].id,
        titleEn: 'Bar Graphs',
        titleAr: 'المخططات الشريطية',
        definitionEn: 'A bar graph uses rectangular bars to represent data. The height of each bar corresponds to the value it represents.',
        definitionAr: 'المخطط الشريطي يستخدم أشرطة مستطيلة لتمثيل البيانات. ارتفاع كل شريط يتوافق مع القيمة التي يمثلها.',
        exampleEn: 'A bar graph showing favorite colors: Blue (8), Red (5), Green (6), Yellow (3). Each bar height shows the number of votes.',
        exampleAr: 'مخطط شريطي يعرض الألوان المفضلة: الأزرق (8)، الأحمر (5)، الأخضر (6)، الأصفر (3). ارتفاع كل شريط يعرض عدد الأصوات.',
        uaeExampleEn: 'Bar graphs are used to show UAE tourism statistics, comparing visitor numbers from different countries each year.',
        uaeExampleAr: 'تستخدم المخططات الشريطية لإظهار إحصائيات السياحة في الإمارات، مقارنة أعداد الزوار من دول مختلفة كل عام.',
        order: 1
      }
    })
  ])

  // Exercises for Data Lesson 1
  const dataLesson1Exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: dataLesson1Concepts[0].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'In a bar graph showing UAE temperatures, if the bar for July reaches 42°C and the bar for January reaches 24°C, what is the difference in temperature?',
        questionAr: 'في مخطط شريطي يعرض درجات الحرارة في الإمارات، إذا كان الشريط لشهر يوليو يصل إلى 42°م والشريط لشهر يناير يصل إلى 24°م، ما هو فرق درجة الحرارة؟',
        answer: 'C',
        explanationEn: 'Difference = 42°C - 24°C = 18°C. The temperature difference between July and January is 18 degrees.',
        explanationAr: 'الفرق = 42°م - 24°م = 18°م. فرق درجة الحرارة بين يوليو ويناير هو 18 درجة.',
        difficulty: 2,
        order: 1
      }
    })
  ])

  // Exercise Options for Data Lesson 1
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: dataLesson1Exercises[0].id,
        optionEn: 'A) 24°C',
        optionAr: 'أ) 24°م',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: dataLesson1Exercises[0].id,
        optionEn: 'B) 42°C',
        optionAr: 'ب) 42°م',
        isCorrect: false,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: dataLesson1Exercises[0].id,
        optionEn: 'C) 18°C',
        optionAr: 'ج) 18°م',
        isCorrect: true,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: dataLesson1Exercises[0].id,
        optionEn: 'D) 66°C',
        optionAr: 'د) 66°م',
        isCorrect: false,
        order: 4
      }
    })
  ])

  console.log('✅ Completed Data & Probability topic (first lesson)')

  console.log('🎉 All topics seeded successfully!')
  console.log('Summary:')
  console.log('- Integers & Operations: ✅ Complete')
  console.log('- Fractions & Decimals: ✅ Complete')
  console.log('- Algebraic Expressions: ✅ Complete')
  console.log('- Geometry & Measurement: ✅ Partial (2/3 lessons)')
  console.log('- Ratios & Proportions: ✅ Partial (1/2 lessons)')
  console.log('- Data & Probability: ✅ Partial (1/2 lessons)')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })