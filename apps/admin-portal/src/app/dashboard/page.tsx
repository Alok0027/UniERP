'use client'

import { useState, useEffect } from 'react'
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

// Function to fetch admin profile data
const fetchAdminProfile = async () => {
  return {
    profile: {
      name: 'Dr. Rajesh Kumar',
      role: 'Principal',
      department: 'Administration',
      employeeId: 'ADM001'
    },
    quickActions: [
      { title: 'Manage Users', icon: Users, href: '/dashboard/users', color: 'blue' },
      { title: 'System Reports', icon: BarChart3, href: '/dashboard/reports', color: 'green' },
      { title: 'Fee Management', icon: DollarSign, href: '/dashboard/fees', color: 'yellow' },
      { title: 'Academic Calendar', icon: Calendar, href: '/dashboard/calendar', color: 'purple' }
    ],
    notifications: [
      { title: 'New admission applications received', time: '2 hours ago', priority: 'high' },
      { title: 'System backup completed successfully', time: '4 hours ago', priority: 'medium' },
      { title: 'Monthly fee collection report ready', time: '6 hours ago', priority: 'medium' },
      { title: 'Database maintenance scheduled', time: '1 day ago', priority: 'low' },
      { title: 'New faculty onboarding pending', time: '2 days ago', priority: 'high' }
    ]
  }
}

// Function to fetch analytics data
const fetchAnalyticsData = async () => {
  const [overviewRes, systemRes, activitiesRes, statsRes] = await Promise.all([
    fetch('/api/analytics?type=overview', { credentials: 'include', cache: 'no-store' }),
    fetch('/api/analytics?type=system', { credentials: 'include', cache: 'no-store' }),
    fetch('/api/analytics?type=activities', { credentials: 'include', cache: 'no-store' }),
    fetch('/api/analytics?type=stats', { credentials: 'include', cache: 'no-store' })
  ])

  const [overview, system, activities, stats] = await Promise.all([
    overviewRes.json(),
    systemRes.json(),
    activitiesRes.json(),
    statsRes.json()
  ])

  return { overview, system, activities, stats }
}

export default function AdminDashboardPage() {
  const { data: session } = useSession()
  
  // State for analytics data
  const [analyticsData, setAnalyticsData] = useState<any>(null)
  const [analyticsLoading, setAnalyticsLoading] = useState(true)
  const [analyticsError, setAnalyticsError] = useState<string | null>(null)

  // Fetch profile data
  const { data: profileData, isLoading: profileLoading } = useQuery(
    ['adminProfile'],
    fetchAdminProfile,
    {
      refetchInterval: 5 * 60 * 1000,
    }
  )
  
  // Fetch analytics data on component mount
  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setAnalyticsLoading(true)
        setAnalyticsError(null)
        
        // Fetch all analytics data
        const result = await fetchAnalyticsData()
        setAnalyticsData(result)
        
        console.log('📊 Admin Analytics loaded:', result)
      } catch (error) {
        console.error('❌ Admin Analytics error:', error)
        setAnalyticsError(error instanceof Error ? error.message : 'Failed to load analytics')
      } finally {
        setAnalyticsLoading(false)
      }
    }
    
    loadAnalytics()
  }, [])

  if (profileLoading || analyticsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
        <span className="ml-3 text-gray-600">
          Loading {profileLoading ? 'profile' : 'analytics'}...
        </span>
      </div>
    )
  }
  
  if (analyticsError) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-red-600 mb-2">⚠️ Error loading dashboard</div>
          <div className="text-gray-600 mb-4">{analyticsError}</div>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-3 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  const { profile, quickActions, notifications } = profileData || {}
  
  // Extract dynamic values from analytics API
  const overview = analyticsData?.overview || {}
  const recentActivity = analyticsData?.activities || []
  const systemHealth = analyticsData?.system || {}
  const quickStats = analyticsData?.stats || []
  
  // Mock module status (can be added to analytics API later)
  const moduleStatus = [
    { name: 'Student Portal', status: 'active', users: overview.totalStudents || 1250, uptime: 99.8 },
    { name: 'Faculty Portal', status: 'active', users: overview.totalFaculty || 85, uptime: 99.9 },
    { name: 'Admin Portal', status: 'active', users: 15, uptime: 100 },
    { name: 'Parent Portal', status: 'active', users: Math.floor((overview.totalStudents || 1250) * 0.8), uptime: 99.5 },
    { name: 'Library System', status: 'active', users: Math.floor((overview.totalStudents || 1250) * 0.6), uptime: 99.5 },
    { name: 'Fee Management', status: 'active', users: overview.totalStudents || 1250, uptime: 99.7 }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700 rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-4 left-4 w-24 h-24 bg-purple-300 rounded-full blur-2xl"></div>
        </div>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-normal mb-2">Admin Control Center</h1>
              <p className="text-purple-100 text-lg">
                Complete oversight of College ERP System • {session?.user?.role}
              </p>
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1 text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  System Online
                </div>
                <div className="text-sm text-purple-200">
                  Last updated: {new Date().toLocaleTimeString()}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-normal mb-1">{overview?.systemUptime}%</div>
              <div className="text-purple-200 text-sm">System Uptime</div>
              <div className="w-24 h-2 bg-white/20 rounded-full mt-2">
                <div 
                  className="h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full transition-all duration-1000"
                  style={{ width: `${overview?.systemUptime || 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Students"
          value={overview?.totalStudents?.toLocaleString() || '0'}
          icon={GraduationCap}
          color="purple"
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
                      health.status === 'healthy' ? 'bg-purple-100 text-green-800' :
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
                      module.uptime >= 99 ? 'text-purple-600' :
                      module.uptime >= 95 ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {module.uptime}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <span className={`font-normal capitalize ${
                      module.status === 'active' ? 'text-purple-600' :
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
                <span className="font-normal text-purple-600">100%</span>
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
                <span className="font-normal text-purple-600">Valid</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Security Scan:</span>
                <span className="font-normal">2 hours ago</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Threats Detected:</span>
                <span className="font-normal text-purple-600">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Failed Login Attempts:</span>
                <span className="font-normal">3 (24h)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Security Score:</span>
                <span className="font-normal text-purple-600">A+</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
