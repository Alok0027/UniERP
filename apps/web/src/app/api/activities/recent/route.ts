import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'

// Mock data for recent activities
const mockRecentActivities = [
  {
    id: '1',
    action: 'Graded Assignment',
    subject: 'Data Structures',
    time: '2 hours ago',
    type: 'grading',
    details: 'Assignment 3 - Binary Trees',
    count: 45,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '2',
    action: 'Marked Attendance',
    subject: 'Database Systems',
    time: '4 hours ago',
    type: 'attendance',
    details: 'Lecture on Normalization',
    count: 38,
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '3',
    action: 'Posted Announcement',
    subject: 'Computer Networks',
    time: '1 day ago',
    type: 'announcement',
    details: 'Lab schedule updated',
    count: 42,
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '4',
    action: 'Created Quiz',
    subject: 'Software Engineering',
    time: '2 days ago',
    type: 'assessment',
    details: 'Quiz on SDLC Models',
    count: 35,
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '5',
    action: 'Updated Course Material',
    subject: 'Data Structures',
    time: '3 days ago',
    type: 'content',
    details: 'Added Graph Algorithms slides',
    count: 45,
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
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

    console.log('✅ Demo mode: /api/activities/recent accessed')

    // Get query parameters for pagination/filtering
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')
    const type = searchParams.get('type') // filter by activity type

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 150))

    // TODO: Replace with real Prisma query when database is set up:
    // const recentActivities = await prisma.activityLog.findMany({
    //   where: { facultyId: session.user.id, ...(type && { type }) },
    //   select: { id: true, action: true, subject: true, time: true, type: true, details: true, count: true, timestamp: true },
    //   orderBy: { timestamp: 'desc' },
    //   take: limit, skip: offset
    // })

    // Filter and paginate mock data
    let filteredActivities = mockRecentActivities
    if (type) {
      filteredActivities = mockRecentActivities.filter(activity => activity.type === type)
    }
    
    const paginatedActivities = filteredActivities.slice(offset, offset + limit)

    console.log('📋 Returning recent activities:', paginatedActivities.length, 'activities')
    
    return NextResponse.json(paginatedActivities)
  } catch (error) {
    console.error('❌ Error fetching recent activities:', error)
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: 'Failed to fetch recent activities'
      }, 
      { status: 500 }
    )
  }
}
