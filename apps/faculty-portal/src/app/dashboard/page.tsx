'use client'

import { useSession } from 'next-auth/react'
import { useQuery } from 'react-query'
import { DashboardCard, StatsCard } from '@college-erp/ui'
import { useState, useEffect } from 'react'
import { 
  Users, 
  Calendar, 
  BookOpen, 
  ClipboardList, 
  Award, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Bell,
  FileText,
  Video,
  MessageSquare,
  BarChart3
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { Button } from '@college-erp/ui'

// API functions to fetch dynamic data
const fetchAnalyticsData = async (metric?: string) => {
  const url = metric 
    ? `/api/analytics-mock?metric=${metric}`
    : '/api/analytics-mock'
  
  console.log('🚀 Fetching analytics:', url)
  
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Failed to fetch analytics: ${response.status}`)
  }
  
  const result = await response.json()
  console.log('✅ Analytics response:', result)
  return result
}

// Mock function to fetch faculty profile data
const fetchFacultyProfile = async (facultyId: string) => {
  return {
    profile: {
      name: 'Dr. Rajesh Sharma',
      employeeId: 'CSE001',
      designation: 'Professor',
      department: 'Computer Science and Engineering',
      experience: 15,
      qualification: 'Ph.D in Computer Science',
      subjects: ['Data Structures', 'Database Systems', 'Machine Learning']
    },
    todaySchedule: [
      { time: '09:00-10:00', subject: 'Data Structures', class: 'CSE-3A', room: 'CS-101', type: 'lecture' },
      { time: '11:00-12:00', subject: 'Database Systems', class: 'CSE-3B', room: 'CS-102', type: 'practical' },
      { time: '14:00-15:00', subject: 'Machine Learning', class: 'CSE-4A', room: 'CS-103', type: 'lecture' },
      { time: '15:30-16:30', subject: 'Office Hours', class: 'All', room: 'Faculty Room', type: 'consultation' }
    ],
    recentActivity: [
      { type: 'grading', title: 'Database Quiz - CSE 3B', date: '2024-02-15', status: 'pending', count: 42 },
      { type: 'assignment', title: 'Data Structures Project', date: '2024-02-14', status: 'submitted', count: 38 },
      { type: 'attendance', title: 'Machine Learning Class', date: '2024-02-13', status: 'marked', percentage: 92 },
      { type: 'meeting', title: 'Department Meeting', date: '2024-02-12', status: 'attended' }
    ],
    quickActions: [
      { title: 'Mark Attendance', icon: Calendar, href: '/dashboard/classes/attendance', color: 'blue' },
      { title: 'Grade Papers', icon: Award, href: '/dashboard/examinations/grading', color: 'green' },
      { title: 'Create Assignment', icon: ClipboardList, href: '/dashboard/courses/assignments', color: 'yellow' },
      { title: 'Schedule Class', icon: Video, href: '/dashboard/online/schedule', color: 'purple' }
    ],
    notifications: [
      { title: 'New assignment submissions in Data Structures', time: '2 hours ago', priority: 'medium' },
      { title: 'Department meeting scheduled for tomorrow', time: '4 hours ago', priority: 'high' },
      { title: 'Student counseling request from Arjun Mehta', time: '1 day ago', priority: 'medium' }
    ]
  }
}

export default function FacultyDashboardPage() {
  const { data: session } = useSession()
  const facultyId = session?.user?.faculty?.employeeId
  
  // State for analytics data
  const [analyticsData, setAnalyticsData] = useState<any>(null)
  const [analyticsLoading, setAnalyticsLoading] = useState(true)
  const [analyticsError, setAnalyticsError] = useState<string | null>(null)

  // Fetch profile data
  const { data: profileData, isLoading: profileLoading } = useQuery(
    ['facultyProfile', facultyId],
    () => fetchFacultyProfile(facultyId!),
    {
      enabled: !!facultyId,
      refetchInterval: 5 * 60 * 1000,
    }
  )
  
  // Fetch analytics data on component mount
  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setAnalyticsLoading(true)
        setAnalyticsError(null)
        
        // Fetch all metrics at once
        const result = await fetchAnalyticsData()
        setAnalyticsData(result.data)
        
        console.log('📊 Analytics loaded:', result.data)
      } catch (error) {
        console.error('❌ Analytics error:', error)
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
          <div className="text-gray-600 text-sm">{analyticsError}</div>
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

  const { profile, todaySchedule, recentActivity, quickActions, notifications } = profileData || {}
  
  // Extract dynamic values from analytics API
  const dynamicStats = {
    activeClasses: analyticsData?.classes?.value || 0,
    totalStudents: analyticsData?.students?.value || 0,
    pendingGrading: analyticsData?.assignments?.value || 0,
    averageAttendance: analyticsData?.attendance?.value || 0,
    // Keep other static values for now
    upcomingClasses: 3,
    researchPapers: 12,
    ongoingProjects: 2,
    studentSatisfaction: 4.6
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-800 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium">Welcome back, {profile?.name}!</h1>
            <p className="text-blue-100 mt-1">
              {profile?.employeeId} • {profile?.designation} • {profile?.department}
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-medium">{dynamicStats.studentSatisfaction}</div>
            <div className="text-sm text-blue-100">Student Rating</div>
          </div>
        </div>
      </div>

      {/* Stats Cards - Now Dynamic */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Students"
          value={dynamicStats.totalStudents.toString()}
          icon={Users}
          color="blue"
        />
        <StatsCard
          title="Active Classes"
          value={dynamicStats.activeClasses.toString()}
          icon={BookOpen}
          color="green"
        />
        <StatsCard
          title="Pending Grading"
          value={dynamicStats.pendingGrading.toString()}
          icon={ClipboardList}
          color="yellow"
        />
        <StatsCard
          title="Research Papers"
          value={dynamicStats.researchPapers.toString()}
          icon={FileText}
          color="purple"
        />
      </div>

      {/* Dashboard Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <DashboardCard
          title="Average Attendance"
          value={`${dynamicStats.averageAttendance}%`}
          description="Across all classes"
          icon={Calendar}
          trend={analyticsData?.attendance?.trend}
        />
        <DashboardCard
          title="Upcoming Classes"
          value={dynamicStats.upcomingClasses.toString()}
          description="Today's remaining classes"
          icon={Clock}
        />
        <DashboardCard
          title="Research Projects"
          value={dynamicStats.ongoingProjects.toString()}
          description="Currently ongoing"
          icon={BarChart3}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's Schedule */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Your classes and activities for today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todaySchedule?.map((schedule, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 border rounded-lg">
                    <div className="w-20 text-sm font-medium text-muted-foreground">
                      {schedule.time}
                    </div>
                    <div className={`w-3 h-3 rounded-full ${
                      schedule.type === 'lecture' ? 'bg-blue-500' :
                      schedule.type === 'practical' ? 'bg-green-500' :
                      schedule.type === 'consultation' ? 'bg-purple-500' :
                      'bg-gray-500'
                    }`}></div>
                    <div className="flex-1">
                      <div className="font-medium">{schedule.subject}</div>
                      <div className="text-sm text-muted-foreground">
                        {schedule.class} • {schedule.room}
                      </div>
                    </div>
                    <div className={`px-2 py-1 text-xs rounded-full ${
                      schedule.type === 'lecture' ? 'bg-blue-100 text-blue-800' :
                      schedule.type === 'practical' ? 'bg-blue-100 text-green-800' :
                      schedule.type === 'consultation' ? 'bg-blue-200 text-purple-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {schedule.type}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Notifications */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {quickActions?.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="flex items-center justify-start space-x-3 h-auto p-3"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      action.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      action.color === 'green' ? 'bg-blue-100 text-blue-600' :
                      action.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-blue-200 text-blue-700'
                    }`}>
                      <action.icon className="w-4 h-4" />
                    </div>
                    <span className="font-medium">{action.title}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {notifications?.map((notification, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{notification.title}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {notification.time}
                        </div>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${
                        notification.priority === 'high' ? 'bg-red-500' :
                        notification.priority === 'medium' ? 'bg-yellow-500' :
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

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest teaching and academic activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {recentActivity?.map((activity, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    activity.type === 'grading' ? 'bg-yellow-100 text-yellow-600' :
                    activity.type === 'assignment' ? 'bg-blue-100 text-blue-600' :
                    activity.type === 'attendance' ? 'bg-blue-100 text-blue-600' :
                    'bg-blue-200 text-blue-700'
                  }`}>
                    {activity.type === 'grading' && <Award className="w-4 h-4" />}
                    {activity.type === 'assignment' && <ClipboardList className="w-4 h-4" />}
                    {activity.type === 'attendance' && <Calendar className="w-4 h-4" />}
                    {activity.type === 'meeting' && <MessageSquare className="w-4 h-4" />}
                  </div>
                  <div className={`px-2 py-1 text-xs rounded-full ${
                    activity.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    activity.status === 'submitted' ? 'bg-blue-100 text-blue-800' :
                    activity.status === 'marked' ? 'bg-blue-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {activity.status}
                  </div>
                </div>
                <div className="font-medium text-sm">{activity.title}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {new Date(activity.date).toLocaleDateString()}
                  {activity.count && ` • ${activity.count} items`}
                  {activity.percentage && ` • ${activity.percentage}%`}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Subject Overview */}
      <Card>
        <CardHeader>
          <CardTitle>My Subjects</CardTitle>
          <CardDescription>Overview of subjects you're teaching this semester</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {profile?.subjects?.map((subject, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium">{subject}</h3>
                  <BookOpen className="w-5 h-5 text-blue-600" />
                </div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Students:</span>
                    <span className="font-medium">45</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg. Attendance:</span>
                    <span className="font-medium text-blue-600">89%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pending Grading:</span>
                    <span className="font-medium text-yellow-600">8</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  View Details
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
