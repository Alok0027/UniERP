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
    // Check session authentication
    const session = await getServerSession(authOptions)
    
    if (!session) {
      console.log('❌ Unauthorized access to /api/analytics')
      return NextResponse.json(
        { error: 'Unauthorized', message: 'Please sign in to access this resource' }, 
        { status: 401 }
      )
    }

    console.log('✅ Authenticated user accessing /api/analytics:', session.user?.email)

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
