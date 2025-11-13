import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'

export async function GET(request: NextRequest) {
  try {
    // For demo purposes, skip authentication check
    // TODO: Re-enable authentication when NextAuth is properly configured
    // const session = await getServerSession(authOptions)
    // if (!session || session.user.role !== 'STUDENT') {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    // }

    console.log('✅ Demo mode: Student /api/dashboard accessed')

    // Mock student data for demo
    const attendancePercentage = '92.5'
    const gpa = '8.7'
    const pendingFees = 0

    // Mock recent results
    const recentResults = [
      { subject: 'Database Systems', marks: 85, maxMarks: 100, grade: 'A', date: '2024-02-15' },
      { subject: 'Computer Networks', marks: 78, maxMarks: 100, grade: 'B+', date: '2024-02-10' },
      { subject: 'Software Engineering', marks: 92, maxMarks: 100, grade: 'A+', date: '2024-02-05' },
      { subject: 'Data Structures', marks: 88, maxMarks: 100, grade: 'A', date: '2024-01-30' },
      { subject: 'Operating Systems', marks: 82, maxMarks: 100, grade: 'A-', date: '2024-01-25' }
    ]

    // Mock recent activities
    const recentActivities = [
      { type: 'attendance', message: 'Present in Database Systems', time: '2 hours ago', icon: 'CheckCircle', color: 'text-green-600' },
      { type: 'exam', message: 'Scored 85/100 in Database Systems', time: '1 day ago', icon: 'Award', color: 'text-blue-600' },
      { type: 'attendance', message: 'Present in Computer Networks', time: '1 day ago', icon: 'CheckCircle', color: 'text-green-600' },
      { type: 'assignment', message: 'Submitted Software Engineering Project', time: '2 days ago', icon: 'FileText', color: 'text-purple-600' },
      { type: 'attendance', message: 'Present in Operating Systems', time: '3 days ago', icon: 'CheckCircle', color: 'text-green-600' },
      { type: 'exam', message: 'Scored 78/100 in Computer Networks', time: '4 days ago', icon: 'Award', color: 'text-blue-600' },
      { type: 'assignment', message: 'Submitted Data Structures Assignment', time: '5 days ago', icon: 'FileText', color: 'text-purple-600' },
      { type: 'attendance', message: 'Present in Software Engineering', time: '1 week ago', icon: 'CheckCircle', color: 'text-green-600' }
    ]

    // Upcoming events (mock data)
    const upcomingEvents = [
      {
        title: 'Data Structures',
        date: new Date().toISOString().split('T')[0],
        time: '09:00 AM',
        type: 'Lecture'
      },
      {
        title: 'Database Systems',
        date: new Date().toISOString().split('T')[0],
        time: '11:00 AM',
        type: 'Lab'
      },
      {
        title: 'Computer Networks',
        date: new Date().toISOString().split('T')[0],
        time: '02:00 PM',
        type: 'Lecture'
      },
      {
        title: 'Software Engineering',
        date: new Date().toISOString().split('T')[0],
        time: '04:00 PM',
        type: 'Tutorial'
      },
      {
        title: 'Operating Systems',
        date: new Date().toISOString().split('T')[0],
        time: '05:00 PM',
        type: 'Lecture'
      }
    ]

    return NextResponse.json({
      student: {
        id: 'STU001',
        name: 'Arjun Mehta',
        studentId: 'CSE21001',
        course: 'B.Tech Computer Science',
        semester: 6,
        section: 'A'
      },
      stats: {
        attendance: `${attendancePercentage}%`,
        gpa: gpa,
        pendingFees: pendingFees,
        issuedBooks: 2
      },
      recentResults: recentResults,
      recentActivities: recentActivities.slice(0, 8),
      upcomingEvents,
      issuedBooks: [
        { title: 'Database System Concepts', author: 'Silberschatz', dueDate: '2024-03-01', fine: 0 },
        { title: 'Computer Networks', author: 'Tanenbaum', dueDate: '2024-02-28', fine: 5 }
      ]
    })
  } catch (error) {
    console.error('Student dashboard API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
