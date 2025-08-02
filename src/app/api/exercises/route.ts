import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const conceptId = searchParams.get('conceptId')
    const lessonId = searchParams.get('lessonId')

    const exercises = await db.exercise.findMany({
      where: conceptId ? { conceptId } : lessonId ? { concept: { lessonId } } : {},
      include: {
        concept: {
          include: {
            lesson: true
          }
        },
        options: {
          orderBy: { order: 'asc' }
        }
      },
      orderBy: { order: 'asc' }
    })

    return NextResponse.json(exercises)
  } catch (error) {
    console.error('Error fetching exercises:', error)
    return NextResponse.json(
      { error: 'Failed to fetch exercises' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { conceptId, type, questionEn, questionAr, answer, explanationEn, explanationAr, difficulty, order } = body

    const exercise = await db.exercise.create({
      data: {
        conceptId,
        type,
        questionEn,
        questionAr,
        answer,
        explanationEn,
        explanationAr,
        difficulty: parseInt(difficulty) || 1,
        order: parseInt(order) || 0
      },
      include: {
        concept: {
          include: {
            lesson: true
          }
        },
        options: true
      }
    })

    return NextResponse.json(exercise, { status: 201 })
  } catch (error) {
    console.error('Error creating exercise:', error)
    return NextResponse.json(
      { error: 'Failed to create exercise' },
      { status: 500 }
    )
  }
}