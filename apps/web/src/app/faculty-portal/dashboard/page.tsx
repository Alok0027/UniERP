'use client'

import { useState, useEffect } from 'react'
import { UserCheck, Calendar, Users, BookOpen, ClipboardList, BarChart3, LogOut, TrendingUp, GraduationCap } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import Link from 'next/link'

// TypeScript interfaces
interface TodayClass {
  id: string
  time: string
  subject: string
  room: string
  students: number
  duration?: string
  type: string
}

interface RecentActivity {
  id: string
  action: string
  subject: string
  time: string
  type: string
  details?: string
  count?: number
}

interface StatItem {
  title: string
  value: string
  icon: any
  change: string
}

// Type guard functions
const isTodayClassArray = (data: any): data is TodayClass[] => {
  return Array.isArray(data) && (data.length === 0 || (data[0] && typeof data[0].subject === 'string'))
}

const isRecentActivityArray = (data: any): data is RecentActivity[] => {
  return Array.isArray(data) && (data.length === 0 || (data[0] && typeof data[0].action === 'string'))
}

export default function FacultyDashboardPage() {
  const [user, setUser] = useState<any>(null)

  const [stats, setStats] = useState<StatItem[]>([
    { title: 'My Classes', value: '0', icon: BookOpen, change: '' },
    { title: 'Students', value: '0', icon: Users, change: '' },
    { title: 'Assignments', value: '0', icon: ClipboardList, change: '' },
    { title: 'Attendance Rate', value: '0%', icon: BarChart3, change: '' },
  ])

  const [todayClasses, setTodayClasses] = useState<TodayClass[]>([] as TodayClass[])

  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([] as RecentActivity[])

  useEffect(() => {
    const auth = localStorage.getItem('auth')
    if (auth) {
      const authData = JSON.parse(auth)
      if (authData.isAuthenticated && authData.user.portalType === 'faculty') {
        setUser(authData.user)
      } else {
        window.location.href = '/faculty-portal/auth/signin'
      }
    } else {
      window.location.href = '/faculty-portal/auth/signin'
    }
  }, [])

  useEffect(() => {
    async function loadStats() {
      try {
        const classesRes = await fetch('/api/analytics?metric=classes', { credentials: 'include', cache: 'no-store' })
        const studentsRes = await fetch('/api/analytics?metric=students', { credentials: 'include', cache: 'no-store' })
        const assignmentsRes = await fetch('/api/analytics?metric=assignments', { credentials: 'include', cache: 'no-store' })
        const attendanceRes = await fetch('/api/analytics?metric=attendance', { credentials: 'include', cache: 'no-store' })

        const classesData = await classesRes.json()
        const studentsData = await studentsRes.json()
        const assignmentsData = await assignmentsRes.json()
        const attendanceData = await attendanceRes.json()

        setStats([
          { title: 'My Classes', value: String(classesData.value || 0), icon: BookOpen, change: classesData.change || '' },
          { title: 'Students', value: String(studentsData.value || 0), icon: Users, change: studentsData.change || '' },
          { title: 'Assignments', value: String(assignmentsData.value || 0), icon: ClipboardList, change: assignmentsData.change || '' },
          { title: 'Attendance Rate', value: (attendanceData.value ? attendanceData.value + '%' : '0%'), icon: BarChart3, change: attendanceData.change || '' },
        ])
      } catch (err) {
        console.error('Failed to load dashboard stats:', err)
      }
    }

    async function loadTodayClasses() {
      try {
        const res = await fetch('/api/classes/today', { credentials: 'include', cache: 'no-store' })
        const data = await res.json()
        if (isTodayClassArray(data)) {
          setTodayClasses(data)
        } else {
          setTodayClasses([])
          console.warn('Invalid today classes data format:', data)
        }
      } catch (err) {
        console.error('Failed to load today classes:', err)
        setTodayClasses([])
      }
    }

    async function loadRecentActivities() {
      try {
        const res = await fetch('/api/activities/recent', { credentials: 'include', cache: 'no-store' })
        const data = await res.json()
        if (isRecentActivityArray(data)) {
          setRecentActivities(data)
        } else {
          setRecentActivities([])
          console.warn('Invalid recent activities data format:', data)
        }
      } catch (err) {
        console.error('Failed to load recent activities:', err)
        setRecentActivities([])
      }
    }

    loadTodayClasses()
    loadRecentActivities()
    loadStats()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('auth')
    window.location.href = '/'
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header - PayPal/Razorpay Style */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-medium text-gray-900">UniERP Faculty</h1>
                <p className="text-sm text-gray-600">Teaching & Academic Management</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-normal text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-600">Faculty Member</p>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-medium mb-2">Welcome back, {user.name}!</h2>
              <p className="text-blue-100 text-lg">Manage your classes, track student progress, and access teaching resources</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-medium">8</div>
              <div className="text-sm text-blue-100">Active Classes</div>
            </div>
          </div>
        </div>

        {/* Stats Grid - PayPal Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="border-gray-200 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-normal text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-2xl font-medium text-gray-900">{stat.value}</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                        <span className="text-sm text-gray-600">{stat.change}</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Today's Classes */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                Today's Classes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todayClasses.map((cls, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div>
                      <h4 className="font-normal text-gray-900">{cls.subject}</h4>
                      <p className="text-sm text-gray-600">{cls.room} • {cls.students} students</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-normal text-blue-600">{cls.time}</p>
                      <Button size="sm" className="mt-1 bg-blue-600 hover:bg-blue-700 text-white">
                        Join Class
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <ClipboardList className="h-5 w-5 mr-2 text-blue-600" />
                Recent Activities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm font-normal text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-600">{activity.subject}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-lg font-normal text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Link href="/faculty-portal/attendance" className="h-16 bg-blue-600 hover:bg-blue-700 text-white justify-start px-6 rounded-lg flex items-center transition-colors">
              <ClipboardList className="h-5 w-5 mr-3" />
              <div className="text-left">
                <div className="font-normal">Mark Attendance</div>
                <div className="text-sm opacity-90">Today's classes</div>
              </div>
            </Link>
            <Link href="/faculty-portal/assignments" className="h-16 border border-gray-300 justify-start px-6 hover:bg-gray-50 rounded-lg flex items-center transition-colors">
              <BookOpen className="h-5 w-5 mr-3 text-gray-600" />
              <div className="text-left">
                <div className="font-normal text-gray-900">Create Assignment</div>
                <div className="text-sm text-gray-600">New task</div>
              </div>
            </Link>
            <Link href="/faculty-portal/grades" className="h-16 border border-gray-300 justify-start px-6 hover:bg-gray-50 rounded-lg flex items-center transition-colors">
              <BarChart3 className="h-5 w-5 mr-3 text-gray-600" />
              <div className="text-left">
                <div className="font-normal text-gray-900">Grade Students</div>
                <div className="text-sm text-gray-600">Review work</div>
              </div>
            </Link>
            <Link href="/faculty-portal/classes" className="h-16 border border-gray-300 justify-start px-6 hover:bg-gray-50 rounded-lg flex items-center transition-colors">
              <Users className="h-5 w-5 mr-3 text-gray-600" />
              <div className="text-left">
                <div className="font-normal text-gray-900">View Classes</div>
                <div className="text-sm text-gray-600">Manage courses</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Faculty Modules */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Teaching Modules</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-gray-200 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group">
              <CardContent className="p-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gray-100 group-hover:bg-blue-100 rounded-lg flex items-center justify-center mr-4 transition-colors">
                    <BarChart3 className="h-6 w-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">Examination Management</h4>
                    <p className="text-sm text-gray-600 leading-relaxed mb-3">Create exams, manage questions, and process results</p>
                    <div className="space-y-1 text-xs text-gray-600">
                      <div>• Question Bank Management</div>
                      <div>• Online Exam Creation</div>
                      <div>• Auto Grading System</div>
                      <div>• Result Processing</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-gray-200 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group">
              <CardContent className="p-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gray-100 group-hover:bg-blue-100 rounded-lg flex items-center justify-center mr-4 transition-colors">
                    <BookOpen className="h-6 w-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">Library Resources</h4>
                    <p className="text-sm text-gray-600 leading-relaxed mb-3">Access digital library and research materials</p>
                    <div className="space-y-1 text-xs text-gray-600">
                      <div>• Digital Book Catalog</div>
                      <div>• Research Resources</div>
                      <div>• E-book Access</div>
                      <div>• Academic Journals</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
