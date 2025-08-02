import { NextRequest, NextResponse } from 'next/server'
import { aiService } from '@/lib/ai-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { studentPerformance, language } = body

    if (!studentPerformance || !Array.isArray(studentPerformance)) {
      return NextResponse.json(
        { error: 'Student performance data is required and must be an array' },
        { status: 400 }
      )
    }

    const learningPath = await aiService.generatePersonalizedLearningPath(
      studentPerformance,
      language || 'en'
    )

    return NextResponse.json(learningPath)
  } catch (error) {
    console.error('Error generating learning path:', error)
    return NextResponse.json(
      { error: 'Failed to generate learning path' },
      { status: 500 }
    )
  }
}