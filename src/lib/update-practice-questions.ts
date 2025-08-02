import { db } from './db'

async function main() {
  console.log('🔧 Generating updated practice questions function...\n')

  // Get all concepts with their exercises from the database
  const concepts = await db.concept.findMany({
    include: {
      exercises: {
        include: {
          options: true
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

  console.log(`📊 Found ${concepts.length} concepts with exercises\n`)

  // Generate the practice questions mapping
  const questionsMap: Record<string, any[]> = {}

  concepts.forEach(concept => {
    const practiceQuestions = concept.exercises.map(exercise => {
      const baseQuestion: any = {
        id: exercise.id,
        type: exercise.type.toLowerCase() as 'multiple-choice' | 'input' | 'true-false',
        questionEn: exercise.questionEn,
        questionAr: exercise.questionAr,
        correctAnswer: exercise.answer,
        explanationEn: exercise.explanationEn,
        explanationAr: exercise.explanationAr,
        difficulty: exercise.difficulty <= 2 ? 'easy' : exercise.difficulty <= 4 ? 'medium' : 'hard'
      }

      // Add UAE context if available
      if (concept.uaeExampleEn && concept.uaeExampleAr) {
        baseQuestion.uaeContextEn = concept.uaeExampleEn
        baseQuestion.uaeContextAr = concept.uaeExampleAr
      }

      // Add options for multiple choice questions
      if (exercise.type === 'MULTIPLE_CHOICE' && exercise.options.length > 0) {
        baseQuestion.options = exercise.options.map(option => ({
          id: option.id,
          textEn: option.optionEn,
          textAr: option.optionAr,
          correct: option.isCorrect
        }))
      }

      return baseQuestion
    })

    if (practiceQuestions.length > 0) {
      questionsMap[concept.titleEn] = practiceQuestions
      console.log(`✅ ${concept.titleEn}: ${practiceQuestions.length} exercises`)
    }
  })

  // Generate the updated function content
  const functionContent = `// Database-driven practice questions - Auto-generated on ${new Date().toISOString()}
const getPracticeQuestions = (conceptTitle: string) => {
  const questionsMap: Record<string, any[]> = ${JSON.stringify(questionsMap, null, 2)}
  
  return questionsMap[conceptTitle] || []
}`

  console.log(`\n✅ Generated updated practice questions function`)
  console.log(`📝 Function covers ${Object.keys(questionsMap).length} concepts`)
  console.log(`🔧 Replace the existing getPracticeQuestions function in /src/app/lesson/[id]/page.tsx with this content:\n`)
  console.log(functionContent)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })