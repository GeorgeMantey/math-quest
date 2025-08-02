import { db } from './db'

async function main() {
  console.log('Seeding database with comprehensive content...')

  // Clear existing data (optional - comment out if you want to keep existing data)
  console.log('Clearing existing data...')
  await db.exerciseOption.deleteMany()
  await db.exerciseAttempt.deleteMany()
  await db.exercise.deleteMany()
  await db.concept.deleteMany()
  await db.learningObjective.deleteMany()
  await db.userProgress.deleteMany()
  await db.lesson.deleteMany()
  await db.topic.deleteMany()

  // Create Topics matching the frontend design
  const topics = await Promise.all([
    db.topic.create({
      data: {
        titleEn: 'Integers & Operations',
        titleAr: 'الأعداد الصحيحة والعمليات',
        descriptionEn: 'Master positive and negative numbers with real-world applications',
        descriptionAr: 'أتقن الأعداد الموجبة والسالبة مع التطبيقات الواقعية',
        color: 'bg-gradient-to-br from-blue-500 to-blue-600',
        icon: 'Calculator',
        order: 1
      }
    }),
    db.topic.create({
      data: {
        titleEn: 'Fractions & Decimals',
        titleAr: 'الكسور والأعداد العشرية',
        descriptionEn: 'Explore parts of wholes through UAE cultural contexts',
        descriptionAr: 'استكشف أجزاء الكل من خلال السياقات الثقافية الإماراتية',
        color: 'bg-gradient-to-br from-green-500 to-green-600',
        icon: 'BookOpen',
        order: 2
      }
    }),
    db.topic.create({
      data: {
        titleEn: 'Algebraic Expressions',
        titleAr: 'التعبيرات الجبرية',
        descriptionEn: 'Simplify expressions and solve equations step by step',
        descriptionAr: 'بسط التعبيرات وحل المعادلات خطوة بخطوة',
        color: 'bg-gradient-to-br from-purple-500 to-purple-600',
        icon: 'Target',
        order: 3
      }
    }),
    db.topic.create({
      data: {
        titleEn: 'Geometry & Measurement',
        titleAr: 'الهندسة والقياس',
        descriptionEn: 'Calculate areas, perimeters, and volumes of shapes',
        descriptionAr: 'احسب المساحات والمحيطات والحجوم للأشكال',
        color: 'bg-gradient-to-br from-orange-500 to-orange-600',
        icon: 'TrendingUp',
        order: 4
      }
    }),
    db.topic.create({
      data: {
        titleEn: 'Ratios & Proportions',
        titleAr: 'النسب والتناسب',
        descriptionEn: 'Understanding ratios, rates, and proportional relationships',
        descriptionAr: 'فهم النسب والمعدلات والعلاقات التناسبية',
        color: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
        icon: 'Globe',
        order: 5
      }
    }),
    db.topic.create({
      data: {
        titleEn: 'Data & Probability',
        titleAr: 'البيانات والاحتمالات',
        descriptionEn: 'Analyze data and calculate probabilities',
        descriptionAr: 'حلل البيانات واحسب الاحتمالات',
        color: 'bg-gradient-to-br from-red-500 to-red-600',
        icon: 'Award',
        order: 6
      }
    })
  ])

  console.log('Created topics:', topics.length)

  // === TOPIC 1: INTEGERS & OPERATIONS ===
  const integersLessons = await Promise.all([
    db.lesson.create({
      data: {
        topicId: topics[0].id,
        titleEn: 'Introduction to Integers',
        titleAr: 'مقدمة في الأعداد الصحيحة',
        descriptionEn: 'Understanding positive and negative numbers on the number line',
        descriptionAr: 'فهم الأعداد الموجبة والسالبة على خط الأعداد',
        duration: 45,
        order: 1
      }
    }),
    db.lesson.create({
      data: {
        topicId: topics[0].id,
        titleEn: 'Integer Operations',
        titleAr: 'عمليات الأعداد الصحيحة',
        descriptionEn: 'Adding, subtracting, multiplying, and dividing integers',
        descriptionAr: 'جمع وطرح وضرب وقسمة الأعداد الصحيحة',
        duration: 60,
        order: 2
      }
    })
  ])

  // Learning Objectives for Integers Lesson 1
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: integersLessons[0].id,
        objectiveEn: 'Identify positive and negative integers on a number line',
        objectiveAr: 'تحديد الأعداد الصحيحة الموجبة والسالبة على خط الأعداد',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: integersLessons[0].id,
        objectiveEn: 'Compare and order integers using inequality symbols',
        objectiveAr: 'مقارنة وترتيب الأعداد الصحيحة باستخدام رموز المتباينات',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: integersLessons[0].id,
        objectiveEn: 'Apply integers to real-world temperature scenarios',
        objectiveAr: 'تطبيق الأعداد الصحيحة في سيناريوهات درجة الحرارة الواقعية',
        order: 3
      }
    })
  ])

  // Concepts for Integers Lesson 1
  const integersLesson1Concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: integersLessons[0].id,
        titleEn: 'Integers',
        titleAr: 'الأعداد الصحيحة',
        definitionEn: 'Integers are whole numbers that can be positive, negative, or zero. They do not include fractions or decimals.',
        definitionAr: 'الأعداد الصحيحة هي أعداد صحيحة يمكن أن تكون موجبة أو سالبة أو صفر. لا تشمل الكسور أو الأعداد العشرية.',
        exampleEn: 'Examples of integers: -5, -2, 0, 3, 8. These are all whole numbers without fractional or decimal parts.',
        exampleAr: 'أمثلة على الأعداد الصحيحة: -5، -2، 0، 3، 8. كل هذه أعداد صحيحة بدون أجزاء كسرية أو عشرية.',
        uaeExampleEn: 'In UAE, temperature can show integers. Dubai might have 35°C (positive integer) while mountainous areas like Jebel Jais might show -2°C (negative integer) in winter.',
        uaeExampleAr: 'في الإمارات، يمكن أن تظهر درجة الحرارة أعدادًا صحيحة. قد تكون دبي 35°م (عدد صحيح موجب) بينما قد تظهر المناطق الجبلية مثل جبل جيس -2°م (عدد صحيح سالب) في الشتاء.',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: integersLessons[0].id,
        titleEn: 'Number Line',
        titleAr: 'خط الأعداد',
        definitionEn: 'A number line is a straight line where numbers are placed at equal intervals. It extends infinitely in both positive and negative directions.',
        definitionAr: 'خط الأعداد هو خط مستقيم توضع عليه الأعداد على مسافات متساوية. يمتد إلى ما لا نهاية في كل من الاتجاهين الموجب والسالب.',
        exampleEn: 'On a number line: ... -3, -2, -1, 0, 1, 2, 3 ... Numbers to the right are greater, numbers to the left are smaller.',
        exampleAr: 'على خط الأعداد: ... -3، -2، -1، 0، 1، 2، 3 ... الأعداد على اليمين أكبر، والأعداد على اليسار أصغر.',
        uaeExampleEn: 'Think of the number line like the UAE coastline. Moving right (east) towards Oman is positive, moving left (west) towards Saudi Arabia is negative, with Abu Dhabi as zero.',
        uaeExampleAr: 'تخيل خط الأعداد مثل ساحل الإمارات. التحرك يمينًا (شرقًا) نحو عمان موجب، والتحرك يسارًا (غربًا) نحو المملكة العربية السعودية سالب، مع أبوظبي كصفر.',
        order: 2
      }
    })
  ])

  // Exercises for Integers Lesson 1
  const integersLesson1Exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: integersLesson1Concepts[0].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'Which of the following is NOT an integer?',
        questionAr: 'أي مما يلي ليس عددًا صحيحًا؟',
        answer: 'C',
        explanationEn: 'Integers are whole numbers without fractions or decimals. 3.5 has a decimal part, so it is not an integer.',
        explanationAr: 'الأعداد الصحيحة هي أعداد صحيحة بدون كسور أو أجزاء عشرية. 3.5 به جزء عشري، لذا ليس عددًا صحيحًا.',
        difficulty: 2,
        order: 1
      }
    }),
    db.exercise.create({
      data: {
        conceptId: integersLesson1Concepts[0].id,
        type: 'TRUE_FALSE',
        questionEn: 'Zero is considered an integer.',
        questionAr: 'الصفر يعتبر عددًا صحيحًا.',
        answer: 'true',
        explanationEn: 'Zero is indeed an integer. It is a whole number that is neither positive nor negative.',
        explanationAr: 'الصفر هو بالفعل عدد صحيح. هو عدد صحيح ليس موجبًا ولا سالبًا.',
        difficulty: 1,
        order: 2
      }
    }),
    db.exercise.create({
      data: {
        conceptId: integersLesson1Concepts[1].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'On a number line, which number is greater than -3?',
        questionAr: 'على خط الأعداد، أي عدد أكبر من -3؟',
        answer: 'B',
        explanationEn: 'On a number line, -1 is to the right of -3, making it greater. Numbers increase as you move right.',
        explanationAr: 'على خط الأعداد، -1 على يمين -3، مما يجعله أكبر. الأعداد تزداد كلما تحركت يمينًا.',
        difficulty: 2,
        order: 3
      }
    })
  ])

  // Exercise Options for multiple choice questions
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: integersLesson1Exercises[0].id,
        optionEn: 'A) -7',
        optionAr: 'أ) -7',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: integersLesson1Exercises[0].id,
        optionEn: 'B) 0',
        optionAr: 'ب) 0',
        isCorrect: false,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: integersLesson1Exercises[0].id,
        optionEn: 'C) 3.5',
        optionAr: 'ج) 3.5',
        isCorrect: true,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: integersLesson1Exercises[0].id,
        optionEn: 'D) 15',
        optionAr: 'د) 15',
        isCorrect: false,
        order: 4
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: integersLesson1Exercises[2].id,
        optionEn: 'A) -5',
        optionAr: 'أ) -5',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: integersLesson1Exercises[2].id,
        optionEn: 'B) -1',
        optionAr: 'ب) -1',
        isCorrect: true,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: integersLesson1Exercises[2].id,
        optionEn: 'C) -4',
        optionAr: 'ج) -4',
        isCorrect: false,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: integersLesson1Exercises[2].id,
        optionEn: 'D) -6',
        optionAr: 'د) -6',
        isCorrect: false,
        order: 4
      }
    })
  ])

  // Learning Objectives for Integers Lesson 2
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: integersLessons[1].id,
        objectiveEn: 'Add and subtract integers with different signs',
        objectiveAr: 'جمع وطرح الأعداد الصحيحة بإشارات مختلفة',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: integersLessons[1].id,
        objectiveEn: 'Multiply and divide integers following sign rules',
        objectiveAr: 'ضرب وقسمة الأعداد الصحيحة وفقًا لقواعد الإشارات',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: integersLessons[1].id,
        objectiveEn: 'Solve real-world problems using integer operations',
        objectiveAr: 'حل المسائل الواقعية باستخدام عمليات الأعداد الصحيحة',
        order: 3
      }
    })
  ])

  // Concepts for Integers Lesson 2
  const integersLesson2Concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: integersLessons[1].id,
        titleEn: 'Adding Integers',
        titleAr: 'جمع الأعداد الصحيحة',
        definitionEn: 'Adding integers involves combining their values. If signs are the same, add and keep the sign. If signs are different, subtract and keep the sign of the larger number.',
        definitionAr: 'جمع الأعداد الصحيحة يتضمن دمج قيمها. إذا كانت الإشارات متشابهة، اجمع واحتفظ بالإشارة. إذا كانت الإشارات مختلفة، اطرح واحتفظ بإشارة العدد الأكبر.',
        exampleEn: '3 + 5 = 8 (same signs, positive result). -4 + (-2) = -6 (same signs, negative result). 7 + (-3) = 4 (different signs, subtract and keep positive sign).',
        exampleAr: '3 + 5 = 8 (إشارات متشابهة، نتيجة موجبة). -4 + (-2) = -6 (إشارات متشابهة، نتيجة سالبة). 7 + (-3) = 4 (إشارات مختلفة، اطرح واحتفظ بالإشارة الموجبة).',
        uaeExampleEn: 'A Dubai mall visitor has AED 50, spends AED 30 on lunch, then receives AED 20 as gift: 50 + (-30) + 20 = 40. The visitor ends with AED 40.',
        uaeExampleAr: 'زائر لمركز تجاري في دبي لديه 40 درهم إماراتي، ينفق 30 درهمًا على الغداء، ثم يستلم 20 درهمًا كهدايا: 50 + (-30) + 20 = 40. ينتهي الزائر بـ 40 درهمًا.',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: integersLessons[1].id,
        titleEn: 'Multiplying Integers',
        titleAr: 'ضرب الأعداد الصحيحة',
        definitionEn: 'Multiplying integers follows sign rules: positive × positive = positive, negative × negative = positive, positive × negative = negative, negative × positive = negative.',
        definitionAr: 'ضرب الأعداد الصحيحة يتبع قواعد الإشارات: موجب × موجب = موجب، سالب × سالب = موجب، موجب × سالب = سالب، سالب × موجب = سالب.',
        exampleEn: '4 × 3 = 12, (-4) × (-3) = 12, 4 × (-3) = -12, (-4) × 3 = -12. The product of two negatives is always positive.',
        exampleAr: '4 × 3 = 12، (-4) × (-3) = 12، 4 × (-3) = -12، (-4) × 3 = -12. حاصل ضرب سالبين دائمًا موجب.',
        uaeExampleEn: 'A UAE business loses AED 200 daily for 5 days: -200 × 5 = -1000. Total loss is AED 1000.',
        uaeExampleAr: 'عمل تجاري في الإمارات يخسر 200 درهم يوميًا لمدة 5 أيام: -200 × 5 = -1000. إجمالي الخسارة 1000 درهم.',
        order: 2
      }
    })
  ])

  // Exercises for Integers Lesson 2
  const integersLesson2Exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: integersLesson2Concepts[0].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'Calculate: -8 + 15 = ?',
        questionAr: 'احسب: -8 + 15 = ؟',
        answer: '7',
        explanationEn: 'When adding integers with different signs, subtract the smaller absolute value from the larger one and keep the sign of the larger number. 15 - 8 = 7, and since 15 is larger and positive, the answer is 7.',
        explanationAr: 'عند جمع الأعداد الصحيحة بإشارات مختلفة، اطرح القيمة المطلقة الأصغر من الأكبر واحتفظ بإشارة العدد الأكبر. 15 - 8 = 7، وبما أن 15 أكبر وموجب، الإجابة هي 7.',
        difficulty: 2,
        order: 1
      }
    }),
    db.exercise.create({
      data: {
        conceptId: integersLesson2Concepts[1].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'What is (-6) × (-4)?',
        questionAr: 'ما هو (-6) × (-4)؟',
        answer: 'C',
        explanationEn: 'When multiplying two negative numbers, the result is positive. (-6) × (-4) = 24.',
        explanationAr: 'عند ضرب عددين سالبين، تكون النتيجة موجبة. (-6) × (-4) = 24.',
        difficulty: 2,
        order: 2
      }
    })
  ])

  // Exercise Options for Integers Lesson 2
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: integersLesson2Exercises[1].id,
        optionEn: 'A) -24',
        optionAr: 'أ) -24',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: integersLesson2Exercises[1].id,
        optionEn: 'B) -10',
        optionAr: 'ب) -10',
        isCorrect: false,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: integersLesson2Exercises[1].id,
        optionEn: 'C) 24',
        optionAr: 'ج) 24',
        isCorrect: true,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: integersLesson2Exercises[1].id,
        optionEn: 'D) 10',
        optionAr: 'د) 10',
        isCorrect: false,
        order: 4
      }
    })
  ])

  console.log('✅ Completed Integers & Operations topic')

  // === TOPIC 2: FRACTIONS & DECIMALS ===
  const fractionsLessons = await Promise.all([
    db.lesson.create({
      data: {
        topicId: topics[1].id,
        titleEn: 'Understanding Fractions',
        titleAr: 'فهم الكسور',
        descriptionEn: 'Learn about proper fractions, improper fractions, and mixed numbers',
        descriptionAr: 'تعرف على الكسور الصحيحة والكسور غير الصحيحة والأعداد الكسرية',
        duration: 50,
        order: 1
      }
    }),
    db.lesson.create({
      data: {
        topicId: topics[1].id,
        titleEn: 'Working with Decimals',
        titleAr: 'العمل مع الأعداد العشرية',
        descriptionEn: 'Convert between fractions and decimals, perform decimal operations',
        descriptionAr: 'حوّل بين الكسور والأعداد العشرية، وقم بعمليات الأعداد العشرية',
        duration: 55,
        order: 2
      }
    }),
    db.lesson.create({
      data: {
        topicId: topics[1].id,
        titleEn: 'Percentages in Real Life',
        titleAr: 'النسب المئوية في الحياة الواقعية',
        descriptionEn: 'Calculate percentages, discounts, and tax in practical situations',
        descriptionAr: 'احسب النسب المئوية والخصومات والضرائب في مواقف عملية',
        duration: 45,
        order: 3
      }
    })
  ])

  // Learning Objectives for Fractions Lesson 1
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: fractionsLessons[0].id,
        objectiveEn: 'Identify parts of a whole using fractions',
        objectiveAr: 'تحديد أجزاء الكل باستخدام الكسور',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: fractionsLessons[0].id,
        objectiveEn: 'Convert between improper fractions and mixed numbers',
        objectiveAr: 'التحويل بين الكسور غير الصحيحة والأعداد الكسرية',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: fractionsLessons[0].id,
        objectiveEn: 'Apply fractions to UAE cultural contexts',
        objectiveAr: 'تطبيق الكسور في السياقات الثقافية الإماراتية',
        order: 3
      }
    })
  ])

  // Concepts for Fractions Lesson 1
  const fractionsLesson1Concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: fractionsLessons[0].id,
        titleEn: 'Proper Fractions',
        titleAr: 'الكسور الصحيحة',
        definitionEn: 'A proper fraction is a fraction where the numerator is less than the denominator. It represents a part of a whole that is less than one.',
        definitionAr: 'الكسر الصحيح هو كسر يكون فيه البسط أصغر من المقام. يمثل جزءًا من الكل أقل من واحد.',
        exampleEn: 'Examples: 1/2, 3/4, 2/5. In 3/4, we have 3 parts out of 4 equal parts of a whole.',
        exampleAr: 'أمثلة: 1/2، 3/4، 2/5. في 3/4، لدينا 3 أجزاء من 4 أجزاء متساوية من الكل.',
        uaeExampleEn: 'In a traditional Emirati majlis, if 3 out of 4 cushions are occupied by guests, we represent this as the fraction 3/4.',
        uaeExampleAr: 'في المجلس الإماراتي التقليدي، إذا كانت 3 من 4 وسائد مشغولة بالضيوف، نعبّر عن هذا بالكسر 3/4.',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: fractionsLessons[0].id,
        titleEn: 'Mixed Numbers',
        titleAr: 'الأعداد الكسرية',
        definitionEn: 'A mixed number combines a whole number and a proper fraction. It represents a quantity greater than one but not a whole number.',
        definitionAr: 'العدد الكسري يجمع بين عدد صحيح وكسر صحيح. يمثل كمية أكبر من واحد ولكن ليس عددًا صحيحًا.',
        exampleEn: 'Examples: 2 1/2, 3 3/4, 1 2/5. 2 1/2 means 2 whole units plus 1/2 of another unit.',
        exampleAr: 'أمثلة: 2 1/2، 3 3/4، 1 2/5. 2 1/2 يعني وحدتين صحيحتين بالإضافة إلى 1/2 من وحدة أخرى.',
        uaeExampleEn: 'A UAE recipe might call for 2 1/2 cups of flour to make traditional luqaimat, representing 2 full cups plus half a cup.',
        uaeExampleAr: 'وصفة إماراتية قد تتطلب 2 1/2 كوب من الدقيق لصنع اللقيمات، مما يمثل كوبين كاملين بالإضافة إلى نصف كوب.',
        order: 2
      }
    })
  ])

  // Exercises for Fractions Lesson 1
  const fractionsLesson1Exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: fractionsLesson1Concepts[0].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'Which fraction represents 3 parts out of 8 equal parts?',
        questionAr: 'أي كسر يمثل 3 أجزاء من 8 أجزاء متساوية؟',
        answer: 'B',
        explanationEn: '3 parts out of 8 equal parts is represented as the fraction 3/8.',
        explanationAr: '3 أجزاء من 8 أجزاء متساوية تمثل بالكسر 3/8.',
        difficulty: 1,
        order: 1
      }
    }),
    db.exercise.create({
      data: {
        conceptId: fractionsLesson1Concepts[1].id,
        type: 'MULTIPLE_CHOICE',
        questionEn: 'What is 7/3 as a mixed number?',
        questionAr: 'ما هو 7/3 كعدد كسري؟',
        answer: 'C',
        explanationEn: '7/3 = 2 1/3 because 3 goes into 7 two times (6) with 1 left over.',
        explanationAr: '7/3 = 2 1/3 لأن 3 يدخل في 7 مرتين (6) مع الباقي 1.',
        difficulty: 2,
        order: 2
      }
    })
  ])

  // Exercise Options for Fractions Lesson 1
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson1Exercises[0].id,
        optionEn: 'A) 8/3',
        optionAr: 'أ) 8/3',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson1Exercises[0].id,
        optionEn: 'B) 3/8',
        optionAr: 'ب) 3/8',
        isCorrect: true,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson1Exercises[0].id,
        optionEn: 'C) 8/3',
        optionAr: 'ج) 8/3',
        isCorrect: false,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson1Exercises[0].id,
        optionEn: 'D) 3/5',
        optionAr: 'د) 3/5',
        isCorrect: false,
        order: 4
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson1Exercises[1].id,
        optionEn: 'A) 2 2/3',
        optionAr: 'أ) 2 2/3',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson1Exercises[1].id,
        optionEn: 'B) 3 1/3',
        optionAr: 'ب) 3 1/3',
        isCorrect: false,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson1Exercises[1].id,
        optionEn: 'C) 2 1/3',
        optionAr: 'ج) 2 1/3',
        isCorrect: true,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: fractionsLesson1Exercises[1].id,
        optionEn: 'D) 1 2/3',
        optionAr: 'د) 1 2/3',
        isCorrect: false,
        order: 4
      }
    })
  ])

  console.log('✅ Completed Fractions & Decimals topic (first lesson)')

  console.log('Database seeded with comprehensive content!')
  console.log('Topics created:', topics.length)
  console.log('Lessons created:', integersLessons.length + fractionsLessons.length)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })