import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== 'STUDENT') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get student data
    const student = await db.student.findUnique({
      where: { userId: session.user.id },
      include: {
        user: true,
        attendanceRecords: {
          where: {
            date: {
              gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
            }
          },
          include: {
            subject: true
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
        },
        libraryRecords: {
          where: {
            status: 'ISSUED'
          },
          include: {
            book: true
          }
        }
      }
    })

    if (!student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }

    // Calculate attendance percentage
    const totalClasses = student.attendanceRecords.length
    const presentClasses = student.attendanceRecords.filter(
      record => record.status === 'PRESENT'
    ).length
    const attendancePercentage = totalClasses > 0 
      ? ((presentClasses / totalClasses) * 100).toFixed(1)
      : '0.0'

    // Calculate GPA from recent results
    const recentResults = student.examResults.slice(0, 5)
    const totalMarks = recentResults.reduce((sum, result) => sum + result.marksObtained, 0)
    const maxMarks = recentResults.reduce((sum, result) => sum + result.examination.maxMarks, 0)
    const gpa = maxMarks > 0 ? ((totalMarks / maxMarks) * 10).toFixed(2) : '0.00'

    // Pending fees
    const pendingFees = student.feeRecords.reduce(
      (sum, fee) => sum + Number(fee.dueAmount), 0
    )

    // Upcoming events (mock data)
    const upcomingEvents = [
      {
        title: 'Mid-term Examinations',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        time: '9:00 AM',
        type: 'exam'
      },
      {
        title: 'Assignment Submission',
        date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        time: '11:59 PM',
        type: 'assignment'
      }
    ]

    // Recent activities
    const recentActivities = []
    
    // Add recent attendance
    student.attendanceRecords.slice(0, 3).forEach(record => {
      recentActivities.push({
        type: 'attendance',
        message: `${record.status === 'PRESENT' ? 'Present' : 'Absent'} in ${record.subject.name}`,
        time: new Date(record.date).toLocaleDateString(),
        icon: 'CheckCircle',
        color: record.status === 'PRESENT' ? 'text-green-600' : 'text-red-600'
      })
    })

    // Add recent exam results
    student.examResults.slice(0, 2).forEach(result => {
      recentActivities.push({
        type: 'exam',
        message: `Scored ${result.marksObtained}/${result.examination.maxMarks} in ${result.examination.subject.name}`,
        time: new Date(result.examination.date).toLocaleDateString(),
        icon: 'Award',
        color: 'text-blue-600'
      })
    })

    return NextResponse.json({
      student: {
        id: student.id,
        name: `${student.user.firstName} ${student.user.lastName}`,
        studentId: student.studentId,
        course: student.course,
        semester: student.semester,
        section: student.section
      },
      stats: {
        attendance: `${attendancePercentage}%`,
        gpa: gpa,
        pendingFees: pendingFees,
        issuedBooks: student.libraryRecords.length
      },
      recentResults: recentResults.map(result => ({
        subject: result.examination.subject.name,
        marks: result.marksObtained,
        maxMarks: result.examination.maxMarks,
        grade: result.grade,
        date: result.examination.date
      })),
      recentActivities: recentActivities.slice(0, 8),
      upcomingEvents,
      issuedBooks: student.libraryRecords.map(record => ({
        title: record.book.title,
        author: record.book.author,
        dueDate: record.dueDate,
        fine: record.fine
      }))
    })
  } catch (error) {
    console.error('Student dashboard API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
