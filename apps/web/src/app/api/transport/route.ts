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
    const route = searchParams.get('route')
    const type = searchParams.get('type')

    const where: any = { isActive: true }
    if (route) where.route = { contains: route }
    if (type) where.type = type

    const vehicles = await prisma.vehicle.findMany({
      where,
      include: {
        bookings: {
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
    })

    return NextResponse.json(vehicles)
  } catch (error) {
    console.error('Error fetching vehicles:', error)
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
    
    const vehicle = await prisma.vehicle.create({
      data
    })

    return NextResponse.json(vehicle, { status: 201 })
  } catch (error) {
    console.error('Error creating vehicle:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
