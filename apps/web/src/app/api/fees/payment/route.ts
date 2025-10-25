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

    const body = await request.json()
    const { feeRecordId, amount, paymentMethod, transactionId } = body

    // Get the fee record
    const feeRecord = await db.feeRecord.findUnique({
      where: { id: feeRecordId },
      include: {
        student: {
          include: {
            user: true
          }
        }
      }
    })

    if (!feeRecord) {
      return NextResponse.json(createErrorResponse('Fee record not found'), { status: 404 })
    }

    // Check if user has permission to make payment for this record
    if (session.user.role === 'STUDENT' && feeRecord.student.userId !== session.user.id) {
      return NextResponse.json(createErrorResponse('Insufficient permissions'), { status: 403 })
    }

    if (session.user.role === 'PARENT' && feeRecord.student.parentId !== session.user.parent?.id) {
      return NextResponse.json(createErrorResponse('Insufficient permissions'), { status: 403 })
    }

    // Calculate new amounts (convert Decimal to number for arithmetic)
    const newPaidAmount = Number(feeRecord.paidAmount) + amount
    const newDueAmount = Number(feeRecord.totalAmount) - newPaidAmount

    if (newPaidAmount > feeRecord.totalAmount) {
      return NextResponse.json(createErrorResponse('Payment amount exceeds due amount'), { status: 400 })
    }

    // Determine new status
    let newStatus = feeRecord.status
    if (newDueAmount === 0) {
      newStatus = 'PAID'
    } else if (newPaidAmount > 0) {
      newStatus = 'PENDING' // Could be PARTIAL if you have that status
    }

    // Update fee record
    const updatedFeeRecord = await db.feeRecord.update({
      where: { id: feeRecordId },
      data: {
        paidAmount: newPaidAmount,
        dueAmount: newDueAmount,
        status: newStatus,
        paymentMethod,
        transactionId,
        paidAt: newDueAmount === 0 ? new Date() : feeRecord.paidAt,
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

    return NextResponse.json(createSuccessResponse(updatedFeeRecord, 'Payment processed successfully'))
  } catch (error) {
    console.error('Error processing payment:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}
