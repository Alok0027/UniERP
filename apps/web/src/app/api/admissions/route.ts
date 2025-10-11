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
    const status = searchParams.get('status')
    const course = searchParams.get('course')

    const where: any = {}
    if (status) where.status = status
    if (course) where.course = course

    const admissions = await prisma.admissionForm.findMany({
      where,
      include: {
        student: {
          include: {
            user: true
          }
        }
      },
      orderBy: {
        submittedAt: 'desc'
      }
    })

    return NextResponse.json(admissions)
  } catch (error) {
    console.error('Error fetching admissions:', error)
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
    
    const admission = await prisma.admissionForm.create({
      data: {
        ...data,
        submittedAt: new Date()
      }
    })

    return NextResponse.json(admission, { status: 201 })
  } catch (error) {
    console.error('Error creating admission:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
