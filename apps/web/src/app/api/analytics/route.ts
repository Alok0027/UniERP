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
    const metric = searchParams.get('metric')
    const period = searchParams.get('period')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    const where: any = {}
    if (metric) where.metric = metric
    if (period) where.period = period
    if (startDate && endDate) {
      where.date = {
        gte: new Date(startDate),
        lte: new Date(endDate)
      }
    }

    const analytics = await prisma.analytics.findMany({
      where,
      orderBy: {
        date: 'desc'
      }
    })

    return NextResponse.json(analytics)
  } catch (error) {
    console.error('Error fetching analytics:', error)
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
    
    const analytic = await prisma.analytics.create({
      data
    })

    return NextResponse.json(analytic, { status: 201 })
  } catch (error) {
    console.error('Error creating analytic:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
