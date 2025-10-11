import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'
import nodemailer from 'nodemailer'
import { writeFile } from 'fs/promises'
import { join } from 'path'

// Create transporter for SMTP
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || !['ADMIN', 'FACULTY'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const recipients = JSON.parse(formData.get('recipients') as string)
    const subject = formData.get('subject') as string
    const message = formData.get('message') as string
    const messageType = formData.get('messageType') as string || 'GENERAL'
    const priority = formData.get('priority') as string || 'NORMAL'
    const scheduleAt = formData.get('scheduleAt') as string

    // Handle attachments
    const attachments = []
    const files = formData.getAll('attachments') as File[]
    
    for (const file of files) {
      if (file.size > 0) {
        const fileName = `${Date.now()}-${file.name}`
        const filePath = join(process.cwd(), 'uploads', 'email-attachments', fileName)
        
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)
        await writeFile(filePath, buffer)
        
        attachments.push({
          filename: file.name,
          path: filePath,
          contentType: file.type
        })
      }
    }

    const emailRecords = []

    for (const recipient of recipients) {
      try {
        // Prepare email options
        const mailOptions = {
          from: `"${process.env.INSTITUTION_NAME}" <${process.env.SMTP_FROM}>`,
          to: recipient.email,
          subject: subject,
          html: generateEmailHTML(message, messageType, recipient),
          text: message,
          attachments: attachments,
          headers: {
            'X-Priority': priority === 'HIGH' ? '1' : priority === 'LOW' ? '5' : '3',
            'X-Message-Type': messageType,
            'X-Institution': process.env.INSTITUTION_NAME || 'College ERP'
          }
        }

        // Send email
        const emailResult = await transporter.sendMail(mailOptions)

        // Store email record in database
        const emailRecord = await db.emailRecord.create({
          data: {
            recipientId: recipient.userId,
            recipientEmail: recipient.email,
            subject,
            message,
            messageType,
            priority,
            status: 'SENT',
            sentBy: session.user.id,
            emailProvider: 'SMTP',
            providerId: emailResult.messageId,
            sentAt: new Date(),
            attachments: attachments.map(att => ({
              filename: att.filename,
              path: att.path,
              contentType: att.contentType
            })),
            metadata: {
              messageType,
              priority,
              scheduledAt: scheduleAt,
              smtpResponse: emailResult.response,
              attachmentCount: attachments.length
            }
          }
        })

        emailRecords.push(emailRecord)

        // Create audit log
        await db.auditLog.create({
          data: {
            userId: session.user.id,
            action: 'EMAIL_SENT',
            resource: 'EMAIL',
            resourceId: emailRecord.id,
            ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
            userAgent: request.headers.get('user-agent') || 'unknown',
            metadata: {
              recipientEmail: recipient.email,
              subject,
              messageType,
              attachmentCount: attachments.length
            }
          }
        })

      } catch (error) {
        console.error(`Failed to send email to ${recipient.email}:`, error)
        
        // Store failed email record
        await db.emailRecord.create({
          data: {
            recipientId: recipient.userId,
            recipientEmail: recipient.email,
            subject,
            message,
            messageType,
            priority,
            status: 'FAILED',
            sentBy: session.user.id,
            emailProvider: 'SMTP',
            error: error.message,
            metadata: {
              messageType,
              priority,
              error: error.message,
              attachmentCount: attachments.length
            }
          }
        })
      }
    }

    return NextResponse.json({
      success: true,
      sent: emailRecords.length,
      total: recipients.length,
      message: `Email sent to ${emailRecords.length} out of ${recipients.length} recipients`
    })

  } catch (error) {
    console.error('Email sending error:', error)
    return NextResponse.json(
      { error: 'Failed to send email' },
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
      const parentStudents = await db.student.findMany({
        where: { parentId: session.user.parent?.id }
      })
      whereClause.recipientId = { in: parentStudents.map(s => s.userId) }
    }

    const emailRecords = await db.emailRecord.findMany({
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
      emailRecords: emailRecords.map(record => ({
        id: record.id,
        recipientEmail: record.recipientEmail,
        subject: record.subject,
        messageType: record.messageType,
        priority: record.priority,
        status: record.status,
        sentAt: record.sentAt,
        openedAt: record.openedAt,
        recipient: record.recipient ? 
          `${record.recipient.firstName} ${record.recipient.lastName}` : 'Unknown',
        sender: `${record.sender.firstName} ${record.sender.lastName}`,
        hasAttachments: record.attachments ? Object.keys(record.attachments).length > 0 : false,
        error: record.error
      }))
    })

  } catch (error) {
    console.error('Error fetching email records:', error)
    return NextResponse.json(
      { error: 'Failed to fetch email records' },
      { status: 500 }
    )
  }
}

// Email tracking endpoint (for open/click tracking)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { emailId, action, timestamp } = body

    if (!emailId || !action) {
      return NextResponse.json({ error: 'Email ID and action are required' }, { status: 400 })
    }

    const updateData: any = {}
    
    if (action === 'opened') {
      updateData.openedAt = new Date(timestamp || Date.now())
      updateData.status = 'DELIVERED'
    } else if (action === 'clicked') {
      updateData.clickedAt = new Date(timestamp || Date.now())
    }

    await db.emailRecord.update({
      where: { id: emailId },
      data: updateData
    })

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('Email tracking error:', error)
    return NextResponse.json(
      { error: 'Failed to track email' },
      { status: 500 }
    )
  }
}

function generateEmailHTML(message: string, messageType: string, recipient: any): string {
  const institutionName = process.env.INSTITUTION_NAME || 'College ERP'
  const institutionLogo = process.env.INSTITUTION_LOGO || '/images/logo.png'
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${messageType} - ${institutionName}</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #3b82f6; color: white; padding: 20px; text-align: center; }
            .content { padding: 30px; background: #f9f9f9; }
            .footer { background: #333; color: white; padding: 20px; text-align: center; font-size: 12px; }
            .button { display: inline-block; padding: 12px 24px; background: #3b82f6; color: white; text-decoration: none; border-radius: 5px; margin: 10px 0; }
            .urgent { border-left: 4px solid #ef4444; padding-left: 15px; }
            .academic { border-left: 4px solid #10b981; padding-left: 15px; }
            .fee { border-left: 4px solid #f59e0b; padding-left: 15px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>${institutionName}</h1>
                <p>${messageType.replace('_', ' ').toUpperCase()}</p>
            </div>
            
            <div class="content ${messageType.toLowerCase()}">
                <h2>Dear ${recipient.name || 'Student/Parent'},</h2>
                <div>${message.replace(/\n/g, '<br>')}</div>
                
                ${messageType === 'FEE_REMINDER' ? `
                    <a href="${process.env.STUDENT_PORTAL_URL}/fees" class="button">Pay Fees Online</a>
                ` : ''}
                
                ${messageType === 'ACADEMIC' ? `
                    <a href="${process.env.STUDENT_PORTAL_URL}/results" class="button">View Results</a>
                ` : ''}
            </div>
            
            <div class="footer">
                <p>&copy; ${new Date().getFullYear()} ${institutionName}. All rights reserved.</p>
                <p>This is an automated message. Please do not reply to this email.</p>
                <p>For support, contact: ${process.env.INSTITUTION_EMAIL}</p>
            </div>
        </div>
        
        <!-- Tracking pixel -->
        <img src="${process.env.NEXTAUTH_URL}/api/email/track?id={{EMAIL_ID}}&action=opened" width="1" height="1" style="display:none;">
    </body>
    </html>
  `.replace('{{EMAIL_ID}}', recipient.emailId || '')
}
