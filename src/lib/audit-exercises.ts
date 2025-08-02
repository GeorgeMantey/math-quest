import { db } from './db'

async function main() {
  console.log('🔍 Auditing exercises database...\n')

  // Get all concepts with their lesson and topic info
  const concepts = await db.concept.findMany({
    include: {
      lesson: {
        include: {
          topic: true
        }
      },
      exercises: {
        include: {
          options: true
        }
      }
    },
    orderBy: {
      order: 'asc'
    }
  })

  console.log(`📊 Total concepts found: ${concepts.length}\n`)

  const conceptsWithoutExercises: typeof concepts = []
  const conceptsWithExercises: typeof concepts = []

  concepts.forEach(concept => {
    if (concept.exercises.length === 0) {
      conceptsWithoutExercises.push(concept)
    } else {
      conceptsWithExercises.push(concept)
    }
  })

  console.log('❌ Concepts WITHOUT exercises:')
  console.log('='.repeat(50))
  if (conceptsWithoutExercises.length === 0) {
    console.log('✅ All concepts have exercises!')
  } else {
    conceptsWithoutExercises.forEach((concept, index) => {
      console.log(`${index + 1}. ${concept.lesson.topic.titleEn} > ${concept.lesson.titleEn} > ${concept.titleEn}`)
      console.log(`   Concept ID: ${concept.id}`)
      console.log(`   Lesson ID: ${concept.lesson.id}`)
      console.log(`   Topic ID: ${concept.lesson.topic.id}`)
      console.log('')
    })
  }

  console.log('\n✅ Concepts WITH exercises:')
  console.log('='.repeat(50))
  conceptsWithExercises.forEach((concept, index) => {
    console.log(`${index + 1}. ${concept.lesson.topic.titleEn} > ${concept.lesson.titleEn} > ${concept.titleEn}`)
    console.log(`   Exercises: ${concept.exercises.length}`)
    console.log(`   Concept ID: ${concept.id}`)
    console.log('')
  })

  console.log(`\n📈 Summary:`)
  console.log(`Total concepts: ${concepts.length}`)
  console.log(`Concepts with exercises: ${conceptsWithExercises.length}`)
  console.log(`Concepts without exercises: ${conceptsWithoutExercises.length}`)

  if (conceptsWithoutExercises.length > 0) {
    console.log(`\n⚠️  Need to create exercises for ${conceptsWithoutExercises.length} concepts`)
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