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
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0]
    const subjectId = searchParams.get('subjectId')
    const studentId = searchParams.get('studentId')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    const skip = (page - 1) * limit

    const where = {
      AND: [
        { date: new Date(date) },
        subjectId ? { subjectId } : {},
        studentId ? { studentId } : {},
      ]
    }

    const [attendanceRecords, total] = await Promise.all([
      db.attendanceRecord.findMany({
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
                }
              }
            }
          },
          subject: {
            select: {
              name: true,
              code: true,
            }
          },
          faculty: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true,
                }
              }
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      }),
      db.attendanceRecord.count({ where })
    ])

    const response = {
      attendanceRecords,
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
    console.error('Error fetching attendance:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(createErrorResponse('Unauthorized'), { status: 401 })
    }

    // Check if user has permission to mark attendance
    if (!['ADMIN', 'SUPER_ADMIN', 'FACULTY', 'HOD'].includes(session.user.role)) {
      return NextResponse.json(createErrorResponse('Insufficient permissions'), { status: 403 })
    }

    const body = await request.json()
    
    // Check if attendance already exists for this student, subject, and date
    const existingAttendance = await db.attendanceRecord.findUnique({
      where: {
        studentId_subjectId_date: {
          studentId: body.studentId,
          subjectId: body.subjectId,
          date: new Date(body.date)
        }
      }
    })

    if (existingAttendance) {
      // Update existing attendance
      const updatedAttendance = await db.attendanceRecord.update({
        where: {
          id: existingAttendance.id
        },
        data: {
          status: body.status,
          remarks: body.remarks,
        },
        include: {
          student: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true,
                }
              }
            }
          },
          subject: {
            select: {
              name: true,
              code: true,
            }
          }
        }
      })

      return NextResponse.json(createSuccessResponse(updatedAttendance, 'Attendance updated successfully'))
    } else {
      // Create new attendance record
      const attendance = await db.attendanceRecord.create({
        data: {
          studentId: body.studentId,
          subjectId: body.subjectId,
          facultyId: body.facultyId,
          date: new Date(body.date),
          status: body.status,
          remarks: body.remarks,
        },
        include: {
          student: {
            include: {
              user: {
                select: {
                  firstName: true,
                  lastName: true,
                }
              }
            }
          },
          subject: {
            select: {
              name: true,
              code: true,
            }
          }
        }
      })

      return NextResponse.json(createSuccessResponse(attendance, 'Attendance marked successfully'))
    }
  } catch (error) {
    console.error('Error marking attendance:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}

// Bulk attendance marking
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(createErrorResponse('Unauthorized'), { status: 401 })
    }

    if (!['ADMIN', 'SUPER_ADMIN', 'FACULTY', 'HOD'].includes(session.user.role)) {
      return NextResponse.json(createErrorResponse('Insufficient permissions'), { status: 403 })
    }

    const body = await request.json()
    const { attendanceData, subjectId, facultyId, date } = body

    const attendanceRecords = await Promise.all(
      attendanceData.map(async (record: any) => {
        return db.attendanceRecord.upsert({
          where: {
            studentId_subjectId_date: {
              studentId: record.studentId,
              subjectId: subjectId,
              date: new Date(date)
            }
          },
          update: {
            status: record.status,
            remarks: record.remarks,
          },
          create: {
            studentId: record.studentId,
            subjectId: subjectId,
            facultyId: facultyId,
            date: new Date(date),
            status: record.status,
            remarks: record.remarks,
          }
        })
      })
    )

    return NextResponse.json(createSuccessResponse(attendanceRecords, 'Bulk attendance marked successfully'))
  } catch (error) {
    console.error('Error marking bulk attendance:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}
