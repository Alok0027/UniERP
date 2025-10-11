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
    const section = searchParams.get('section')
    const facultyId = searchParams.get('facultyId')

    const where: any = { isActive: true }
    if (semester) where.semester = parseInt(semester)
    if (section) where.section = section
    if (facultyId) where.facultyId = facultyId

    const timetable = await prisma.timetableSlot.findMany({
      where,
      include: {
        subject: true,
        faculty: {
          include: {
            user: true
          }
        }
      },
      orderBy: [
        { dayOfWeek: 'asc' },
        { startTime: 'asc' }
      ]
    })

    return NextResponse.json(timetable)
  } catch (error) {
    console.error('Error fetching timetable:', error)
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
    
    const slot = await prisma.timetableSlot.create({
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

    return NextResponse.json(slot, { status: 201 })
  } catch (error) {
    console.error('Error creating timetable slot:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
