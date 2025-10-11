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
    const search = searchParams.get('search') || ''
    const course = searchParams.get('course') || ''
    const semester = searchParams.get('semester') || ''

    const skip = (page - 1) * limit

    const where = {
      AND: [
        search ? {
          OR: [
            { studentId: { contains: search, mode: 'insensitive' as const } },
            { user: { firstName: { contains: search, mode: 'insensitive' as const } } },
            { user: { lastName: { contains: search, mode: 'insensitive' as const } } },
          ]
        } : {},
        course ? { course: { contains: course, mode: 'insensitive' as const } } : {},
        semester ? { semester: parseInt(semester) } : {},
      ]
    }

    const [students, total] = await Promise.all([
      db.student.findMany({
        where,
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              phone: true,
              isActive: true,
            }
          },
          parent: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true,
                  email: true,
                  phone: true,
                }
              }
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      }),
      db.student.count({ where })
    ])

    const response = {
      students,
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
    console.error('Error fetching students:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(createErrorResponse('Unauthorized'), { status: 401 })
    }

    // Check if user has permission to create students
    if (!['ADMIN', 'SUPER_ADMIN'].includes(session.user.role)) {
      return NextResponse.json(createErrorResponse('Insufficient permissions'), { status: 403 })
    }

    const body = await request.json()
    
    // Create user first
    const user = await db.user.create({
      data: {
        email: body.email,
        password: body.password, // Should be hashed
        firstName: body.firstName,
        lastName: body.lastName,
        phone: body.phone,
        role: 'STUDENT',
      }
    })

    // Create student record
    const student = await db.student.create({
      data: {
        userId: user.id,
        studentId: body.studentId,
        admissionNumber: body.admissionNumber,
        admissionDate: new Date(body.admissionDate),
        course: body.course,
        semester: body.semester,
        section: body.section,
        batch: body.batch,
        category: body.category,
        bloodGroup: body.bloodGroup,
        dateOfBirth: new Date(body.dateOfBirth),
        gender: body.gender,
        nationality: body.nationality || 'Indian',
        religion: body.religion,
        caste: body.caste,
        address: body.address,
        emergencyContact: body.emergencyContact,
        parentId: body.parentId,
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          }
        }
      }
    })

    return NextResponse.json(createSuccessResponse(student, 'Student created successfully'))
  } catch (error) {
    console.error('Error creating student:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}
