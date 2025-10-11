import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@college-erp/database'
import { getServerSession } from 'next-auth'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const courseId = searchParams.get('courseId')
    const semester = searchParams.get('semester')

    if (type === 'courses') {
      const courses = await prisma.course.findMany({
        where: { isActive: true },
        include: {
          subjects: {
            where: { isActive: true },
            include: {
              faculty: {
                include: {
                  user: true
                }
              }
            }
          }
        }
      })
      return NextResponse.json(courses)
    }

    if (type === 'subjects') {
      const where: any = { isActive: true }
      if (courseId) where.courseId = courseId
      if (semester) where.semester = parseInt(semester)

      const subjects = await prisma.subject.findMany({
        where,
        include: {
          course: true,
          faculty: {
            include: {
              user: true
            }
          }
        }
      })
      return NextResponse.json(subjects)
    }

    return NextResponse.json({ error: 'Invalid type parameter' }, { status: 400 })
  } catch (error) {
    console.error('Error fetching academic data:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { type, data } = await request.json()
    
    let result
    if (type === 'course') {
      result = await prisma.course.create({
        data
      })
    } else if (type === 'subject') {
      result = await prisma.subject.create({
        data
      })
    }

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error('Error creating academic record:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
