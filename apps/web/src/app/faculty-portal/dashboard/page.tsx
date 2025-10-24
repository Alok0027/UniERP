'use client'

import { useState, useEffect } from 'react'
import { UserCheck, Calendar, Users, BookOpen, ClipboardList, BarChart3, LogOut } from 'lucide-react'

export default function FacultyDashboardPage() {
  const [user, setUser] = useState<any>(null)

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

  const handleLogout = () => {
    localStorage.removeItem('auth')
    window.location.href = '/'
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const stats = [
    { title: 'My Classes', value: '8', icon: BookOpen, color: 'bg-blue-500' },
    { title: 'Students', value: '245', icon: Users, color: 'bg-green-500' },
    { title: 'Assignments', value: '12', icon: ClipboardList, color: 'bg-purple-500' },
    { title: 'Attendance Rate', value: '92%', icon: BarChart3, color: 'bg-yellow-500' },
  ]

  const todayClasses = [
    { time: '09:00 AM', subject: 'Data Structures', room: 'CS-101', students: 45 },
    { time: '11:00 AM', subject: 'Database Systems', room: 'CS-102', students: 38 },
    { time: '02:00 PM', subject: 'Computer Networks', room: 'CS-103', students: 42 },
  ]

  const recentActivities = [
    { action: 'Graded Assignment', subject: 'Data Structures', time: '2 hours ago' },
    { action: 'Marked Attendance', subject: 'Database Systems', time: '4 hours ago' },
    { action: 'Posted Announcement', subject: 'Computer Networks', time: '1 day ago' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <UserCheck className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Faculty Portal</h1>
                <p className="text-sm text-gray-500">UniERP Management System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Welcome, {user.name}</p>
                <p className="text-xs text-gray-500">Faculty Member</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center px-3 py-2 text-sm text-gray-700 hover:text-red-600 transition-colors"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-6 text-white mb-8">
          <h2 className="text-2xl font-bold mb-2">Welcome to Faculty Dashboard</h2>
          <p className="text-blue-100">
            Manage your classes, track student progress, and access teaching resources.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Today's Classes */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                Today's Classes
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {todayClasses.map((cls, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">{cls.subject}</h4>
                      <p className="text-sm text-gray-500">{cls.room} • {cls.students} students</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-blue-600">{cls.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                <ClipboardList className="h-5 w-5 mr-2 text-green-600" />
                Recent Activities
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-500">{activity.subject}</p>
                      <p className="text-xs text-gray-400">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Faculty Modules */}
        <div className="mt-8 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Faculty ERP Modules</h3>
            <p className="text-sm text-gray-500">Access teaching and academic management tools</p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer hover:border-blue-300">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                  </div>
                  <h4 className="ml-3 font-medium text-gray-900">Examination Management</h4>
                </div>
                <p className="text-sm text-gray-500 mb-3">Create exams, manage questions, and process results</p>
                <div className="space-y-1 text-xs text-gray-600">
                  <div>• Question Bank Management</div>
                  <div>• Online Exam Creation</div>
                  <div>• Auto Grading System</div>
                  <div>• Result Processing</div>
                </div>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer hover:border-purple-300">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <BookOpen className="h-5 w-5 text-purple-600" />
                  </div>
                  <h4 className="ml-3 font-medium text-gray-900">Library Resources</h4>
                </div>
                <p className="text-sm text-gray-500 mb-3">Access digital library and research materials</p>
                <div className="space-y-1 text-xs text-gray-600">
                  <div>• Digital Book Catalog</div>
                  <div>• Research Resources</div>
                  <div>• E-book Access</div>
                  <div>• Academic Journals</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <ClipboardList className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Mark Attendance</span>
              </button>
              <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <BookOpen className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Create Assignment</span>
              </button>
              <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <BarChart3 className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Grade Students</span>
              </button>
              <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Users className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">View Students</span>
              </button>
            </div>
          </div>
        </div>

        {/* Portal Navigation */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 mb-4">Switch to other portals:</p>
          <div className="flex justify-center space-x-4">
            <a href="/admin-portal/auth/signin" className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors">
              Admin Portal
            </a>
            <a href="/student-portal/auth/signin" className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
              Student Portal
            </a>
            <a href="/parent-portal/auth/signin" className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors">
              Parent Portal
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
