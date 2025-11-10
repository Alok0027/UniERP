'use client'

import { useSession } from 'next-auth/react'
import { useQuery } from 'react-query'
import { DashboardCard, StatsCard } from '@college-erp/ui'
import { 
  Users, 
  GraduationCap, 
  UserCog, 
  DollarSign, 
  BookOpen, 
  Calendar, 
  ClipboardList, 
  Library, 
  Building, 
  Activity, 
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  Shield,
  Database,
  Globe
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { Button } from '@college-erp/ui'

// Mock function to fetch admin dashboard data
const fetchAdminDashboard = async () => {
  return {
    overview: {
      totalStudents: 2547,
      totalFaculty: 142,
      totalStaff: 89,
      totalRevenue: 12500000,
      activeCourses: 28,
      pendingApplications: 156,
      systemUptime: 99.8,
      dataIntegrity: 100
    },
    recentActivity: [
      { type: 'admission', title: '25 new applications received', time: '2 hours ago', priority: 'medium' },
      { type: 'payment', title: 'Fee collection: ₹2.5L today', time: '4 hours ago', priority: 'high' },
      { type: 'system', title: 'Database backup completed', time: '6 hours ago', priority: 'low' },
      { type: 'alert', title: '3 students with low attendance', time: '8 hours ago', priority: 'medium' }
    ],
    systemHealth: {
      database: { status: 'healthy', uptime: 99.9, lastBackup: '2 hours ago' },
      api: { status: 'healthy', responseTime: 120, requests: 15420 },
      storage: { status: 'warning', usage: 78, capacity: '2TB' },
      network: { status: 'healthy', bandwidth: 95, latency: 15 }
    },
    quickStats: [
      { title: 'Today\'s Attendance', value: '89.5%', change: '+2.1%', trend: 'up' },
      { title: 'Fee Collection Rate', value: '87.3%', change: '+5.2%', trend: 'up' },
      { title: 'System Performance', value: '98.2%', change: '-0.3%', trend: 'down' },
      { title: 'User Satisfaction', value: '4.6/5', change: '+0.2', trend: 'up' }
    ],
    moduleStatus: [
      { name: 'Student Portal', status: 'active', users: 2547, uptime: 99.8 },
      { name: 'Faculty Portal', status: 'active', users: 142, uptime: 99.9 },
      { name: 'Admin Portal', status: 'active', users: 15, uptime: 100 },
      { name: 'Mobile App', status: 'maintenance', users: 1890, uptime: 95.2 },
      { name: 'Library System', status: 'active', users: 890, uptime: 99.5 },
      { name: 'Fee Management', status: 'active', users: 2547, uptime: 99.7 }
    ]
  }
}

export default function AdminDashboardPage() {
  const { data: session } = useSession()

  const { data: dashboardData, isLoading } = useQuery(
    ['adminDashboard'],
    fetchAdminDashboard,
    {
      refetchInterval: 30 * 1000, // Refetch every 30 seconds for real-time data
    }
  )

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  const { overview, recentActivity, systemHealth, quickStats, moduleStatus } = dashboardData || {}

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 to-violet-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium">Admin Control Center</h1>
            <p className="text-purple-100 mt-1">
              Complete oversight of College ERP System • {session?.user?.role}
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-medium">{overview?.systemUptime}%</div>
            <div className="text-sm text-purple-100">System Uptime</div>
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Students"
          value={overview?.totalStudents?.toLocaleString() || '0'}
          icon={GraduationCap}
          color="blue"
        />
        <StatsCard
          title="Faculty & Staff"
          value={((overview?.totalFaculty || 0) + (overview?.totalStaff || 0)).toString()}
          icon={UserCog}
          color="green"
        />
        <StatsCard
          title="Active Courses"
          value={overview?.activeCourses?.toString() || '0'}
          icon={BookOpen}
          color="purple"
        />
        <StatsCard
          title="Monthly Revenue"
          value={`₹${((overview?.totalRevenue || 0) / 100000)?.toFixed(1)}L`}
          icon={DollarSign}
          color="yellow"
        />
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {quickStats?.map((stat, index) => (
          <DashboardCard
            key={index}
            title={stat.title}
            value={stat.value}
            description={`${stat.change} from last period`}
            icon={stat.trend === 'up' ? TrendingUp : Activity}
            trend={{ value: parseFloat(stat.change.replace('%', '').replace('+', '')), isPositive: stat.trend === 'up' }}
          />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* System Health */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>System Health Monitor</CardTitle>
              <CardDescription>Real-time system performance and health metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(systemHealth || {}).map(([key, health]: [string, any]) => (
                  <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        health.status === 'healthy' ? 'bg-green-500' :
                        health.status === 'warning' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}></div>
                      <div>
                        <div className="font-normal capitalize">{key}</div>
                        <div className="text-sm text-muted-foreground">
                          {health.uptime && `Uptime: ${health.uptime}%`}
                          {health.responseTime && `Response: ${health.responseTime}ms`}
                          {health.usage && `Usage: ${health.usage}%`}
                          {health.bandwidth && `Bandwidth: ${health.bandwidth}%`}
                        </div>
                      </div>
                    </div>
                    <div className={`px-2 py-1 text-xs rounded-full ${
                      health.status === 'healthy' ? 'bg-green-100 text-green-800' :
                      health.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {health.status}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest system events and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity?.map((activity, index) => (
                <div key={index} className="p-3 border rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-normal text-sm">{activity.title}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {activity.time}
                      </div>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${
                      activity.priority === 'high' ? 'bg-red-500' :
                      activity.priority === 'medium' ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`}></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Module Status */}
      <Card>
        <CardHeader>
          <CardTitle>Module Status Overview</CardTitle>
          <CardDescription>Status and performance of all ERP modules</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {moduleStatus?.map((module, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-normal">{module.name}</h3>
                  <div className={`w-3 h-3 rounded-full ${
                    module.status === 'active' ? 'bg-green-500' :
                    module.status === 'maintenance' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}></div>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Active Users:</span>
                    <span className="font-normal">{module.users.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Uptime:</span>
                    <span className={`font-normal ${
                      module.uptime >= 99 ? 'text-green-600' :
                      module.uptime >= 95 ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {module.uptime}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <span className={`font-normal capitalize ${
                      module.status === 'active' ? 'text-green-600' :
                      module.status === 'maintenance' ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {module.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Administrative Actions</CardTitle>
          <CardDescription>Common administrative tasks and system controls</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Users className="w-6 h-6" />
              <span>Manage Users</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Database className="w-6 h-6" />
              <span>System Backup</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <BarChart3 className="w-6 h-6" />
              <span>Generate Reports</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Shield className="w-6 h-6" />
              <span>Security Audit</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* System Information */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">ERP Version:</span>
                <span className="font-normal">v1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Database:</span>
                <span className="font-normal">PostgreSQL 14.2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Update:</span>
                <span className="font-normal">2024-02-15</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Active Sessions:</span>
                <span className="font-normal">2,689</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Data Integrity:</span>
                <span className="font-normal text-green-600">100%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">SSL Certificate:</span>
                <span className="font-normal text-green-600">Valid</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Security Scan:</span>
                <span className="font-normal">2 hours ago</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Threats Detected:</span>
                <span className="font-normal text-green-600">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Failed Login Attempts:</span>
                <span className="font-normal">3 (24h)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Security Score:</span>
                <span className="font-normal text-green-600">A+</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
