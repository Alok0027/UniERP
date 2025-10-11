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
    const status = searchParams.get('status')
    const period = searchParams.get('period')

    const where: any = {}
    if (type) where.type = type
    if (status) where.status = status
    if (period) where.period = period

    const reports = await prisma.complianceReport.findMany({
      where,
      orderBy: {
        createdAt: 'desc'
      }
    })

    // Also fetch accreditation metrics
    const metrics = await prisma.accreditationMetric.findMany({
      where: period ? { period } : {},
      orderBy: {
        lastUpdated: 'desc'
      }
    })

    return NextResponse.json({ reports, metrics })
  } catch (error) {
    console.error('Error fetching compliance data:', error)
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
    if (type === 'report') {
      result = await prisma.complianceReport.create({
        data
      })
    } else if (type === 'metric') {
      result = await prisma.accreditationMetric.create({
        data
      })
    }

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error('Error creating compliance data:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
