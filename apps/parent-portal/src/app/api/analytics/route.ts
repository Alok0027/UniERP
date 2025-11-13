import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // For demo purposes, skip authentication check
    console.log('✅ Demo mode: Parent /api/analytics accessed')

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200))

    switch (type) {
      case 'children':
        return NextResponse.json([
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
            }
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
            }
          }
        ])

      case 'activities':
        return NextResponse.json([
          { type: 'attendance', message: 'Arjun: Present in Database Systems', time: '2 hours ago', studentName: 'Arjun Mehta', color: 'text-green-600' },
          { type: 'exam', message: 'Arjun: Scored 85/100 in Database Systems', time: '1 day ago', studentName: 'Arjun Mehta', color: 'text-blue-600' },
          { type: 'attendance', message: 'Priya: Present in Digital Electronics', time: '1 day ago', studentName: 'Priya Mehta', color: 'text-green-600' },
          { type: 'exam', message: 'Priya: Scored 82/100 in Digital Electronics', time: '2 days ago', studentName: 'Priya Mehta', color: 'text-blue-600' },
          { type: 'assignment', message: 'Arjun: Submitted Software Engineering Project', time: '3 days ago', studentName: 'Arjun Mehta', color: 'text-purple-600' },
          { type: 'fee', message: 'Semester fees paid for both children', time: '1 week ago', studentName: 'Both', color: 'text-green-600' },
          { type: 'meeting', message: 'Parent-Teacher meeting scheduled', time: '1 week ago', studentName: 'Both', color: 'text-blue-600' },
          { type: 'result', message: 'Priya: Mid-term results published', time: '2 weeks ago', studentName: 'Priya Mehta', color: 'text-blue-600' }
        ])

      case 'events':
        return NextResponse.json([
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
          },
          {
            title: 'Sports Day Event',
            date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '8:00 AM',
            type: 'event'
          },
          {
            title: 'Annual Function',
            date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '6:00 PM',
            type: 'function'
          }
        ])

      case 'performance':
        return NextResponse.json([
          { child: 'Arjun Mehta', subject: 'Database Systems', marks: 85, maxMarks: 100, grade: 'A', date: '2024-02-15' },
          { child: 'Priya Mehta', subject: 'Digital Electronics', marks: 82, maxMarks: 100, grade: 'A-', date: '2024-02-12' },
          { child: 'Arjun Mehta', subject: 'Computer Networks', marks: 78, maxMarks: 100, grade: 'B+', date: '2024-02-10' },
          { child: 'Priya Mehta', subject: 'Signals & Systems', marks: 75, maxMarks: 100, grade: 'B+', date: '2024-02-08' },
          { child: 'Arjun Mehta', subject: 'Software Engineering', marks: 92, maxMarks: 100, grade: 'A+', date: '2024-02-05' },
          { child: 'Priya Mehta', subject: 'Microprocessors', marks: 88, maxMarks: 100, grade: 'A', date: '2024-02-03' }
        ])

      default:
        return NextResponse.json({
          children: [
            {
              id: 'STU001',
              name: 'Arjun Mehta',
              stats: { attendance: '92.5%', averageMarks: '85.2%' }
            },
            {
              id: 'STU002', 
              name: 'Priya Mehta',
              stats: { attendance: '88.7%', averageMarks: '79.5%' }
            }
          ],
          activities: [
            { message: 'Arjun: Present in Database Systems', time: '2 hours ago' },
            { message: 'Priya: Present in Digital Electronics', time: '1 day ago' }
          ],
          events: [
            { title: 'Parent-Teacher Meeting', date: '2025-11-20', time: '10:00 AM' }
          ]
        })
    }
  } catch (error) {
    console.error('❌ Error fetching parent analytics:', error)
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: 'Failed to fetch analytics data'
      }, 
      { status: 500 }
    )
  }
}
