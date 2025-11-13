import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || !['SUPER_ADMIN', 'ADMIN', 'PRINCIPAL'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Fetch dashboard data
    const [
      totalStudents,
      totalFaculty,
      totalStaff,
      activeCourses,
      pendingApplications,
      recentPayments
    ] = await Promise.all([
      db.student.count({ where: { isActive: true } }),
      db.faculty.count({ where: { isActive: true } }),
      db.staff.count({ where: { isActive: true } }),
      db.course.count({ where: { isActive: true } }),
      db.admissionForm.count({ where: { status: 'PENDING' } }),
      db.feeRecord.findMany({
        where: {
          status: 'COMPLETED',
          paidAt: {
            gte: new Date(Date.now() - 24 * 60 * 60 * 1000) // Last 24 hours
          }
        },
        select: { paidAmount: true }
      })
    ])

    const totalRevenue = recentPayments.reduce((sum, payment) => 
      sum + Number(payment.paidAmount), 0
    )

    // System health metrics
    const systemHealth = {
      database: { status: 'healthy', uptime: 99.9, lastBackup: '2 hours ago' },
      api: { status: 'healthy', responseTime: 120, requests: 15420 },
      storage: { status: 'warning', usage: 78, capacity: '2TB' },
      network: { status: 'healthy', bandwidth: 95, latency: 15 }
    }

    // Recent activity
    const recentActivity = [
      { type: 'admission', title: `${pendingApplications} new applications received`, time: '2 hours ago', priority: 'medium' },
      { type: 'payment', title: `Fee collection: ₹${(totalRevenue / 100000).toFixed(1)}L today`, time: '4 hours ago', priority: 'high' },
      { type: 'system', title: 'Database backup completed', time: '6 hours ago', priority: 'low' },
      { type: 'alert', title: 'System running optimally', time: '8 hours ago', priority: 'low' }
    ]

    // Quick stats
    const quickStats = [
      { title: 'Today\'s Attendance', value: '89.5%', change: '+2.1%', trend: 'up' },
      { title: 'Fee Collection Rate', value: '87.3%', change: '+5.2%', trend: 'up' },
      { title: 'System Performance', value: '98.2%', change: '-0.3%', trend: 'down' },
      { title: 'User Satisfaction', value: '4.6/5', change: '+0.2', trend: 'up' }
    ]

    // Module status
    const moduleStatus = [
      { name: 'Student Portal', status: 'active', users: totalStudents, uptime: 99.8 },
      { name: 'Faculty Portal', status: 'active', users: totalFaculty, uptime: 99.9 },
      { name: 'Admin Portal', status: 'active', users: 15, uptime: 100 },
      { name: 'Parent Portal', status: 'active', users: Math.floor(totalStudents * 0.8), uptime: 99.5 },
      { name: 'Library System', status: 'active', users: Math.floor(totalStudents * 0.6), uptime: 99.5 },
      { name: 'Fee Management', status: 'active', users: totalStudents, uptime: 99.7 }
    ]

    const dashboardData = {
      overview: {
        totalStudents,
        totalFaculty,
        totalStaff,
        totalRevenue,
        activeCourses,
        pendingApplications,
        systemUptime: 99.8,
        dataIntegrity: 100
      },
      recentActivity,
      systemHealth,
      quickStats,
      moduleStatus
    }

    return NextResponse.json(dashboardData)
  } catch (error) {
    console.error('Dashboard API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
