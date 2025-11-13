import { NextRequest, NextResponse } from 'next/server'

// Mock analytics data for faculty dashboard
const mockAnalyticsData = {
  classes: {
    value: 8,
    trend: { value: 2, isPositive: true },
    description: 'Active classes this semester'
  },
  students: {
    value: 245,
    trend: { value: 12, isPositive: true },
    description: 'Total enrolled students'
  },
  assignments: {
    value: 12,
    trend: { value: 3, isPositive: false },
    description: 'Pending assignments to grade'
  },
  attendance: {
    value: 92,
    trend: { value: 5, isPositive: true },
    description: 'Average attendance percentage'
  }
}

export async function GET(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300))

    const { searchParams } = new URL(request.url)
    const metric = searchParams.get('metric')

    console.log('📊 Analytics API called with metric:', metric)

    // Return specific metric or all metrics
    if (metric && mockAnalyticsData[metric as keyof typeof mockAnalyticsData]) {
      const data = mockAnalyticsData[metric as keyof typeof mockAnalyticsData]
      return NextResponse.json({
        success: true,
        metric,
        data,
        timestamp: new Date().toISOString()
      })
    }

    // Return all metrics if no specific metric requested
    return NextResponse.json({
      success: true,
      data: mockAnalyticsData,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        message: 'Failed to fetch analytics data'
      }, 
      { status: 500 }
    )
  }
}
