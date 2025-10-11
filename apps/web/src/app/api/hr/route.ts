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
    const department = searchParams.get('department')
    const designation = searchParams.get('designation')

    const where: any = { isActive: true }
    if (department) where.department = department
    if (designation) where.designation = designation

    const employees = await prisma.employee.findMany({
      where,
      include: {
        user: true,
        payrollRecords: {
          orderBy: { createdAt: 'desc' },
          take: 1
        },
        leaveRecords: {
          where: { status: 'PENDING' }
        },
        performanceReviews: {
          orderBy: { reviewDate: 'desc' },
          take: 1
        }
      }
    })

    return NextResponse.json(employees)
  } catch (error) {
    console.error('Error fetching employees:', error)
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
    
    const employee = await prisma.employee.create({
      data,
      include: {
        user: true
      }
    })

    return NextResponse.json(employee, { status: 201 })
  } catch (error) {
    console.error('Error creating employee:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
