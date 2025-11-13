import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'

export async function GET(request: NextRequest) {
  try {
    // For demo purposes, skip authentication check
    // TODO: Re-enable authentication when NextAuth is properly configured
    // const session = await getServerSession(authOptions)
    // if (!session || session.user.role !== 'PARENT') {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    // }

    console.log('✅ Demo mode: Parent /api/dashboard accessed')

    // Mock children data for demo
    const children = [
      {
        id: 'STU001',
        name: 'Arjun Mehta',
        studentId: 'CSE21001',
        course: 'B.Tech Computer Science',
        semester: 6,
        section: 'A',
        stats: {
          attendance: '92.5%',
          averageMarks: '85.2%',
          feeStatus: 'Paid',
          pendingAmount: 0
        },
        recentResults: [
          { subject: 'Database Systems', marks: 85, maxMarks: 100, grade: 'A', date: '2024-02-15' },
          { subject: 'Computer Networks', marks: 78, maxMarks: 100, grade: 'B+', date: '2024-02-10' },
          { subject: 'Software Engineering', marks: 92, maxMarks: 100, grade: 'A+', date: '2024-02-05' }
        ]
      },
      {
        id: 'STU002',
        name: 'Priya Mehta',
        studentId: 'ECE21015',
        course: 'B.Tech Electronics',
        semester: 4,
        section: 'B',
        stats: {
          attendance: '88.7%',
          averageMarks: '79.5%',
          feeStatus: 'Paid',
          pendingAmount: 0
        },
        recentResults: [
          { subject: 'Digital Electronics', marks: 82, maxMarks: 100, grade: 'A-', date: '2024-02-12' },
          { subject: 'Signals & Systems', marks: 75, maxMarks: 100, grade: 'B+', date: '2024-02-08' },
          { subject: 'Microprocessors', marks: 88, maxMarks: 100, grade: 'A', date: '2024-02-03' }
        ]
      }
    ]

    // Mock recent activities
    const recentActivities = [
      { type: 'attendance', message: 'Present in Database Systems', time: '2024-02-20', studentName: 'Arjun Mehta', color: 'text-green-600' },
      { type: 'exam', message: 'Scored 85/100 in Database Systems', time: '2024-02-15', studentName: 'Arjun Mehta', color: 'text-blue-600' },
      { type: 'attendance', message: 'Present in Digital Electronics', time: '2024-02-19', studentName: 'Priya Mehta', color: 'text-green-600' },
      { type: 'exam', message: 'Scored 82/100 in Digital Electronics', time: '2024-02-12', studentName: 'Priya Mehta', color: 'text-blue-600' }
    ]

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
