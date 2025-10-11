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

    const where: any = { isActive: true }
    if (type) where.type = type

    const hostels = await prisma.hostel.findMany({
      where,
      include: {
        rooms: {
          include: {
            allocations: {
              where: { isActive: true },
              include: {
                student: {
                  include: {
                    user: true
                  }
                }
              }
            }
          }
        }
      }
    })

    return NextResponse.json(hostels)
  } catch (error) {
    console.error('Error fetching hostels:', error)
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
    
    const hostel = await prisma.hostel.create({
      data
    })

    return NextResponse.json(hostel, { status: 201 })
  } catch (error) {
    console.error('Error creating hostel:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
