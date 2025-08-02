import { readFileSync, writeFileSync } from 'fs'
import { db } from './db'

async function main() {
  console.log('🔧 Updating lesson page with database-driven practice questions...\n')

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
  const newFunction = `// Database-driven practice questions - Auto-generated on ${new Date().toISOString()}
const getPracticeQuestions = (conceptTitle: string) => {
  const questionsMap: Record<string, any[]> = ${JSON.stringify(questionsMap, null, 2)}
  
  return questionsMap[conceptTitle] || []
}`

  // Read the current lesson page
  const lessonPagePath = '/home/z/my-project/src/app/lesson/[id]/page.tsx'
  let currentContent = readFileSync(lessonPagePath, 'utf-8')

  // Find and replace the old function
  const oldFunctionStart = currentContent.indexOf('// Sample practice questions for each concept type')
  const oldFunctionEnd = currentContent.indexOf('return questionsMap[conceptTitle] || []')
  
  if (oldFunctionStart === -1 || oldFunctionEnd === -1) {
    console.log('❌ Could not find the old function to replace')
    return
  }

  // Find the end of the function (closing brace and return statement)
  const functionEnd = currentContent.indexOf('}', oldFunctionEnd)
  if (functionEnd === -1) {
    console.log('❌ Could not find the end of the old function')
    return
  }

  // Replace the old function with the new one
  const newContent = 
    currentContent.substring(0, oldFunctionStart) +
    newFunction +
    currentContent.substring(functionEnd + 1)

  // Write the updated content back to the file
  writeFileSync(lessonPagePath, newContent, 'utf-8')

  console.log(`✅ Successfully updated lesson page`)
  console.log(`📝 Replaced hardcoded practice questions with database-driven ones`)
  console.log(`🔧 Updated ${Object.keys(questionsMap).length} concepts with real exercises`)
  console.log(`✨ All "Coming soon" messages should now be resolved!`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })