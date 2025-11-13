import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || !['FACULTY', 'HOD'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get faculty data
    const faculty = await db.faculty.findUnique({
      where: { userId: session.user.id },
      include: {
        user: true,
        subjects: {
          include: {
            attendanceRecords: {
              where: {
                date: {
                  gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
                }
              }
            },
            examinations: {
              where: {
                date: {
                  gte: new Date()
                }
              },
              orderBy: {
                date: 'asc'
              },
              take: 5
            }
          }
        },
        timetableSlots: {
          where: {
            isActive: true
          },
          include: {
            subject: true
          }
        }
      }
    })

    if (!faculty) {
      return NextResponse.json({ error: 'Faculty not found' }, { status: 404 })
    }

    // Calculate statistics
    const totalSubjects = faculty.subjects.length
    const totalClasses = faculty.timetableSlots.length
    const totalStudents = await db.student.count({
      where: {
        course: {
          in: faculty.subjects.map(s => s.name) // Approximate based on subjects
        }
      }
    })

    // Recent attendance data
    const recentAttendance = faculty.subjects.flatMap(subject => 
      subject.attendanceRecords.map(record => ({
        subject: subject.name,
        date: record.date,
        status: record.status,
        studentId: record.studentId
      }))
    )

    // Upcoming exams
    const upcomingExams = faculty.subjects.flatMap(subject =>
      subject.examinations.map(exam => ({
        subject: subject.name,
        examType: exam.examType,
        date: exam.date,
        startTime: exam.startTime,
        endTime: exam.endTime,
        room: exam.room,
        maxMarks: exam.maxMarks
      }))
    )

    // Today's classes
    const today = new Date().getDay() // 0 = Sunday, 1 = Monday, etc.
    const todaysClasses = faculty.timetableSlots
      .filter(slot => slot.dayOfWeek === today)
      .map(slot => ({
        subject: slot.subject.name,
        startTime: slot.startTime,
        endTime: slot.endTime,
        room: slot.room,
        semester: slot.semester,
        section: slot.section
      }))
      .sort((a, b) => a.startTime.localeCompare(b.startTime))

    // Recent activities
    const recentActivities = [
      {
        type: 'class',
        message: `Conducted ${todaysClasses.length} classes today`,
        time: 'Today',
        icon: 'BookOpen',
        color: 'text-blue-600'
      },
      {
        type: 'attendance',
        message: `Marked attendance for ${recentAttendance.length} records this week`,
        time: 'This week',
        icon: 'CheckCircle',
        color: 'text-green-600'
      },
      {
        type: 'exam',
        message: `${upcomingExams.length} upcoming examinations scheduled`,
        time: 'Upcoming',
        icon: 'Calendar',
        color: 'text-orange-600'
      }
    ]

    return NextResponse.json({
      faculty: {
        id: faculty.id,
        name: `${faculty.user.firstName} ${faculty.user.lastName}`,
        employeeId: faculty.employeeId,
        department: faculty.department,
        designation: faculty.designation,
        experience: faculty.experience
      },
      stats: {
        totalSubjects,
        totalClasses,
        totalStudents,
        upcomingExams: upcomingExams.length
      },
      todaysClasses,
      upcomingExams: upcomingExams.slice(0, 5),
      recentActivities,
      subjects: faculty.subjects.map(subject => ({
        id: subject.id,
        name: subject.name,
        code: subject.code,
        credits: subject.credits,
        semester: subject.semester
      }))
    })
  } catch (error) {
    console.error('Faculty dashboard API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
