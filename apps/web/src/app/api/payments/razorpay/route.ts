import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'
import Razorpay from 'razorpay'
import crypto from 'crypto'

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { amount, currency = 'INR', receipt, feeRecordId, description } = body

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount: amount * 100, // Convert to paise
      currency,
      receipt,
      notes: {
        feeRecordId,
        userId: session.user.id,
        description
      }
    })

    // Store payment intent in database
    await db.paymentTransaction.create({
      data: {
        orderId: order.id,
        amount: amount,
        currency,
        status: 'PENDING',
        paymentMethod: 'RAZORPAY',
        userId: session.user.id,
        feeRecordId,
        metadata: {
          razorpayOrderId: order.id,
          receipt,
          description
        }
      }
    })

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID
    })

  } catch (error) {
    console.error('Razorpay order creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create payment order' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature,
      feeRecordId 
    } = body

    // Verify payment signature
    const sign = razorpay_order_id + "|" + razorpay_payment_id
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(sign.toString())
      .digest("hex")

    if (razorpay_signature !== expectedSign) {
      return NextResponse.json(
        { error: 'Invalid payment signature' },
        { status: 400 }
      )
    }

    // Update payment transaction
    const transaction = await db.paymentTransaction.update({
      where: { orderId: razorpay_order_id },
      data: {
        status: 'COMPLETED',
        paymentId: razorpay_payment_id,
        completedAt: new Date(),
        metadata: {
          razorpayOrderId: razorpay_order_id,
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature
        }
      }
    })

    // Update fee record if provided
    if (feeRecordId) {
      await db.feeRecord.update({
        where: { id: feeRecordId },
        data: {
          status: 'PAID',
          paidAmount: transaction.amount,
          dueAmount: 0,
          paidAt: new Date(),
          paymentMethod: 'RAZORPAY',
          transactionId: razorpay_payment_id
        }
      })
    }

    return NextResponse.json({
      success: true,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id
    })

  } catch (error) {
    console.error('Payment verification error:', error)
    return NextResponse.json(
      { error: 'Payment verification failed' },
      { status: 500 }
    )
  }
}
