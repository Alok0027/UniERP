'use client'

import { useState, useEffect } from 'react'
import { Heart, Calendar, BarChart3, DollarSign, MessageCircle, CheckCircle, AlertTriangle, LogOut } from 'lucide-react'

export default function ParentDashboardPage() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const auth = localStorage.getItem('auth')
    if (auth) {
      const authData = JSON.parse(auth)
      if (authData.isAuthenticated && authData.user.portalType === 'parent') {
        setUser(authData.user)
      } else {
        window.location.href = '/parent-portal/auth/signin'
      }
    } else {
      window.location.href = '/parent-portal/auth/signin'
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('auth')
    window.location.href = '/'
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    )
  }

  const childInfo = {
    name: 'Rahul Sharma',
    class: 'Computer Science - 6th Semester',
    rollNumber: 'CS2021001',
    attendance: 92,
    cgpa: 8.4,
    pendingFees: 15000
  }

  const stats = [
    { title: 'Attendance', value: '92%', icon: CheckCircle, color: 'bg-green-500', status: 'good' },
    { title: 'CGPA', value: '8.4', icon: BarChart3, color: 'bg-blue-500', status: 'excellent' },
    { title: 'Pending Fees', value: '₹15,000', icon: DollarSign, color: 'bg-red-500', status: 'attention' },
    { title: 'Messages', value: '3', icon: MessageCircle, color: 'bg-purple-500', status: 'new' },
  ]

  const recentGrades = [
    { subject: 'Data Structures', test: 'Mid-term Exam', grade: 'A', marks: '85/100', date: '2024-02-15' },
    { subject: 'Database Systems', test: 'Assignment 3', grade: 'A-', marks: '78/100', date: '2024-02-12' },
    { subject: 'Computer Networks', test: 'Quiz 2', grade: 'B+', marks: '82/100', date: '2024-02-10' },
  ]

  const attendanceData = [
    { subject: 'Data Structures', present: 28, total: 30, percentage: 93 },
    { subject: 'Database Systems', present: 26, total: 28, percentage: 93 },
    { subject: 'Computer Networks', present: 25, total: 28, percentage: 89 },
    { subject: 'Software Engineering', present: 27, total: 30, percentage: 90 },
  ]

  const messages = [
    { from: 'Class Teacher', subject: 'Parent-Teacher Meeting', date: '2 hours ago', priority: 'high' },
    { from: 'Finance Office', subject: 'Fee Payment Reminder', date: '1 day ago', priority: 'medium' },
    { from: 'Library', subject: 'Book Return Reminder', date: '2 days ago', priority: 'low' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-orange-600 mr-3" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Parent Portal</h1>
                <p className="text-sm text-gray-500">UniERP Management System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Welcome, {user.name}</p>
                <p className="text-xs text-gray-500">Parent of {childInfo.name}</p>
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
        <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-6 text-white mb-8">
          <h2 className="text-2xl font-bold mb-2">Welcome to Parent Dashboard</h2>
          <p className="text-orange-100">
            Monitor {childInfo.name}'s academic progress and stay connected with the school.
          </p>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-orange-200">Student:</p>
              <p className="font-semibold">{childInfo.name}</p>
            </div>
            <div>
              <p className="text-orange-200">Class:</p>
              <p className="font-semibold">{childInfo.class}</p>
            </div>
            <div>
              <p className="text-orange-200">Roll Number:</p>
              <p className="font-semibold">{childInfo.rollNumber}</p>
            </div>
          </div>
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
                  <div className="flex items-center mt-1">
                    {stat.status === 'good' && <CheckCircle className="h-3 w-3 text-green-500 mr-1" />}
                    {stat.status === 'attention' && <AlertTriangle className="h-3 w-3 text-red-500 mr-1" />}
                    <span className={`text-xs ${
                      stat.status === 'good' ? 'text-green-600' :
                      stat.status === 'excellent' ? 'text-blue-600' :
                      stat.status === 'attention' ? 'text-red-600' :
                      'text-purple-600'
                    }`}>
                      {stat.status === 'good' ? 'Good' :
                       stat.status === 'excellent' ? 'Excellent' :
                       stat.status === 'attention' ? 'Needs Attention' :
                       'New'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Grades */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                Recent Grades
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentGrades.map((grade, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">{grade.subject}</h4>
                      <p className="text-sm text-gray-500">{grade.test}</p>
                      <p className="text-xs text-gray-400">{grade.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-blue-600">{grade.grade}</p>
                      <p className="text-xs text-gray-500">{grade.marks}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Attendance Overview */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                Attendance Overview
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {attendanceData.map((attendance, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">{attendance.subject}</span>
                      <span className="text-sm text-gray-500">{attendance.present}/{attendance.total}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          attendance.percentage >= 95 ? 'bg-green-500' :
                          attendance.percentage >= 85 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${attendance.percentage}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={`text-xs ${
                        attendance.percentage >= 95 ? 'text-green-600' :
                        attendance.percentage >= 85 ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {attendance.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="mt-8 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <MessageCircle className="h-5 w-5 mr-2 text-purple-600" />
              Recent Messages
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    message.priority === 'high' ? 'bg-red-500' :
                    message.priority === 'medium' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900">{message.subject}</p>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        message.priority === 'high' ? 'bg-red-100 text-red-800' :
                        message.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {message.priority}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">From: {message.from}</p>
                    <p className="text-xs text-gray-400">{message.date}</p>
                  </div>
                </div>
              ))}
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
                <DollarSign className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Pay Fees</span>
              </button>
              <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">View Schedule</span>
              </button>
              <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <MessageCircle className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Contact Teacher</span>
              </button>
              <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <BarChart3 className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">View Reports</span>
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
            <a href="/faculty-portal/auth/signin" className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
              Faculty Portal
            </a>
            <a href="/student-portal/auth/signin" className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
              Student Portal
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
