import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== 'PARENT') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get parent data
    const parent = await db.parent.findUnique({
      where: { userId: session.user.id },
      include: {
        students: {
          include: {
            user: true,
            attendanceRecords: {
              where: {
                date: {
                  gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
                }
              }
            },
            examResults: {
              include: {
                examination: {
                  include: {
                    subject: true
                  }
                }
              },
              orderBy: {
                createdAt: 'desc'
              },
              take: 5
            },
            feeRecords: {
              where: {
                status: { not: 'COMPLETED' }
              }
            }
          }
        }
      }
    })

    if (!parent) {
      return NextResponse.json({ error: 'Parent not found' }, { status: 404 })
    }

    // Process data for each child
    const children = parent.students.map(student => {
      // Calculate attendance percentage
      const totalClasses = student.attendanceRecords.length
      const presentClasses = student.attendanceRecords.filter(
        record => record.status === 'PRESENT'
      ).length
      const attendancePercentage = totalClasses > 0 
        ? ((presentClasses / totalClasses) * 100).toFixed(1)
        : '0.0'

      // Calculate average marks
      const recentResults = student.examResults.slice(0, 3)
      const averageMarks = recentResults.length > 0
        ? (recentResults.reduce((sum, result) => sum + result.marksObtained, 0) / recentResults.length).toFixed(1)
        : '0.0'

      // Fee status
      const pendingFees = student.feeRecords.reduce(
        (sum, fee) => sum + Number(fee.dueAmount), 0
      )
      const feeStatus = pendingFees > 0 ? 'Pending' : 'Paid'

      return {
        id: student.id,
        name: `${student.user.firstName} ${student.user.lastName}`,
        studentId: student.studentId,
        course: student.course,
        semester: student.semester,
        section: student.section,
        stats: {
          attendance: `${attendancePercentage}%`,
          averageMarks: `${averageMarks}%`,
          feeStatus,
          pendingAmount: pendingFees
        },
        recentResults: recentResults.map(result => ({
          subject: result.examination.subject.name,
          marks: result.marksObtained,
          maxMarks: result.examination.maxMarks,
          grade: result.grade,
          date: result.examination.date
        }))
      }
    })

    // Recent activities for all children
    const recentActivities = []
    parent.students.forEach(student => {
      // Add recent attendance
      const recentAttendance = student.attendanceRecords
        .slice(0, 2)
        .map(record => ({
          type: 'attendance',
          message: `${record.status === 'PRESENT' ? 'Present' : 'Absent'} in class`,
          time: new Date(record.date).toLocaleDateString(),
          studentName: `${student.user.firstName} ${student.user.lastName}`,
          color: record.status === 'PRESENT' ? 'text-green-600' : 'text-red-600'
        }))

      // Add recent exam results
      const recentExams = student.examResults
        .slice(0, 2)
        .map(result => ({
          type: 'exam',
          message: `Scored ${result.marksObtained}/${result.examination.maxMarks} in ${result.examination.subject.name}`,
          time: new Date(result.examination.date).toLocaleDateString(),
          studentName: `${student.user.firstName} ${student.user.lastName}`,
          color: 'text-blue-600'
        }))

      recentActivities.push(...recentAttendance, ...recentExams)
    })

    // Sort by most recent
    recentActivities.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())

    // Upcoming events (mock data for now)
    const upcomingEvents = [
      {
        title: 'Parent-Teacher Meeting',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        time: '10:00 AM',
        type: 'meeting'
      },
      {
        title: 'Mid-term Examinations',
        date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        time: '9:00 AM',
        type: 'exam'
      }
    ]

    return NextResponse.json({
      children,
      recentActivities: recentActivities.slice(0, 10),
      upcomingEvents
    })
  } catch (error) {
    console.error('Parent dashboard API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
