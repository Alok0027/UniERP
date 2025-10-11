import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'
import { createSuccessResponse, createErrorResponse, handleApiError } from '@college-erp/utils'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(createErrorResponse('Unauthorized'), { status: 401 })
    }

    // Check if user has permission to issue books
    if (!['ADMIN', 'SUPER_ADMIN', 'STAFF'].includes(session.user.role)) {
      return NextResponse.json(createErrorResponse('Insufficient permissions'), { status: 403 })
    }

    const body = await request.json()
    const { studentId, bookId, dueDate } = body

    // Check if book is available
    const book = await db.book.findUnique({
      where: { id: bookId }
    })

    if (!book) {
      return NextResponse.json(createErrorResponse('Book not found'), { status: 404 })
    }

    if (book.availableCopies <= 0) {
      return NextResponse.json(createErrorResponse('Book not available'), { status: 400 })
    }

    // Check if student exists
    const student = await db.student.findUnique({
      where: { id: studentId },
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
          }
        }
      }
    })

    if (!student) {
      return NextResponse.json(createErrorResponse('Student not found'), { status: 404 })
    }

    // Check if student already has this book issued
    const existingIssue = await db.libraryRecord.findFirst({
      where: {
        studentId,
        bookId,
        status: 'ISSUED'
      }
    })

    if (existingIssue) {
      return NextResponse.json(createErrorResponse('Book already issued to this student'), { status: 400 })
    }

    // Create library record and update book availability in a transaction
    const result = await db.$transaction(async (tx) => {
      // Create library record
      const libraryRecord = await tx.libraryRecord.create({
        data: {
          studentId,
          bookId,
          dueDate: new Date(dueDate),
          status: 'ISSUED',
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
          },
          book: {
            select: {
              title: true,
              author: true,
              isbn: true,
            }
          }
        }
      })

      // Update book availability
      await tx.book.update({
        where: { id: bookId },
        data: {
          availableCopies: {
            decrement: 1
          }
        }
      })

      return libraryRecord
    })

    return NextResponse.json(createSuccessResponse(result, 'Book issued successfully'))
  } catch (error) {
    console.error('Error issuing book:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}
