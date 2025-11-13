import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'

// Mock analytics data for faculty dashboard
const mockAnalyticsData = {
  classes: {
    value: 8,
    change: '+2 this semester',
    trend: { value: 2, isPositive: true },
    description: 'Active classes this semester'
  },
  students: {
    value: 245,
    change: '+15 new enrollments',
    trend: { value: 15, isPositive: true },
    description: 'Total enrolled students'
  },
  assignments: {
    value: 12,
    change: '3 pending review',
    trend: { value: 3, isPositive: false },
    description: 'Pending assignments to grade'
  },
  attendance: {
    value: 92,
    change: '+3% this month',
    trend: { value: 3, isPositive: true },
    description: 'Average attendance percentage'
  }
}

export async function GET(request: NextRequest) {
  try {
    // For demo purposes, skip authentication check
    // TODO: Re-enable authentication when NextAuth is properly configured
    // const session = await getServerSession(authOptions)
    // if (!session) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    // }

    console.log('✅ Demo mode: /api/analytics accessed')

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200))

    const { searchParams } = new URL(request.url)
    const metric = searchParams.get('metric')

    console.log('📊 Analytics API called with metric:', metric)

    // Return specific metric or all metrics
    if (metric && mockAnalyticsData[metric as keyof typeof mockAnalyticsData]) {
      const data = mockAnalyticsData[metric as keyof typeof mockAnalyticsData]
      return NextResponse.json(data)
    }

    // Return all metrics if no specific metric requested
    return NextResponse.json({
      success: true,
      data: mockAnalyticsData,
      timestamp: new Date().toISOString()
    })

    // In a real implementation with database, you would use:
    // const analytics = await prisma.analytics.findMany({
    //   where: {
    //     metric,
    //     facultyId: session.user.facultyId
    //   },
    //   orderBy: {
    //     date: 'desc'
    //   }
    // })
    // return NextResponse.json(analytics)
  } catch (error) {
    console.error('❌ Error fetching analytics:', error)
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: 'Failed to fetch analytics data'
      }, 
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const data = await request.json()
    
    // In a real implementation, you would create analytics with Prisma:
    // const analytic = await prisma.analytics.create({
    //   data: {
    //     ...data,
    //     facultyId: session.user.facultyId
    //   }
    // })

    // For now, return mock success response
    const mockAnalytic = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json(mockAnalytic, { status: 201 })
  } catch (error) {
    console.error('Error creating analytic:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
