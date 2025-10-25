import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'
// import { pusher } from '@/lib/pusher' // Pusher not configured - commented out

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '20')
    const unreadOnly = searchParams.get('unreadOnly') === 'true'

    const notifications = await db.notification.findMany({
      where: {
        userId: session.user.id,
        ...(unreadOnly && { isRead: false })
      },
      orderBy: { createdAt: 'desc' },
      take: limit
    })

    return NextResponse.json(notifications)
  } catch (error) {
    console.error('Error fetching notifications:', error)
    return NextResponse.json(
      { error: 'Failed to fetch notifications' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, message, type, priority, targetUsers, metadata } = body

    // Create notifications for target users
    const notifications = await Promise.all(
      targetUsers.map(async (userId: string) => {
        const notification = await db.notification.create({
          data: {
            title,
            message,
            type,
            // priority field doesn't exist in Notification schema - skipping
            userId,
            // metadata field doesn't exist - skipping
            // createdBy field doesn't exist - skipping
          }
        })

        // Send real-time notification via Pusher (disabled - pusher not configured)
        // await pusher.trigger(`user-${userId}`, 'notification', {
        //   id: notification.id,
        //   title: notification.title,
        //   message: notification.message,
        //   type: notification.type,
        //   priority: notification.priority,
        //   createdAt: notification.createdAt
        // })

        return notification
      })
    )

    return NextResponse.json({ 
      success: true, 
      count: notifications.length,
      notifications 
    })
  } catch (error) {
    console.error('Error creating notifications:', error)
    return NextResponse.json(
      { error: 'Failed to create notifications' },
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
    const { notificationIds, action } = body

    if (action === 'markAsRead') {
      await db.notification.updateMany({
        where: {
          id: { in: notificationIds },
          userId: session.user.id
        },
        data: {
          isRead: true,
          // readAt field doesn't exist in Notification schema - skipping
        }
      })
    } else if (action === 'markAllAsRead') {
      await db.notification.updateMany({
        where: {
          userId: session.user.id,
          isRead: false
        },
        data: {
          isRead: true,
          // readAt field doesn't exist in Notification schema - skipping
        }
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating notifications:', error)
    return NextResponse.json(
      { error: 'Failed to update notifications' },
      { status: 500 }
    )
  }
}
