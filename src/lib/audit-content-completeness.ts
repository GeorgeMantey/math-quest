import { db } from './db'

async function main() {
  console.log('🔍 Auditing content completeness...\n')

  // Get all topics with lessons and concepts
  const topics = await db.topic.findMany({
    include: {
      lessons: {
        include: {
          concepts: {
            include: {
              exercises: true
            }
          },
          objectives: true
        },
        orderBy: {
          order: 'asc'
        }
      }
    },
    orderBy: {
      order: 'asc'
    }
  })

  console.log(`📊 Total topics found: ${topics.length}\n`)

  let totalLessons = 0
  let totalConcepts = 0
  let totalExercises = 0
  let totalObjectives = 0

  const incompleteTopics: typeof topics = []
  const incompleteLessons: any[] = []
  const emptyConcepts: any[] = []

  topics.forEach(topic => {
    let topicHasIssues = false
    console.log(`📚 ${topic.titleEn}`)
    console.log('='.repeat(50))

    topic.lessons.forEach(lesson => {
      totalLessons++
      const lessonExercises = lesson.concepts.reduce((sum, concept) => sum + concept.exercises.length, 0)
      
      console.log(`  📖 ${lesson.titleEn}`)
      console.log(`     Objectives: ${lesson.objectives.length}`)
      console.log(`     Concepts: ${lesson.concepts.length}`)
      console.log(`     Exercises: ${lessonExercises}`)

      // Check for incomplete lesson
      if (lesson.objectives.length === 0) {
        console.log(`     ⚠️  NO LEARNING OBJECTIVES`)
        incompleteLessons.push({ lesson, issue: 'No learning objectives' })
        topicHasIssues = true
      }

      if (lesson.concepts.length === 0) {
        console.log(`     ⚠️  NO CONCEPTS`)
        incompleteLessons.push({ lesson, issue: 'No concepts' })
        topicHasIssues = true
      }

      if (lessonExercises === 0) {
        console.log(`     ⚠️  NO EXERCISES`)
        incompleteLessons.push({ lesson, issue: 'No exercises' })
        topicHasIssues = true
      }

      // Check concepts
      lesson.concepts.forEach(concept => {
        totalConcepts++
        totalExercises += concept.exercises.length

        if (concept.exercises.length === 0) {
          console.log(`       🔍 ${concept.titleEn}: NO EXERCISES`)
          emptyConcepts.push({ concept, lesson, topic })
          topicHasIssues = true
        }

        // Check for empty or low-quality content
        if (concept.definitionEn.length < 20) {
          console.log(`       🔍 ${concept.titleEn}: SHORT DEFINITION (${concept.definitionEn.length} chars)`)
          topicHasIssues = true
        }

        if (concept.exampleEn.length < 10) {
          console.log(`       🔍 ${concept.titleEn}: SHORT EXAMPLE (${concept.exampleEn.length} chars)`)
          topicHasIssues = true
        }

        if (concept.uaeExampleEn.length < 10) {
          console.log(`       🔍 ${concept.titleEn}: SHORT UAE EXAMPLE (${concept.uaeExampleEn.length} chars)`)
          topicHasIssues = true
        }
      })

      totalObjectives += lesson.objectives.length
      console.log('')
    })

    if (topicHasIssues) {
      incompleteTopics.push(topic)
    }

    console.log('')
  })

  console.log('📈 SUMMARY:')
  console.log('='.repeat(50))
  console.log(`Topics: ${topics.length}`)
  console.log(`Lessons: ${totalLessons}`)
  console.log(`Concepts: ${totalConcepts}`)
  console.log(`Exercises: ${totalExercises}`)
  console.log(`Learning Objectives: ${totalObjectives}`)

  console.log(`\n❌ INCOMPLETE CONTENT:`)
  console.log('='.repeat(50))
  
  if (incompleteTopics.length === 0) {
    console.log('✅ All topics are complete!')
  } else {
    console.log(`Topics with issues: ${incompleteTopics.length}`)
    incompleteTopics.forEach(topic => {
      console.log(`- ${topic.titleEn}`)
    })
  }

  if (incompleteLessons.length === 0) {
    console.log('✅ All lessons are complete!')
  } else {
    console.log(`\nLessons with issues: ${incompleteLessons.length}`)
    incompleteLessons.forEach(({ lesson, issue }) => {
      console.log(`- ${lesson.titleEn} (${issue})`)
    })
  }

  if (emptyConcepts.length === 0) {
    console.log('✅ All concepts have exercises!')
  } else {
    console.log(`\nConcepts without exercises: ${emptyConcepts.length}`)
    emptyConcepts.forEach(({ concept, lesson, topic }) => {
      console.log(`- ${topic.titleEn} > ${lesson.titleEn} > ${concept.titleEn}`)
    })
  }

  // Calculate averages
  const avgExercisesPerConcept = totalExercises / totalConcepts
  const avgConceptsPerLesson = totalConcepts / totalLessons
  const avgObjectivesPerLesson = totalObjectives / totalLessons

  console.log(`\n📊 AVERAGES:`)
  console.log('='.repeat(50))
  console.log(`Exercises per concept: ${avgExercisesPerConcept.toFixed(1)}`)
  console.log(`Concepts per lesson: ${avgConceptsPerLesson.toFixed(1)}`)
  console.log(`Objectives per lesson: ${avgObjectivesPerLesson.toFixed(1)}`)

  if (incompleteTopics.length === 0 && incompleteLessons.length === 0 && emptyConcepts.length === 0) {
    console.log(`\n🎉 EXCELLENT! All content is complete and of good quality.`)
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