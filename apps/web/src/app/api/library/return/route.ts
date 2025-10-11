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

    // Check if user has permission to process returns
    if (!['ADMIN', 'SUPER_ADMIN', 'STAFF'].includes(session.user.role)) {
      return NextResponse.json(createErrorResponse('Insufficient permissions'), { status: 403 })
    }

    const body = await request.json()
    const { libraryRecordId, condition = 'GOOD' } = body

    // Get the library record
    const libraryRecord = await db.libraryRecord.findUnique({
      where: { id: libraryRecordId },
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

    if (!libraryRecord) {
      return NextResponse.json(createErrorResponse('Library record not found'), { status: 404 })
    }

    if (libraryRecord.status !== 'ISSUED') {
      return NextResponse.json(createErrorResponse('Book is not currently issued'), { status: 400 })
    }

    // Calculate fine if overdue
    const currentDate = new Date()
    const dueDate = new Date(libraryRecord.dueDate)
    let fine = 0

    if (currentDate > dueDate) {
      const overdueDays = Math.ceil((currentDate.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24))
      fine = overdueDays * 5 // ₹5 per day fine
    }

    // Additional fine for damaged books
    if (condition === 'DAMAGED') {
      fine += 100 // Additional ₹100 for damage
    } else if (condition === 'LOST') {
      fine += 500 // Additional ₹500 for lost book
    }

    // Update library record and book availability in a transaction
    const result = await db.$transaction(async (tx) => {
      // Update library record
      const updatedRecord = await tx.libraryRecord.update({
        where: { id: libraryRecordId },
        data: {
          returnedAt: currentDate,
          fine: fine,
          status: 'RETURNED',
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

      // Update book availability (only if not lost)
      if (condition !== 'LOST') {
        await tx.book.update({
          where: { id: libraryRecord.bookId },
          data: {
            availableCopies: {
              increment: 1
            }
          }
        })
      }

      return updatedRecord
    })

    return NextResponse.json(createSuccessResponse(result, 'Book returned successfully'))
  } catch (error) {
    console.error('Error returning book:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}
