'use client'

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

// Mock function to fetch student dashboard data
const fetchStudentDashboard = async (studentId: string) => {
  // This would be replaced with actual API calls
  return {
    profile: {
      name: 'Arjun Mehta',
      studentId: 'CSE21001',
      course: 'B.Tech Computer Science',
      semester: 6,
      section: 'A',
      batch: '2021-2025',
      cgpa: 8.7,
      attendancePercentage: 92.5
    },
    stats: {
      totalCredits: 140,
      completedCredits: 120,
      currentSemesterCredits: 20,
      pendingAssignments: 3,
      upcomingExams: 2,
      libraryBooks: 2,
      pendingFees: 0,
      notifications: 5
    },
    recentActivity: [
      { type: 'exam', title: 'Database Systems Mid-Term', date: '2024-02-20', status: 'upcoming' },
      { type: 'assignment', title: 'Data Structures Project', date: '2024-02-15', status: 'pending' },
      { type: 'result', title: 'Computer Networks Quiz', date: '2024-02-10', status: 'published', score: '18/20' },
      { type: 'fee', title: 'Semester Fee Payment', date: '2024-02-01', status: 'paid' }
    ],
    quickActions: [
      { title: 'View Timetable', icon: Calendar, href: '/dashboard/timetable', color: 'blue' },
      { title: 'Check Results', icon: Award, href: '/dashboard/examinations/results', color: 'green' },
      { title: 'Pay Fees', icon: DollarSign, href: '/dashboard/fees', color: 'yellow' },
      { title: 'Library Books', icon: Library, href: '/dashboard/library/my-books', color: 'purple' }
    ],
    announcements: [
      { title: 'Mid-Semester Exams Schedule Released', date: '2024-02-12', priority: 'high' },
      { title: 'Library New Books Arrival', date: '2024-02-10', priority: 'medium' },
      { title: 'Sports Day Registration Open', date: '2024-02-08', priority: 'low' }
    ]
  }
}

export default function StudentDashboardPage() {
  const { data: session } = useSession()
  const studentId = session?.user?.student?.studentId

  const { data: dashboardData, isLoading } = useQuery(
    ['studentDashboard', studentId],
    () => fetchStudentDashboard(studentId!),
    {
      enabled: !!studentId,
      refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
    }
  )

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    )
  }

  const { profile, stats, recentActivity, quickActions, announcements } = dashboardData || {}

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium">Welcome back, {profile?.name}!</h1>
            <p className="text-green-100 mt-1">
              {profile?.studentId} • {profile?.course} • Semester {profile?.semester}
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-medium">{profile?.cgpa}</div>
            <div className="text-sm text-green-100">Current CGPA</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Attendance"
          value={`${profile?.attendancePercentage}%`}
          icon={Calendar}
          color="blue"
        />
        <StatsCard
          title="Pending Assignments"
          value={stats?.pendingAssignments?.toString() || '0'}
          icon={FileText}
          color="yellow"
        />
        <StatsCard
          title="Upcoming Exams"
          value={stats?.upcomingExams?.toString() || '0'}
          icon={Clock}
          color="red"
        />
        <StatsCard
          title="Library Books"
          value={stats?.libraryBooks?.toString() || '0'}
          icon={Library}
          color="purple"
        />
      </div>

      {/* Dashboard Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <DashboardCard
          title="Academic Progress"
          value={`${stats?.completedCredits}/${stats?.totalCredits}`}
          description="Credits completed"
          icon={BookOpen}
          trend={{ value: 85.7, isPositive: true }}
        />
        <DashboardCard
          title="Current Semester"
          value={stats?.currentSemesterCredits?.toString() || '0'}
          description="Credits this semester"
          icon={TrendingUp}
        />
        <DashboardCard
          title="Fee Status"
          value={stats?.pendingFees === 0 ? 'Paid' : `₹${stats?.pendingFees}`}
          description={stats?.pendingFees === 0 ? 'All fees paid' : 'Pending payment'}
          icon={DollarSign}
        />
      </div>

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
                {recentActivity?.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 border rounded-lg">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'exam' ? 'bg-blue-100 text-blue-600' :
                      activity.type === 'assignment' ? 'bg-yellow-100 text-yellow-600' :
                      activity.type === 'result' ? 'bg-green-100 text-green-600' :
                      'bg-purple-100 text-purple-600'
                    }`}>
                      {activity.type === 'exam' && <Clock className="w-5 h-5" />}
                      {activity.type === 'assignment' && <FileText className="w-5 h-5" />}
                      {activity.type === 'result' && <Award className="w-5 h-5" />}
                      {activity.type === 'fee' && <DollarSign className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <div className="font-normal">{activity.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(activity.date).toLocaleDateString()}
                        {activity.score && ` • Score: ${activity.score}`}
                      </div>
                    </div>
                    <div className={`px-2 py-1 text-xs rounded-full ${
                      activity.status === 'upcoming' ? 'bg-blue-100 text-blue-800' :
                      activity.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      activity.status === 'published' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {activity.status}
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
                {quickActions?.map((action, index) => (
                  <button
                    key={index}
                    className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      action.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      action.color === 'green' ? 'bg-green-100 text-green-600' :
                      action.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-purple-100 text-purple-600'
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
                {announcements?.map((announcement, index) => (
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
                      <div className="text-xs bg-green-100 text-green-800 p-1 rounded">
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
