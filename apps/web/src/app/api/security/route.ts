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
    const severity = searchParams.get('severity')
    const status = searchParams.get('status')

    if (type === 'incidents') {
      const where: any = {}
      if (severity) where.severity = severity
      if (status) where.status = status

      const incidents = await prisma.securityIncident.findMany({
        where,
        orderBy: {
          createdAt: 'desc'
        }
      })
      return NextResponse.json(incidents)
    }

    if (type === 'audit_logs') {
      const logs = await prisma.auditLog.findMany({
        orderBy: {
          timestamp: 'desc'
        },
        take: 100
      })
      return NextResponse.json(logs)
    }

    return NextResponse.json({ error: 'Invalid type parameter' }, { status: 400 })
  } catch (error) {
    console.error('Error fetching security data:', error)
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
    if (type === 'incident') {
      result = await prisma.securityIncident.create({
        data: {
          ...data,
          reportedBy: session.user?.id
        }
      })
    } else if (type === 'audit_log') {
      result = await prisma.auditLog.create({
        data: {
          ...data,
          userId: session.user?.id
        }
      })
    }

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error('Error creating security record:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
