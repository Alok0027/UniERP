import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'

export async function GET(request: NextRequest) {
  try {
    // Temporarily disable authentication for testing
    console.log('✅ Demo mode: Admin /api/analytics accessed')

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')

    switch (type) {
      case 'overview':
        // Get real counts from database
        const [
          totalStudents,
          totalFaculty, 
          totalStaff,
          activeCourses,
          pendingApplications,
          totalUsers
        ] = await Promise.all([
          db.user.count({ where: { role: 'STUDENT' } }),
          db.user.count({ where: { role: 'FACULTY' } }),
          db.user.count({ where: { role: 'STAFF' } }),
          db.course.count(),
          db.admissionForm.count(),
          db.user.count()
        ])

        const totalRevenue = 2850000 // This would come from fee records when implemented
        const systemUptime = 99.8 // This would come from monitoring system
        const dataIntegrity = 100 // This would come from data validation checks

        return NextResponse.json({
          totalStudents,
          totalFaculty,
          totalStaff,
          totalRevenue,
          activeCourses,
          pendingApplications,
          systemUptime,
          dataIntegrity
        })

      case 'system':
        return NextResponse.json({
          database: { status: 'healthy', uptime: 99.9, lastBackup: '2 hours ago' },
          api: { status: 'healthy', responseTime: 120, requests: 15420 },
          storage: { status: 'warning', usage: 78, capacity: '2TB' },
          network: { status: 'healthy', bandwidth: 95, latency: 15 }
        })

      case 'activities':
        return NextResponse.json([
          { type: 'admission', title: '18 new applications received', time: '2 hours ago', priority: 'medium' },
          { type: 'payment', title: 'Fee collection: ₹28.5L today', time: '4 hours ago', priority: 'high' },
          { type: 'system', title: 'Database backup completed', time: '6 hours ago', priority: 'low' },
          { type: 'alert', title: 'System running optimally', time: '8 hours ago', priority: 'low' },
          { type: 'user', title: 'New faculty member registered', time: '1 day ago', priority: 'medium' },
          { type: 'maintenance', title: 'Server maintenance completed', time: '2 days ago', priority: 'low' },
          { type: 'security', title: 'Security scan completed', time: '3 days ago', priority: 'medium' },
          { type: 'backup', title: 'Weekly backup successful', time: '1 week ago', priority: 'low' }
        ])

      case 'stats':
        return NextResponse.json([
          { title: "Today's Attendance", value: '89.5%', change: '+2.1%', trend: 'up' },
          { title: 'Fee Collection Rate', value: '87.3%', change: '+5.2%', trend: 'up' },
          { title: 'System Performance', value: '98.2%', change: '-0.3%', trend: 'down' },
          { title: 'User Satisfaction', value: '4.6/5', change: '+0.2', trend: 'up' },
          { title: 'Active Sessions', value: '342', change: '+12%', trend: 'up' },
          { title: 'Data Processing', value: '99.1%', change: '+0.5%', trend: 'up' }
        ])

      default:
        return NextResponse.json({
          overview: {
            totalStudents: 1250,
            totalFaculty: 85,
            totalStaff: 45,
            totalRevenue: 2850000
          },
          system: {
            database: { status: 'healthy', uptime: 99.9 },
            api: { status: 'healthy', responseTime: 120 }
          },
          activities: [
            { type: 'admission', title: '18 new applications received', time: '2 hours ago' },
            { type: 'payment', title: 'Fee collection: ₹28.5L today', time: '4 hours ago' }
          ],
          stats: [
            { title: "Today's Attendance", value: '89.5%', change: '+2.1%' },
            { title: 'Fee Collection Rate', value: '87.3%', change: '+5.2%' }
          ]
        })
    }
  } catch (error) {
    console.error('❌ Error fetching admin analytics:', error)
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: 'Failed to fetch analytics data'
      }, 
      { status: 500 }
    )
  }
}
