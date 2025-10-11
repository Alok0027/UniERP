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
    const moduleId = searchParams.get('moduleId')
    const isActive = searchParams.get('isActive')

    if (moduleId) {
      // Get specific module with its records
      const module = await prisma.customModule.findUnique({
        where: { id: moduleId },
        include: {
          records: {
            orderBy: { createdAt: 'desc' }
          }
        }
      })
      return NextResponse.json(module)
    }

    // Get all modules
    const where: any = {}
    if (isActive) where.isActive = isActive === 'true'

    const modules = await prisma.customModule.findMany({
      where,
      include: {
        records: {
          take: 5,
          orderBy: { createdAt: 'desc' }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(modules)
  } catch (error) {
    console.error('Error fetching custom modules:', error)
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
    if (type === 'module') {
      result = await prisma.customModule.create({
        data: {
          ...data,
          createdBy: session.user?.id
        }
      })
    } else if (type === 'record') {
      result = await prisma.customRecord.create({
        data: {
          ...data,
          createdBy: session.user?.id
        }
      })
    }

    return NextResponse.json(result, { status: 201 })
  } catch (error) {
    console.error('Error creating custom module/record:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
