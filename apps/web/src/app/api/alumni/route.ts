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
    const graduationYear = searchParams.get('graduationYear')
    const company = searchParams.get('company')

    const where: any = { isActive: true }
    if (graduationYear) where.graduationYear = parseInt(graduationYear)
    if (company) where.company = { contains: company }

    const alumni = await prisma.alumni.findMany({
      where,
      include: {
        events: {
          include: {
            registrations: true
          }
        },
        donations: {
          orderBy: { donatedAt: 'desc' }
        }
      },
      orderBy: {
        graduationYear: 'desc'
      }
    })

    return NextResponse.json(alumni)
  } catch (error) {
    console.error('Error fetching alumni:', error)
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
    
    const alumni = await prisma.alumni.create({
      data
    })

    return NextResponse.json(alumni, { status: 201 })
  } catch (error) {
    console.error('Error creating alumni record:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
