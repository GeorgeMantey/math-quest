import { db } from './db'

async function main() {
  console.log('Continuing to seed database with remaining content...')

  // Get existing topics and lessons
  const topics = await db.topic.findMany({
    orderBy: { order: 'asc' }
  })

  const fractionsLessons = await db.lesson.findMany({
    where: { topicId: topics[1].id }, // Fractions & Decimals topic
    orderBy: { order: 'asc' }
  })

  // === COMPLETE FRACTIONS & DECIMALS TOPIC ===
  
  // Learning Objectives for Fractions Lesson 2 (Working with Decimals)
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: fractionsLessons[1].id,
        objectiveEn: 'Convert between fractions and decimals',
        objectiveAr: 'التحويل بين الكسور والأعداد العشرية',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: fractionsLessons[1].id,
        objectiveEn: 'Add, subtract, multiply, and divide decimals',
        objectiveAr: 'جمع وطرح وضرب وقسمة الأعداد العشرية',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: fractionsLessons[1].id,
        objectiveEn: 'Apply decimal operations to UAE currency calculations',
        objectiveAr: 'تطبيق عمليات الأعداد العشرية في حسابات العملة الإماراتية',
        order: 3
      }
    })
  ])

  // Concepts for Fractions Lesson 2
  const fractionsLesson2Concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: fractionsLessons[1].id,
        titleEn: 'Decimal Place Value',
        titleAr: 'القيمة المكانية العشرية',
        definitionEn: 'Decimal place value determines the value of each digit in a decimal number based on its position relative to the decimal point.',
        definitionAr: 'القيمة المكانية العشرية تحدد قيمة كل رقم في عدد عشري بناءً على موقعه بالنسبة للفاصلة العشرية.',
        exampleEn: 'In 3.457, the 4 is in the tenths place (0.4), the 5 is in the hundredths place (0.05), and the 7 is in the thousandths place (0.007).',
        exampleAr: 'في 3.457، الرقم 4 في خانة الأعشار (0.4)، والرقم 5 في خانة المئات (0.05)، والرقم 7 في خانة الألوف (0.007).',
        uaeExampleEn: 'When calculating UAE fuel prices, AED 2.345 per liter means 2 dirhams, 3 tenths (30 fils), 4 hundredths (4 fils), and 5 thousandths (0.5 fils).',
        uaeExampleAr: 'عند حساب أسعار الوقود في الإمارات، 2.345 درهم إماراتي للتر يعني 2 درهم، و3 أعشار (30 فلس)، و4 مئات (4 فلس)، و5 آلاف (0.5 فلس).',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: fractionsLessons[1].id,
        titleEn: 'Converting Fractions to Decimals',
        titleAr: 'تحويل الكسور إلى أعداد عشرية',
        definitionEn: 'To convert a fraction to a decimal, divide the numerator by the denominator. The result can be terminating or repeating.',
        definitionAr: 'لتحويل الكسر إلى عدد عشري، اقسم البسط على المقام. يمكن أن تكون النتيجة منتهية أو متكررة.',
        exampleEn: '1/2 = 0.5 (terminating), 1/3 = 0.333... (repeating), 3/4 = 0.75 (terminating).',
        exampleAr: '1/2 = 0.5 (منتهي)، 1/3 = 0.333... (متكرر)، 3/4 = 0.75 (منتهي).',
        uaeExampleEn: 'In UAE construction, 1/2 meter equals 0.5 meters, and 3/4 meter equals 0.75 meters for precise measurements.',
        uaeExampleAr: 'في البناء في الإمارات، 1/2 متر يساوي 0.5 متر، و3/4 متر يساوي 0.75 متر للقياسات الدقيقة.',
        order: 2
      }
    })
  ])

  // Exercises for Fractions Lesson 2
  const fractionsLesson2Exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: fractionsLesson2Concepts[0].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'In the number 4.678, what digit is in the hundredths place?',
        questionAr: 'في العدد 4.678، أي رقم يقع في خانة المئات؟',
        answer: 'B',
        explanationEn: 'In 4.678, the digits are: 4 (ones), 6 (tenths), 7 (hundredths), 8 (thousandths). So 7 is in the hundredths place.',
        explanationAr: 'في 4.678، الأرقام هي: 4 (آحاد)، 6 (أعشار)، 7 (مئات)، 8 (آلاف). لذا 7 في خانة المئات.',
        difficulty: 2,
        order: 1
      }
    }),
    db.exercise.create({
      data: {
        conceptId: fractionsLesson2Concepts[1].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'Convert 3/4 to a decimal.',
        questionAr: 'حوّل 3/4 إلى عدد عشري.',
        answer: '0.75',
        explanationEn: 'To convert 3/4 to a decimal, divide 3 by 4: 3 ÷ 4 = 0.75.',
        explanationAr: 'لتحويل 3/4 إلى عدد عشري، اقسم 3 على 4: 3 ÷ 4 = 0.75.',
        difficulty: 2,
        order: 2
      }
    })
  ])

  // Exercise Options for Fractions Lesson 2
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson2Exercises[0].id,
        optionEn: 'A) 6',
        optionAr: 'أ) 6',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson2Exercises[0].id,
        optionEn: 'B) 7',
        optionAr: 'ب) 7',
        isCorrect: true,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson2Exercises[0].id,
        optionEn: 'C) 8',
        optionAr: 'ج) 8',
        isCorrect: false,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson2Exercises[0].id,
        optionEn: 'D) 4',
        optionAr: 'د) 4',
        isCorrect: false,
        order: 4
      }
    })
  ])

  // Learning Objectives for Fractions Lesson 3 (Percentages)
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: fractionsLessons[2].id,
        objectiveEn: 'Convert between percentages, fractions, and decimals',
        objectiveAr: 'التحويل بين النسب المئوية والكسور والأعداد العشرية',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: fractionsLessons[2].id,
        objectiveEn: 'Calculate percentages of quantities',
        objectiveAr: 'حساب النسب المئوية من الكميات',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: fractionsLessons[2].id,
        objectiveEn: 'Apply percentages to UAE tax and discount calculations',
        objectiveAr: 'تطبيق النسب المئوية في حسابات الضرائب والخصومات في الإمارات',
        order: 3
      }
    })
  ])

  // Concepts for Fractions Lesson 3
  const fractionsLesson3Concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: fractionsLessons[2].id,
        titleEn: 'Understanding Percentages',
        titleAr: 'فهم النسب المئوية',
        definitionEn: 'A percentage is a fraction with denominator 100. The symbol % means "per hundred" or "out of 100".',
        definitionAr: 'النسبة المئوية هي كسر مقامه 100. الرمز % يعني "لكل مئة" أو "من كل 100".',
        exampleEn: '25% = 25/100 = 1/4 = 0.25. 50% = 50/100 = 1/2 = 0.5. 100% = 100/100 = 1.',
        exampleAr: '25% = 25/100 = 1/4 = 0.25. 50% = 50/100 = 1/2 = 0.5. 100% = 100/100 = 1.',
        uaeExampleEn: 'UAE VAT (Value Added Tax) is 5%, meaning for every AED 100 spent, AED 5 goes to tax.',
        uaeExampleAr: 'ضريبة القيمة المضافة في الإمارات هي 5%، مما يعني أن كل 100 درهم إماراتي يتم إنفاقها، يذهب 5 دراهم للضريبة.',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: fractionsLessons[2].id,
        titleEn: 'Calculating Discounts',
        titleAr: 'حساب الخصومات',
        definitionEn: 'A discount is a reduction from the original price. Discount percentage is calculated as (discount amount ÷ original price) × 100%.',
        definitionAr: 'الخصم هو تخفيض من السعر الأصلي. النسبة المئوية للخصم تحسب كـ (مبلغ الخصم ÷ السعر الأصلي) × 100%.',
        exampleEn: 'Original price AED 100, discount AED 20. Discount percentage = (20 ÷ 100) × 100% = 20%. Final price = AED 80.',
        exampleAr: 'السعر الأصلي 100 درهم، الخصم 20 درهم. النسبة المئوية للخصم = (20 ÷ 100) × 100% = 20%. السعر النهائي = 80 درهمًا.',
        uaeExampleEn: 'During Dubai Shopping Festival, a AED 500 smartphone with 15% discount saves AED 75, making the final price AED 425.',
        uaeExampleAr: 'خلال مهرجان دبي للتسوق، هاتف ذكي بسعر 500 درهم بخصم 15% يوفر 75 درهمًا، مما يجعل السعر النهائي 425 درهمًا.',
        order: 2
      }
    })
  ])

  // Exercises for Fractions Lesson 3
  const fractionsLesson3Exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: fractionsLesson3Concepts[0].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'What is 35% as a decimal?',
        questionAr: 'ما هو 35% كعدد عشري؟',
        answer: 'C',
        explanationEn: 'To convert percentage to decimal, divide by 100. 35% = 35/100 = 0.35.',
        explanationAr: 'لتحويل النسبة المئوية إلى عدد عشري، اقسم على 100. 35% = 35/100 = 0.35.',
        difficulty: 1,
        order: 1
      }
    }),
    db.exercise.create({
      data: {
        conceptId: fractionsLesson3Concepts[1].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'A laptop costs AED 2000 in Abu Dhabi. If there is a 10% discount, what is the final price?',
        questionAr: 'جهاز كمبيوتر محمول يكلف 2000 درهم في أبوظبي. إذا كان هناك خصم 10%، ما هو السعر النهائي؟',
        answer: '1800',
        explanationEn: 'Discount amount = 10% of AED 2000 = 0.10 × 2000 = AED 200. Final price = 2000 - 200 = AED 1800.',
        explanationAr: 'مبلغ الخصم = 10% من 2000 درهم = 0.10 × 2000 = 200 درهم. السعر النهائي = 2000 - 200 = 1800 درهمًا.',
        difficulty: 3,
        order: 2
      }
    })
  ])

  // Exercise Options for Fractions Lesson 3
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson3Exercises[0].id,
        optionEn: 'A) 0.035',
        optionAr: 'أ) 0.035',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson3Exercises[0].id,
        optionEn: 'B) 3.5',
        optionAr: 'ب) 3.5',
        isCorrect: false,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson3Exercises[0].id,
        optionEn: 'C) 0.35',
        optionAr: 'ج) 0.35',
        isCorrect: true,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson3Exercises[0].id,
        optionEn: 'D) 35',
        optionAr: 'د) 35',
        isCorrect: false,
        order: 4
      }
    })
  ])

  console.log('✅ Completed Fractions & Decimals topic')

  // === TOPIC 3: ALGEBRAIC EXPRESSIONS ===
  const algebraLessons = await Promise.all([
    db.lesson.create({
      data: {
        topicId: topics[2].id,
        titleEn: 'Variables and Expressions',
        titleAr: 'المتغيرات والتعبيرات',
        descriptionEn: 'Understanding variables and writing algebraic expressions',
        descriptionAr: 'فهم المتغيرات وكتابة التعبيرات الجبرية',
        duration: 50,
        order: 1
      }
    }),
    db.lesson.create({
      data: {
        topicId: topics[2].id,
        titleEn: 'Solving Linear Equations',
        titleAr: 'حل المعادلات الخطية',
        descriptionEn: 'Solving one-step and two-step linear equations',
        descriptionAr: 'حل المعادلات الخطية بخطوة واحدة وخطوتين',
        duration: 55,
        order: 2
      }
    }),
    db.lesson.create({
      data: {
        topicId: topics[2].id,
        titleEn: 'Real-World Algebra Applications',
        titleAr: 'تطبيقات الجبر في العالم الواقعي',
        descriptionEn: 'Applying algebra to solve practical problems',
        descriptionAr: 'تطبيق الجبر لحل المسائل العملية',
        duration: 45,
        order: 3
      }
    })
  ])

  // Learning Objectives for Algebra Lesson 1
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: algebraLessons[0].id,
        objectiveEn: 'Identify variables and constants in expressions',
        objectiveAr: 'تحديد المتغيرات والثوابت في التعبيرات',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: algebraLessons[0].id,
        objectiveEn: 'Write algebraic expressions from word problems',
        objectiveAr: 'كتابة التعبيرات الجبرية من المسائل اللفظية',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: algebraLessons[0].id,
        objectiveEn: 'Simplify algebraic expressions',
        objectiveAr: 'تبسيط التعبيرات الجبرية',
        order: 3
      }
    })
  ])

  // Concepts for Algebra Lesson 1
  const algebraLesson1Concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: algebraLessons[0].id,
        titleEn: 'Variables',
        titleAr: 'المتغيرات',
        definitionEn: 'A variable is a symbol, usually a letter, that represents an unknown quantity or a quantity that can change.',
        definitionAr: 'المتغير هو رمز، عادة حرف، يمثل كمية غير معروفة أو كمية يمكن أن تتغير.',
        exampleEn: 'In the expression 2x + 3, x is a variable. It can represent any number. If x = 5, then 2(5) + 3 = 13.',
        exampleAr: 'في التعبير 2س + 3، س هو متغير. يمكن أن يمثل أي عدد. إذا س = 5، فإن 2(5) + 3 = 13.',
        uaeExampleEn: 'In UAE taxi fares, if the base fare is AED 5 and cost per km is AED 2, the total cost can be expressed as: 5 + 2x, where x is the number of kilometers.',
        uaeExampleAr: 'في أجور سيارات الأجرة في الإمارات، إذا كان الأجر الأساسي 5 دراهم والتكلفة لكل كم 2 درهم، يمكن التعبير عن التكلفة الإجمالية كـ: 5 + 2س، حيث س هو عدد الكيلومترات.',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: algebraLessons[0].id,
        titleEn: 'Algebraic Expressions',
        titleAr: 'التعبيرات الجبرية',
        definitionEn: 'An algebraic expression is a mathematical phrase that contains variables, numbers, and operations. It does not have an equals sign.',
        definitionAr: 'التعبير الجبري هو عبارة رياضية تحتوي على متغيرات وأرقام وعمليات. لا يحتوي على علامة يساوي.',
        exampleEn: 'Examples: 3x + 2, 4y - 7, 2a + 3b - 5. These are expressions, not equations.',
        exampleAr: 'أمثلة: 3س + 2، 4ص - 7، 2أ + 3ب - 5. هذه تعبيرات، ليست معادلات.',
        uaeExampleEn: 'The cost of visiting multiple UAE attractions can be expressed as: 50x + 30y, where x is number of museums and y is number of parks.',
        uaeExampleAr: 'تكلفة زيارة معالم سياحية متعددة في الإمارات يمكن التعبير عنها كـ: 50س + 30ص، حيث س هو عدد المتاحف وص هو عدد الحدائق.',
        order: 2
      }
    })
  ])

  // Exercises for Algebra Lesson 1
  const algebraLesson1Exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: algebraLesson1Concepts[0].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'In the expression 4x - 7, what is the variable?',
        questionAr: 'في التعبير 4س - 7، ما هو المتغير؟',
        answer: 'B',
        explanationEn: 'In the expression 4x - 7, x is the variable because it represents an unknown quantity that can change.',
        explanationAr: 'في التعبير 4س - 7، س هو المتغير لأنه يمثل كمية غير معروفة يمكن أن تتغير.',
        difficulty: 1,
        order: 1
      }
    }),
    db.exercise.create({
      data: {
        conceptId: algebraLesson1Concepts[1].id,
        type: 'FILL_IN_BLANK',
        questionEn: 'Write an expression for "5 more than twice a number x"',
        questionAr: 'اكتب تعبيرًا عن "5 أكثر من ضعف العدد س"',
        answer: '2x + 5',
        explanationEn: '"Twice a number x" is 2x. "5 more than" means add 5. So the expression is 2x + 5.',
        explanationAr: '"ضعف العدد س" هو 2س. "5 أكثر من" يعني أضف 5. لذا التعبير هو 2س + 5.',
        difficulty: 2,
        order: 2
      }
    })
  ])

  // Exercise Options for Algebra Lesson 1
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: algebraLesson1Exercises[0].id,
        optionEn: 'A) 4',
        optionAr: 'أ) 4',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: algebraLesson1Exercises[0].id,
        optionEn: 'B) x',
        optionAr: 'ب) س',
        isCorrect: true,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: algebraLesson1Exercises[0].id,
        optionEn: 'C) 7',
        optionAr: 'ج) 7',
        isCorrect: false,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: algebraLesson1Exercises[0].id,
        optionEn: 'D) 4x',
        optionAr: 'د) 4س',
        isCorrect: false,
        order: 4
      }
    })
  ])

  console.log('✅ Completed Algebraic Expressions topic (first lesson)')

  console.log('Database continuation seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })