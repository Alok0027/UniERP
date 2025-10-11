import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { amount, upiId, feeRecordId, description } = body

    // Generate UPI payment link
    const merchantId = process.env.UPI_MERCHANT_ID || 'COLLEGE@upi'
    const merchantName = process.env.UPI_MERCHANT_NAME || 'College ERP System'
    const transactionId = `TXN${Date.now()}`
    
    const upiLink = `upi://pay?pa=${merchantId}&pn=${encodeURIComponent(merchantName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(description)}&tr=${transactionId}`

    // Store payment intent in database
    const transaction = await db.paymentTransaction.create({
      data: {
        orderId: transactionId,
        amount: amount,
        currency: 'INR',
        status: 'PENDING',
        paymentMethod: 'UPI',
        userId: session.user.id,
        feeRecordId,
        metadata: {
          upiId,
          upiLink,
          description,
          merchantId
        }
      }
    })

    return NextResponse.json({
      transactionId,
      upiLink,
      qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiLink)}`,
      amount,
      merchantName
    })

  } catch (error) {
    console.error('UPI payment creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create UPI payment' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { transactionId, upiTransactionId, status, feeRecordId } = body

    // Update payment transaction
    const transaction = await db.paymentTransaction.update({
      where: { orderId: transactionId },
      data: {
        status: status === 'SUCCESS' ? 'COMPLETED' : 'FAILED',
        paymentId: upiTransactionId,
        completedAt: status === 'SUCCESS' ? new Date() : null,
        metadata: {
          upiTransactionId,
          status
        }
      }
    })

    // Update fee record if payment successful
    if (status === 'SUCCESS' && feeRecordId) {
      await db.feeRecord.update({
        where: { id: feeRecordId },
        data: {
          status: 'PAID',
          paidAmount: transaction.amount,
          dueAmount: 0,
          paidAt: new Date(),
          paymentMethod: 'UPI',
          transactionId: upiTransactionId
        }
      })
    }

    return NextResponse.json({
      success: status === 'SUCCESS',
      transactionId,
      upiTransactionId
    })

  } catch (error) {
    console.error('UPI payment update error:', error)
    return NextResponse.json(
      { error: 'Failed to update UPI payment' },
      { status: 500 }
    )
  }
}
