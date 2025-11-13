import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // For demo purposes, skip authentication check
    console.log('✅ Demo mode: Student /api/analytics accessed')

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200))

    switch (type) {
      case 'stats':
        return NextResponse.json({
          attendance: '92.5%',
          gpa: '8.7',
          pendingFees: 0,
          issuedBooks: 2
        })

      case 'schedule':
        return NextResponse.json([
          { title: 'Data Structures', time: '09:00 AM', type: 'Lecture', room: 'CS-101' },
          { title: 'Database Systems', time: '11:00 AM', type: 'Lab', room: 'CS-102' },
          { title: 'Computer Networks', time: '02:00 PM', type: 'Lecture', room: 'CS-103' },
          { title: 'Software Engineering', time: '04:00 PM', type: 'Tutorial', room: 'CS-104' },
          { title: 'Operating Systems', time: '05:00 PM', type: 'Lecture', room: 'CS-105' },
          { title: 'Machine Learning', time: '06:00 PM', type: 'Lab', room: 'CS-106' }
        ])

      case 'activities':
        return NextResponse.json([
          { message: 'Present in Database Systems', time: '2 hours ago', type: 'attendance' },
          { message: 'Scored 85/100 in Database Systems', time: '1 day ago', type: 'exam' },
          { message: 'Present in Computer Networks', time: '1 day ago', type: 'attendance' },
          { message: 'Submitted Software Engineering Project', time: '2 days ago', type: 'assignment' },
          { message: 'Present in Operating Systems', time: '3 days ago', type: 'attendance' },
          { message: 'Scored 78/100 in Computer Networks', time: '4 days ago', type: 'exam' },
          { message: 'Submitted Data Structures Assignment', time: '5 days ago', type: 'assignment' },
          { message: 'Present in Software Engineering', time: '1 week ago', type: 'attendance' },
          { message: 'Scored 92/100 in Software Engineering', time: '1 week ago', type: 'exam' },
          { message: 'Present in Machine Learning', time: '1 week ago', type: 'attendance' }
        ])

      case 'results':
        return NextResponse.json([
          { subject: 'Database Systems', marks: 85, maxMarks: 100, grade: 'A', date: '2024-02-15' },
          { subject: 'Computer Networks', marks: 78, maxMarks: 100, grade: 'B+', date: '2024-02-10' },
          { subject: 'Software Engineering', marks: 92, maxMarks: 100, grade: 'A+', date: '2024-02-05' },
          { subject: 'Data Structures', marks: 88, maxMarks: 100, grade: 'A', date: '2024-01-30' },
          { subject: 'Operating Systems', marks: 82, maxMarks: 100, grade: 'A-', date: '2024-01-25' },
          { subject: 'Machine Learning', marks: 90, maxMarks: 100, grade: 'A+', date: '2024-01-20' },
          { subject: 'Web Development', marks: 86, maxMarks: 100, grade: 'A', date: '2024-01-15' }
        ])

      default:
        return NextResponse.json({
          stats: {
            attendance: '92.5%',
            gpa: '8.7',
            pendingFees: 0,
            issuedBooks: 2
          },
          schedule: [
            { title: 'Data Structures', time: '09:00 AM', type: 'Lecture', room: 'CS-101' },
            { title: 'Database Systems', time: '11:00 AM', type: 'Lab', room: 'CS-102' },
            { title: 'Computer Networks', time: '02:00 PM', type: 'Lecture', room: 'CS-103' },
            { title: 'Software Engineering', time: '04:00 PM', type: 'Tutorial', room: 'CS-104' }
          ],
          activities: [
            { message: 'Present in Database Systems', time: '2 hours ago', type: 'attendance' },
            { message: 'Scored 85/100 in Database Systems', time: '1 day ago', type: 'exam' },
            { message: 'Present in Computer Networks', time: '1 day ago', type: 'attendance' }
          ],
          results: [
            { subject: 'Database Systems', marks: 85, maxMarks: 100, grade: 'A', date: '2024-02-15' },
            { subject: 'Computer Networks', marks: 78, maxMarks: 100, grade: 'B+', date: '2024-02-10' }
          ]
        })
    }
  } catch (error) {
    console.error('❌ Error fetching student analytics:', error)
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: 'Failed to fetch analytics data'
      }, 
      { status: 500 }
    )
  }
}
