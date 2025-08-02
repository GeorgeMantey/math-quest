import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const lesson = await db.lesson.findUnique({
      where: { id },
      include: {
        topic: true,
        objectives: {
          orderBy: { order: 'asc' }
        },
        concepts: {
          orderBy: { order: 'asc' }
        }
      }
    })

    if (!lesson) {
      return NextResponse.json(
        { error: 'Lesson not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(lesson)
  } catch (error) {
    console.error('Error fetching lesson:', error)
    return NextResponse.json(
      { error: 'Failed to fetch lesson' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { titleEn, titleAr, descriptionEn, descriptionAr, duration, order } = body

    const lesson = await db.lesson.update({
      where: { id },
      data: {
        ...(titleEn && { titleEn }),
        ...(titleAr && { titleAr }),
        ...(descriptionEn && { descriptionEn }),
        ...(descriptionAr && { descriptionAr }),
        ...(duration && { duration: parseInt(duration) }),
        ...(order !== undefined && { order: parseInt(order) })
      },
      include: {
        topic: true,
        objectives: {
          orderBy: { order: 'asc' }
        },
        concepts: {
          orderBy: { order: 'asc' }
        }
      }
    })

    return NextResponse.json(lesson)
  } catch (error) {
    console.error('Error updating lesson:', error)
    return NextResponse.json(
      { error: 'Failed to update lesson' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await db.lesson.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Lesson deleted successfully' })
  } catch (error) {
    console.error('Error deleting lesson:', error)
    return NextResponse.json(
      { error: 'Failed to delete lesson' },
      { status: 500 }
    )
  }
}