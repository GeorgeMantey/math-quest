import { NextRequest, NextResponse } from 'next/server'
import { aiService } from '@/lib/ai-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { conceptTitle, conceptDefinition, language } = body

    if (!conceptTitle || !conceptDefinition) {
      return NextResponse.json(
        { error: 'Concept title and definition are required' },
        { status: 400 }
      )
    }

    const example = await aiService.generateUAEExample(
      conceptTitle,
      conceptDefinition,
      language || 'en'
    )

    return NextResponse.json({ example })
  } catch (error) {
    console.error('Error generating UAE example:', error)
    return NextResponse.json(
      { error: 'Failed to generate UAE example' },
      { status: 500 }
    )
  }
}