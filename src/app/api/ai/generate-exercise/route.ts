import { NextRequest, NextResponse } from 'next/server'
import { aiService } from '@/lib/ai-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { conceptTitle, conceptDefinition, difficulty, exerciseType, language } = body

    if (!conceptTitle || !conceptDefinition) {
      return NextResponse.json(
        { error: 'Concept title and definition are required' },
        { status: 400 }
      )
    }

    const exercise = await aiService.generateExercise(
      conceptTitle,
      conceptDefinition,
      difficulty || 2,
      exerciseType || 'MULTIPLE_CHOICE',
      language || 'en'
    )

    return NextResponse.json(exercise)
  } catch (error) {
    console.error('Error generating exercise:', error)
    return NextResponse.json(
      { error: 'Failed to generate exercise' },
      { status: 500 }
    )
  }
}