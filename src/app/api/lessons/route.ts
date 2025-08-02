import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const topicId = searchParams.get('topicId')

    const lessons = await db.lesson.findMany({
      where: topicId ? { topicId } : {},
      include: {
        topic: true,
        objectives: {
          orderBy: { order: 'asc' }
        },
        concepts: {
          orderBy: { order: 'asc' }
        },
        _count: {
          select: {
            concepts: true,
            objectives: true
          }
        }
      },
      orderBy: { order: 'asc' }
    })

    return NextResponse.json(lessons)
  } catch (error) {
    console.error('Error fetching lessons:', error)
    return NextResponse.json(
      { error: 'Failed to fetch lessons' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topicId, titleEn, titleAr, descriptionEn, descriptionAr, duration, order } = body

    const lesson = await db.lesson.create({
      data: {
        topicId,
        titleEn,
        titleAr,
        descriptionEn,
        descriptionAr,
        duration: parseInt(duration) || 60,
        order: parseInt(order) || 0
      },
      include: {
        topic: true,
        objectives: true,
        concepts: true
      }
    })

    return NextResponse.json(lesson, { status: 201 })
  } catch (error) {
    console.error('Error creating lesson:', error)
    return NextResponse.json(
      { error: 'Failed to create lesson' },
      { status: 500 }
    )
  }
}