import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { 
      biometricData, 
      deviceId, 
      location, 
      subjectId, 
      classId,
      attendanceType = 'FINGERPRINT' 
    } = body

    // Verify biometric data (simplified - in real implementation, use proper biometric SDK)
    const biometricHash = crypto
      .createHash('sha256')
      .update(biometricData)
      .digest('hex')

    // Find user by biometric hash
    const user = await db.user.findFirst({
      where: {
        biometricHash: biometricHash
      },
      include: {
        student: true,
        faculty: true
      }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'Biometric not recognized' },
        { status: 404 }
      )
    }

    // Check if attendance already marked for today
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const existingAttendance = await db.attendanceRecord.findFirst({
      where: {
        studentId: user.student?.id,
        date: {
          gte: today,
          lt: tomorrow
        },
        subjectId
      }
    })

    if (existingAttendance) {
      return NextResponse.json(
        { error: 'Attendance already marked for today' },
        { status: 400 }
      )
    }

    // Create attendance record
    const attendanceRecord = await db.attendanceRecord.create({
      data: {
        studentId: user.student?.id!,
        subjectId,
        facultyId: 'BIOMETRIC_SYSTEM', // Required field - using system ID
        date: new Date(),
        status: 'PRESENT',
        markedBy: 'BIOMETRIC',
        deviceId,
        location: location ? JSON.stringify(location) : null,
        biometricVerified: true,
        // metadata field doesn't exist in schema - storing as remarks instead
        remarks: JSON.stringify({
          attendanceType,
          deviceId,
          timestamp: new Date().toISOString()
        })
      },
      include: {
        student: {
          include: {
            user: true
          }
        },
        subject: true
      }
    })

    // Log biometric access (metadata field doesn't exist - using details field)
    await db.auditLog.create({
      data: {
        userId: user.id,
        action: 'BIOMETRIC_ATTENDANCE',
        resource: 'ATTENDANCE',
        resourceId: attendanceRecord.id,
        ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown'
      }
    })

    return NextResponse.json({
      success: true,
      message: `Attendance marked for ${user.firstName} ${user.lastName}`,
      attendance: {
        id: attendanceRecord.id,
        studentName: `${user.firstName} ${user.lastName}`,
        studentId: user.student?.studentId,
        subject: attendanceRecord.subjectId, // subject relation not included in query
        status: attendanceRecord.status,
        timestamp: attendanceRecord.date
      }
    })

  } catch (error) {
    console.error('Biometric attendance error:', error)
    return NextResponse.json(
      { error: 'Failed to process biometric attendance' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const deviceId = searchParams.get('deviceId')
    const date = searchParams.get('date')

    const whereClause: any = {
      biometricVerified: true
    }

    if (deviceId) {
      whereClause.deviceId = deviceId
    }

    if (date) {
      const targetDate = new Date(date)
      const nextDate = new Date(targetDate)
      nextDate.setDate(nextDate.getDate() + 1)
      
      whereClause.date = {
        gte: targetDate,
        lt: nextDate
      }
    }

    const biometricAttendance = await db.attendanceRecord.findMany({
      where: whereClause,
      include: {
        student: {
          include: {
            user: true
          }
        },
        subject: true
      },
      orderBy: { date: 'desc' },
      take: 100
    })

    return NextResponse.json({
      success: true,
      count: biometricAttendance.length,
      attendance: biometricAttendance.map((record: any) => ({
        id: record.id,
        studentName: `${record.student.user.firstName} ${record.student.user.lastName}`,
        studentId: record.student.studentId,
        subject: record.subject.name,
        status: record.status,
        timestamp: record.date,
        deviceId: record.deviceId,
        location: record.location
      }))
    })

  } catch (error) {
    console.error('Error fetching biometric attendance:', error)
    return NextResponse.json(
      { error: 'Failed to fetch biometric attendance' },
      { status: 500 }
    )
  }
}
