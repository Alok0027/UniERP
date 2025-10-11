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
    const semester = searchParams.get('semester')
    const examType = searchParams.get('examType')
    const subjectId = searchParams.get('subjectId')

    const where: any = { isActive: true }
    if (semester) where.semester = parseInt(semester)
    if (examType) where.examType = examType
    if (subjectId) where.subjectId = subjectId

    const examinations = await prisma.examination.findMany({
      where,
      include: {
        subject: true,
        faculty: {
          include: {
            user: true
          }
        },
        examResults: {
          include: {
            student: {
              include: {
                user: true
              }
            }
          }
        }
      },
      orderBy: {
        date: 'asc'
      }
    })

    return NextResponse.json(examinations)
  } catch (error) {
    console.error('Error fetching examinations:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const data = await request.json()
    
    const examination = await prisma.examination.create({
      data,
      include: {
        subject: true,
        faculty: {
          include: {
            user: true
          }
        }
      }
    })

    return NextResponse.json(examination, { status: 201 })
  } catch (error) {
    console.error('Error creating examination:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
