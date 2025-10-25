import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'
import { createSuccessResponse, createErrorResponse, handleApiError } from '@college-erp/utils'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(createErrorResponse('Unauthorized'), { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const status = searchParams.get('status')
    const course = searchParams.get('course')
    const academicYear = searchParams.get('academicYear') || '2023-2024'
    const studentId = searchParams.get('studentId')

    const skip = (page - 1) * limit

    const where = {
      AND: [
        { academicYear },
        status ? { status: status as any } : {},
        course ? { student: { course: { contains: course, mode: 'insensitive' as const } } } : {},
        studentId ? { studentId } : {},
        // If user is a student, only show their own records
        session.user.role === 'STUDENT' ? { student: { userId: session.user.id } } : {},
        // If user is a parent, only show their children's records
        session.user.role === 'PARENT' ? { student: { parentId: session.user.parent?.id } } : {},
      ]
    } as any

    const [feeRecords, total] = await Promise.all([
      db.feeRecord.findMany({
        where,
        skip,
        take: limit,
        include: {
          student: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true,
                  email: true,
                }
              }
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      }),
      db.feeRecord.count({ where })
    ])

    const response = {
      feeRecords,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      }
    }

    return NextResponse.json(createSuccessResponse(response))
  } catch (error) {
    console.error('Error fetching fee records:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(createErrorResponse('Unauthorized'), { status: 401 })
    }

    // Check if user has permission to create fee records
    if (!['ADMIN', 'SUPER_ADMIN'].includes(session.user.role)) {
      return NextResponse.json(createErrorResponse('Insufficient permissions'), { status: 403 })
    }

    const body = await request.json()
    
    const feeRecord = await db.feeRecord.create({
      data: {
        studentId: body.studentId,
        semester: body.semester,
        academicYear: body.academicYear,
        totalAmount: body.totalAmount,
        dueAmount: body.totalAmount, // Initially, due amount equals total amount
        dueDate: new Date(body.dueDate),
        status: 'PENDING',
      },
      include: {
        student: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
                email: true,
              }
            }
          }
        }
      }
    })

    return NextResponse.json(createSuccessResponse(feeRecord, 'Fee record created successfully'))
  } catch (error) {
    console.error('Error creating fee record:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}
