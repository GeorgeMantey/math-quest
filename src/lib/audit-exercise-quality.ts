import { db } from './db'

async function main() {
  console.log('🔍 Auditing exercise quality...\n')

  // Get all exercises with their concept info
  const exercises = await db.exercise.findMany({
    include: {
      concept: {
        include: {
          lesson: {
            include: {
              topic: true
            }
          }
        }
      },
      options: true
    },
    orderBy: {
      order: 'asc'
    }
  })

  console.log(`📊 Total exercises found: ${exercises.length}\n`)

  const placeholderExercises: typeof exercises = []
  const lowQualityExercises: typeof exercises = []
  const goodQualityExercises: typeof exercises = []

  exercises.forEach(exercise => {
    // Check for placeholder content
    const isPlaceholder = 
      exercise.questionEn.toLowerCase().includes('placeholder') ||
      exercise.questionEn.toLowerCase().includes('coming soon') ||
      exercise.questionEn.toLowerCase().includes('todo') ||
      exercise.questionEn.toLowerCase().includes('empty') ||
      exercise.questionEn.length < 10 ||
      exercise.explanationEn.length < 20

    // Check for low quality content
    const isLowQuality = 
      exercise.questionEn.length < 20 ||
      exercise.explanationEn.length < 30 ||
      (exercise.type === 'MULTIPLE_CHOICE' && exercise.options.length < 2) ||
      (exercise.type === 'MULTIPLE_CHOICE' && !exercise.options.some(opt => opt.isCorrect))

    if (isPlaceholder) {
      placeholderExercises.push(exercise)
    } else if (isLowQuality) {
      lowQualityExercises.push(exercise)
    } else {
      goodQualityExercises.push(exercise)
    }
  })

  console.log('❌ PLACEHOLDER exercises (need immediate replacement):')
  console.log('='.repeat(60))
  if (placeholderExercises.length === 0) {
    console.log('✅ No placeholder exercises found!')
  } else {
    placeholderExercises.forEach((exercise, index) => {
      console.log(`${index + 1}. ${exercise.concept.lesson.topic.titleEn} > ${exercise.concept.lesson.titleEn} > ${exercise.concept.titleEn}`)
      console.log(`   Exercise ID: ${exercise.id}`)
      console.log(`   Type: ${exercise.type}`)
      console.log(`   Question: "${exercise.questionEn}"`)
      console.log(`   Explanation: "${exercise.explanationEn}"`)
      console.log(`   Options: ${exercise.options.length}`)
      console.log('')
    })
  }

  console.log('\n⚠️  LOW QUALITY exercises (need improvement):')
  console.log('='.repeat(60))
  if (lowQualityExercises.length === 0) {
    console.log('✅ No low quality exercises found!')
  } else {
    lowQualityExercises.forEach((exercise, index) => {
      console.log(`${index + 1}. ${exercise.concept.lesson.topic.titleEn} > ${exercise.concept.lesson.titleEn} > ${exercise.concept.titleEn}`)
      console.log(`   Exercise ID: ${exercise.id}`)
      console.log(`   Type: ${exercise.type}`)
      console.log(`   Question length: ${exercise.questionEn.length}`)
      console.log(`   Explanation length: ${exercise.explanationEn.length}`)
      console.log(`   Options: ${exercise.options.length}`)
      console.log(`   Question: "${exercise.questionEn}"`)
      console.log('')
    })
  }

  console.log('\n✅ GOOD QUALITY exercises:')
  console.log('='.repeat(60))
  console.log(`Total good quality exercises: ${goodQualityExercises.length}`)

  console.log(`\n📈 Summary:`)
  console.log(`Total exercises: ${exercises.length}`)
  console.log(`Placeholder exercises: ${placeholderExercises.length}`)
  console.log(`Low quality exercises: ${lowQualityExercises.length}`)
  console.log(`Good quality exercises: ${goodQualityExercises.length}`)

  if (placeholderExercises.length > 0) {
    console.log(`\n🚨 URGENT: Need to replace ${placeholderExercises.length} placeholder exercises`)
  }
  if (lowQualityExercises.length > 0) {
    console.log(`\n⚠️  RECOMMENDED: Improve ${lowQualityExercises.length} low quality exercises`)
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })