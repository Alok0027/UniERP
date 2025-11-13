'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useQuery } from 'react-query'
import { DashboardCard, StatsCard } from '@college-erp/ui'
import { 
  BookOpen, 
  Calendar, 
  DollarSign, 
  Library, 
  Award, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Users,
  Bell,
  FileText
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'

// Function to fetch student profile data
const fetchStudentProfile = async (studentId: string) => {
  return {
    profile: {
      name: 'Arjun Mehta',
      studentId: 'CSE21001',
      course: 'B.Tech Computer Science',
      semester: 6,
      section: 'A',
      batch: '2021-2025'
    },
    quickActions: [
      { title: 'View Timetable', icon: Calendar, href: '/dashboard/timetable', color: 'blue' },
      { title: 'Check Results', icon: Award, href: '/dashboard/examinations/results', color: 'green' },
      { title: 'Pay Fees', icon: DollarSign, href: '/dashboard/fees', color: 'yellow' },
      { title: 'Library Books', icon: Library, href: '/dashboard/library/my-books', color: 'purple' }
    ],
    notifications: [
      { title: 'Mid-Semester Exams Schedule Released', time: '2 hours ago', priority: 'high' },
      { title: 'Library New Books Arrival', time: '4 hours ago', priority: 'medium' },
      { title: 'Sports Day Registration Open', time: '1 day ago', priority: 'low' },
      { title: 'Assignment Due Tomorrow - Data Structures', time: '6 hours ago', priority: 'high' },
      { title: 'Fee Payment Reminder', time: '2 days ago', priority: 'medium' }
    ]
  }
}

// Function to fetch analytics data
const fetchAnalyticsData = async () => {
  const [statsRes, scheduleRes, activitiesRes, resultsRes] = await Promise.all([
    fetch('/api/analytics?type=stats', { credentials: 'include', cache: 'no-store' }),
    fetch('/api/analytics?type=schedule', { credentials: 'include', cache: 'no-store' }),
    fetch('/api/analytics?type=activities', { credentials: 'include', cache: 'no-store' }),
    fetch('/api/analytics?type=results', { credentials: 'include', cache: 'no-store' })
  ])

  const [stats, schedule, activities, results] = await Promise.all([
    statsRes.json(),
    scheduleRes.json(),
    activitiesRes.json(),
    resultsRes.json()
  ])

  return { stats, schedule, activities, results }
}

export default function StudentDashboardPage() {
  const { data: session } = useSession()
  const studentId = session?.user?.student?.studentId
  
  // State for analytics data
  const [analyticsData, setAnalyticsData] = useState<any>(null)
  const [analyticsLoading, setAnalyticsLoading] = useState(true)
  const [analyticsError, setAnalyticsError] = useState<string | null>(null)

  // Fetch profile data
  const { data: profileData, isLoading: profileLoading } = useQuery(
    ['studentProfile', studentId],
    () => fetchStudentProfile(studentId!),
    {
      enabled: !!studentId,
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
        
        console.log('📊 Student Analytics loaded:', result)
      } catch (error) {
        console.error('❌ Student Analytics error:', error)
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
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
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
            className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  const { profile, notifications } = profileData || {}
  
  // Extract dynamic values from analytics API
  const dynamicStats = {
    attendance: analyticsData?.stats?.attendance || '0%',
    gpa: analyticsData?.stats?.gpa || '0.0',
    pendingFees: analyticsData?.stats?.pendingFees || 0,
    issuedBooks: analyticsData?.stats?.issuedBooks || 0
  }
  
  const todaySchedule = analyticsData?.schedule || []
  const recentActivity = analyticsData?.activities || []
  const recentResults = analyticsData?.results || []

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-normal">Welcome back, {profile?.name}!</h1>
            <p className="text-blue-100 mt-1">
              {profile?.studentId} • {profile?.course} • Semester {profile?.semester}
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-normal">{dynamicStats?.gpa || '0.0'}</div>
            <div className="text-sm text-blue-100">Current CGPA</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Attendance"
          value={dynamicStats?.attendance || '0%'}
          icon={Calendar}
          color="blue"
        />
        <StatsCard
          title="GPA"
          value={dynamicStats?.gpa || '0.0'}
          icon={Award}
          color="green"
        />
        <StatsCard
          title="Pending Fees"
          value={dynamicStats?.pendingFees ? `₹${dynamicStats.pendingFees}` : '₹0'}
          icon={DollarSign}
          color="yellow"
        />
        <StatsCard
          title="Library Books"
          value={dynamicStats?.issuedBooks?.toString() || '0'}
          icon={Library}
          color="purple"
        />
      </div>

      {/* Today's Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-blue-600" />
            Today's Schedule
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {todaySchedule?.slice(0, 4).map((event: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div>
                  <h4 className="font-normal text-gray-900">{event.title}</h4>
                  <p className="text-sm text-gray-600">{event.type}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-normal text-blue-600">{event.time}</div>
                  <div className="text-xs text-gray-500">{event.date}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Results */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Award className="h-5 w-5 mr-2 text-green-600" />
            Recent Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentResults?.map((result: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h4 className="font-normal text-gray-900">{result.subject}</h4>
                  <p className="text-sm text-gray-600">Grade: {result.grade}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-normal text-green-600">{result.marks}/{result.maxMarks}</div>
                  <div className="text-xs text-gray-500">{result.date}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest academic activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity?.map((activity: any, index: number) => (
                  <div key={index} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm font-normal text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Announcements */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {profileData?.quickActions?.map((action: any, index: number) => (
                  <button
                    key={index}
                    className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      action.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      action.color === 'green' ? 'bg-blue-100 text-blue-600' :
                      action.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-blue-200 text-blue-700'
                    }`}>
                      <action.icon className="w-4 h-4" />
                    </div>
                    <span className="font-normal">{action.title}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Announcements */}
          <Card>
            <CardHeader>
              <CardTitle>Announcements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {notifications?.map((announcement: any, index: number) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-normal text-sm">{announcement.title}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {new Date(announcement.date).toLocaleDateString()}
                        </div>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${
                        announcement.priority === 'high' ? 'bg-red-500' :
                        announcement.priority === 'medium' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Academic Calendar */}
      <Card>
        <CardHeader>
          <CardTitle>This Week's Schedule</CardTitle>
          <CardDescription>Your upcoming classes and activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 md:grid-cols-7">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
              <div key={day} className="p-3 border rounded-lg">
                <div className="font-normal text-sm text-center mb-2">{day}</div>
                <div className="space-y-1">
                  {index < 5 && (
                    <>
                      <div className="text-xs bg-blue-100 text-blue-800 p-1 rounded">
                        09:00 - Data Structures
                      </div>
                      <div className="text-xs bg-blue-100 text-green-800 p-1 rounded">
                        11:00 - Database Systems
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
