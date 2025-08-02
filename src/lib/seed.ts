import { db } from './db'

async function main() {
  console.log('Seeding database...')

  // Create Topics
  const topics = await Promise.all([
    db.topic.create({
      data: {
        titleEn: 'Number Systems',
        titleAr: 'أنظمة الأعداد',
        descriptionEn: 'Understanding integers, rational numbers, and their operations',
        descriptionAr: 'فهم الأعداد الصحيحة والأعداد النسبية وعملياتها',
        color: 'bg-gradient-to-br from-purple-500 to-pink-500',
        icon: 'Calculator',
        order: 1
      }
    }),
    db.topic.create({
      data: {
        titleEn: 'Algebra',
        titleAr: 'الجبر',
        descriptionEn: 'Expressions, equations, and inequalities',
        descriptionAr: 'التعبيرات والمعادلات والمتباينات',
        color: 'bg-gradient-to-br from-blue-500 to-cyan-500',
        icon: 'BookOpen',
        order: 2
      }
    }),
    db.topic.create({
      data: {
        titleEn: 'Geometry',
        titleAr: 'الهندسة',
        descriptionEn: 'Shapes, angles, area, and perimeter',
        descriptionAr: 'الأشكال والزوايا والمساحة والمحيط',
        color: 'bg-gradient-to-br from-green-500 to-emerald-500',
        icon: 'Target',
        order: 3
      }
    })
  ])

  console.log('Created topics:', topics.length)

  // Create Lessons for Number Systems topic
  const numberSystemsLessons = await Promise.all([
    db.lesson.create({
      data: {
        topicId: topics[0].id,
        titleEn: 'Integers and Absolute Value',
        titleAr: 'الأعداد الصحيحة والقيمة المطلقة',
        descriptionEn: 'Understanding positive and negative numbers and their absolute values',
        descriptionAr: 'فهم الأعداد الموجبة والسالبة وقيمها المطلقة',
        duration: 45,
        order: 1
      }
    }),
    db.lesson.create({
      data: {
        topicId: topics[0].id,
        titleEn: 'Rational Numbers',
        titleAr: 'الأعداد النسبية',
        descriptionEn: 'Working with fractions, decimals, and their conversions',
        descriptionAr: 'العمل مع الكسور والأعداد العشرية وتحويلاتها',
        duration: 60,
        order: 2
      }
    })
  ])

  // Create Learning Objectives for first lesson
  await Promise.all([
    db.learningObjective.create({
      data: {
        lessonId: numberSystemsLessons[0].id,
        objectiveEn: 'Identify positive and negative integers on a number line',
        objectiveAr: 'تحديد الأعداد الصحيحة الموجبة والسالبة على خط الأعداد',
        order: 1
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: numberSystemsLessons[0].id,
        objectiveEn: 'Calculate the absolute value of integers',
        objectiveAr: 'حساب القيمة المطلقة للأعداد الصحيحة',
        order: 2
      }
    }),
    db.learningObjective.create({
      data: {
        lessonId: numberSystemsLessons[0].id,
        objectiveEn: 'Compare and order integers using inequality symbols',
        objectiveAr: 'مقارنة وترتيب الأعداد الصحيحة باستخدام رموز المتباينات',
        order: 3
      }
    })
  ])

  // Create Concepts for first lesson
  const concepts = await Promise.all([
    db.concept.create({
      data: {
        lessonId: numberSystemsLessons[0].id,
        titleEn: 'Integers',
        titleAr: 'الأعداد الصحيحة',
        definitionEn: 'Integers are whole numbers that can be positive, negative, or zero. They do not include fractions or decimals.',
        definitionAr: 'الأعداد الصحيحة هي أعداد صحيحة يمكن أن تكون موجبة أو سالبة أو صفر. لا تشمل الكسور أو الأعداد العشرية.',
        exampleEn: 'Examples of integers: -5, -2, 0, 3, 8. These are all whole numbers without fractional or decimal parts.',
        exampleAr: 'أمثلة على الأعداد الصحيحة: -5، -2، 0، 3، 8. كل هذه أعداد صحيحة بدون أجزاء كسرية أو عشرية.',
        uaeExampleEn: 'In UAE, temperature can show integers. Dubai might have 35°C (positive integer) while mountainous areas might show -2°C (negative integer) in winter.',
        uaeExampleAr: 'في الإمارات، يمكن أن تظهر درجة الحرارة أعدادًا صحيحة. قد تكون دبي 35°م (عدد صحيح موجب) بينما قد تظهر المناطق الجبلية -2°م (عدد صحيح سالب) في الشتاء.',
        order: 1
      }
    }),
    db.concept.create({
      data: {
        lessonId: numberSystemsLessons[0].id,
        titleEn: 'Absolute Value',
        titleAr: 'القيمة المطلقة',
        definitionEn: 'The absolute value of a number is its distance from zero on the number line, regardless of direction. It is always positive or zero.',
        definitionAr: 'القيمة المطلقة للعدد هي مسافته من الصفر على خط الأعداد، بغض النظر عن الاتجاه. هي دائمًا موجبة أو صفر.',
        exampleEn: '|5| = 5 and |-5| = 5. Both numbers are 5 units away from zero on the number line.',
        exampleAr: '|5| = 5 و |-5| = 5. كلا العددين يبعدان 5 وحدات عن الصفر على خط الأعداد.',
        uaeExampleEn: 'When measuring distances between UAE cities like Abu Dhabi and Dubai, we use absolute value. The distance is always positive regardless of direction.',
        uaeExampleAr: 'عند قياس المسافات بين مدن الإمارات مثل أبوظبي ودبي، نستخدم القيمة المطلقة. المسافة دائمًا موجبة بغض النظر عن الاتجاه.',
        order: 2
      }
    })
  ])

  // Create Exercises for first concept
  const exercises = await Promise.all([
    db.exercise.create({
      data: {
        conceptId: concepts[0].id,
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
        conceptId: concepts[0].id,
        type: 'NUMERICAL_ANSWER',
        questionEn: 'What is the absolute value of -12?',
        questionAr: 'ما هي القيمة المطلقة لـ -12؟',
        answer: '12',
        explanationEn: 'The absolute value of -12 is 12 because it is 12 units away from zero on the number line.',
        explanationAr: 'القيمة المطلقة لـ -12 هي 12 لأنها تبعد 12 وحدة عن الصفر على خط الأعداد.',
        difficulty: 1,
        order: 2
      }
    })
  ])

  // Create Exercise Options for multiple choice question
  await Promise.all([
    db.exerciseOption.create({
      data: {
        exerciseId: exercises[0].id,
        optionEn: 'A) -7',
        optionAr: 'أ) -7',
        isCorrect: false,
        order: 1
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: exercises[0].id,
        optionEn: 'B) 0',
        optionAr: 'ب) 0',
        isCorrect: false,
        order: 2
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: exercises[0].id,
        optionEn: 'C) 3.5',
        optionAr: 'ج) 3.5',
        isCorrect: true,
        order: 3
      }
    }),
    db.exerciseOption.create({
      data: {
        exerciseId: exercises[0].id,
        optionEn: 'D) 15',
        optionAr: 'د) 15',
        isCorrect: false,
        order: 4
      }
    })
  ])

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })