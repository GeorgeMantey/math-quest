import { NextRequest, NextResponse } from 'next/server'
import { aiService } from '@/lib/ai-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { question, studentAnswer, correctAnswer, conceptTitle, language } = body

    if (!question || !studentAnswer || !correctAnswer || !conceptTitle) {
      return NextResponse.json(
        { error: 'Question, student answer, correct answer, and concept title are required' },
        { status: 400 }
      )
    }

    const explanation = await aiService.generateExplanation(
      question,
      studentAnswer,
      correctAnswer,
      conceptTitle,
      language || 'en'
    )

    return NextResponse.json({ explanation })
  } catch (error) {
    console.error('Error generating explanation:', error)
    return NextResponse.json(
      { error: 'Failed to generate explanation' },
      { status: 500 }
    )
  }
}