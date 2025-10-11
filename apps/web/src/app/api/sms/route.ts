import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'
import twilio from 'twilio'

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
)

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || !['ADMIN', 'FACULTY'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { recipients, message, messageType, priority, scheduleAt } = body

    if (!recipients || !message) {
      return NextResponse.json({ error: 'Recipients and message are required' }, { status: 400 })
    }

    const smsRecords = []

    for (const recipient of recipients) {
      try {
        let phoneNumber = recipient.phone
        
        // Ensure phone number is in international format
        if (!phoneNumber.startsWith('+')) {
          phoneNumber = '+91' + phoneNumber.replace(/^0/, '')
        }

        // Send SMS via Twilio
        const smsResult = await client.messages.create({
          body: message,
          from: process.env.TWILIO_PHONE_NUMBER,
          to: phoneNumber,
          ...(scheduleAt && { sendAt: new Date(scheduleAt) })
        })

        // Store SMS record in database
        const smsRecord = await db.sMSRecord.create({
          data: {
            recipientId: recipient.userId,
            phoneNumber,
            message,
            messageType: messageType || 'GENERAL',
            priority: priority || 'NORMAL',
            status: 'SENT',
            sentBy: session.user.id,
            twilioSid: smsResult.sid,
            sentAt: new Date(),
            metadata: {
              messageType,
              priority,
              twilioStatus: smsResult.status,
              scheduledAt: scheduleAt
            }
          }
        })

        smsRecords.push(smsRecord)

        // Create audit log
        await db.auditLog.create({
          data: {
            userId: session.user.id,
            action: 'SMS_SENT',
            resource: 'SMS',
            resourceId: smsRecord.id,
            ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
            userAgent: request.headers.get('user-agent') || 'unknown',
            metadata: {
              recipientPhone: phoneNumber,
              messageType,
              twilioSid: smsResult.sid
            }
          }
        })

      } catch (error) {
        console.error(`Failed to send SMS to ${recipient.phone}:`, error)
        
        // Store failed SMS record
        await db.sMSRecord.create({
          data: {
            recipientId: recipient.userId,
            phoneNumber: recipient.phone,
            message,
            messageType: messageType || 'GENERAL',
            priority: priority || 'NORMAL',
            status: 'FAILED',
            sentBy: session.user.id,
            error: error.message,
            metadata: {
              messageType,
              priority,
              error: error.message
            }
          }
        })
      }
    }

    return NextResponse.json({
      success: true,
      sent: smsRecords.length,
      total: recipients.length,
      message: `SMS sent to ${smsRecords.length} out of ${recipients.length} recipients`
    })

  } catch (error) {
    console.error('SMS sending error:', error)
    return NextResponse.json(
      { error: 'Failed to send SMS' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const messageType = searchParams.get('messageType')
    const limit = parseInt(searchParams.get('limit') || '50')

    const whereClause: any = {}
    if (status) whereClause.status = status
    if (messageType) whereClause.messageType = messageType

    // Role-based filtering
    if (session.user.role === 'STUDENT') {
      whereClause.recipientId = session.user.id
    } else if (session.user.role === 'PARENT') {
      // Parents can see SMS sent to their children
      const parentStudents = await db.student.findMany({
        where: { parentId: session.user.parent?.id }
      })
      whereClause.recipientId = { in: parentStudents.map(s => s.userId) }
    }

    const smsRecords = await db.sMSRecord.findMany({
      where: whereClause,
      include: {
        recipient: {
          select: { firstName: true, lastName: true, role: true }
        },
        sender: {
          select: { firstName: true, lastName: true, role: true }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: limit
    })

    return NextResponse.json({
      success: true,
      smsRecords: smsRecords.map(record => ({
        id: record.id,
        phoneNumber: record.phoneNumber,
        message: record.message,
        messageType: record.messageType,
        priority: record.priority,
        status: record.status,
        sentAt: record.sentAt,
        recipient: record.recipient ? 
          `${record.recipient.firstName} ${record.recipient.lastName}` : 'Unknown',
        sender: `${record.sender.firstName} ${record.sender.lastName}`,
        error: record.error
      }))
    })

  } catch (error) {
    console.error('Error fetching SMS records:', error)
    return NextResponse.json(
      { error: 'Failed to fetch SMS records' },
      { status: 500 }
    )
  }
}

// Webhook endpoint for SMS status updates from Twilio
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { MessageSid, MessageStatus, ErrorCode, ErrorMessage } = body

    if (!MessageSid) {
      return NextResponse.json({ error: 'MessageSid is required' }, { status: 400 })
    }

    // Update SMS record status
    await db.sMSRecord.updateMany({
      where: { twilioSid: MessageSid },
      data: {
        status: MessageStatus.toUpperCase(),
        error: ErrorMessage || null,
        metadata: {
          twilioStatus: MessageStatus,
          errorCode: ErrorCode,
          errorMessage: ErrorMessage,
          updatedAt: new Date().toISOString()
        }
      }
    })

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('SMS webhook error:', error)
    return NextResponse.json(
      { error: 'Failed to process SMS webhook' },
      { status: 500 }
    )
  }
}
