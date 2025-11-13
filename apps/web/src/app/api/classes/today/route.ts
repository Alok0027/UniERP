import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'

// Mock data for today's classes
const mockTodayClasses = [
  { 
    id: '1',
    time: '09:00 AM', 
    subject: 'Data Structures', 
    room: 'CS-101', 
    students: 45,
    duration: '1 hour',
    type: 'lecture'
  },
  { 
    id: '2',
    time: '11:00 AM', 
    subject: 'Database Systems', 
    room: 'CS-102', 
    students: 38,
    duration: '1 hour',
    type: 'practical'
  },
  { 
    id: '3',
    time: '02:00 PM', 
    subject: 'Computer Networks', 
    room: 'CS-103', 
    students: 42,
    duration: '1 hour',
    type: 'lecture'
  },
  { 
    id: '4',
    time: '04:00 PM', 
    subject: 'Software Engineering', 
    room: 'CS-104', 
    students: 35,
    duration: '1 hour',
    type: 'tutorial'
  }
]

export async function GET(request: NextRequest) {
  try {
    // For demo purposes, skip authentication check
    // TODO: Re-enable authentication when NextAuth is properly configured
    // const session = await getServerSession(authOptions)
    // if (!session) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    // }

    console.log('✅ Demo mode: /api/classes/today accessed')

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200))

    // TODO: Replace with real Prisma query when database is set up:
    // const today = new Date()
    // today.setHours(0, 0, 0, 0)
    // const classes = await prisma.classSchedule.findMany({
    //   where: { facultyId: session.user.id, date: today },
    //   select: { id: true, time: true, subject: true, room: true, students: true, duration: true, type: true },
    //   orderBy: { time: 'asc' }
    // })

    // For now, return mock data
    console.log('📅 Returning today\'s classes:', mockTodayClasses.length, 'classes')
    
    return NextResponse.json(mockTodayClasses)
  } catch (error) {
    console.error('❌ Error fetching today\'s classes:', error)
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: 'Failed to fetch today\'s classes'
      }, 
      { status: 500 }
    )
  }
}
