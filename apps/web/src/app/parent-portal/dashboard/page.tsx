'use client'

import { useState, useEffect } from 'react'
import { Heart, Calendar, BarChart3, DollarSign, MessageCircle, CheckCircle, AlertTriangle, LogOut, TrendingUp, Users, BookOpen } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import Link from 'next/link'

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
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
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
    { title: 'Attendance', value: '92%', icon: CheckCircle, change: 'Excellent record' },
    { title: 'CGPA', value: '8.4', icon: BarChart3, change: 'Top performer' },
    { title: 'Pending Fees', value: '₹15,000', icon: DollarSign, change: 'Due in 10 days' },
    { title: 'Messages', value: '3', icon: MessageCircle, change: 'Unread messages' },
  ]

  const recentGrades = [
    { subject: 'Data Structures', test: 'Mid-term Exam', grade: 'A', marks: '85/100', date: '2024-02-15' },
    { subject: 'Database Systems', test: 'Assignment 3', grade: 'A-', marks: '78/100', date: '2024-02-12' },
    { subject: 'Computer Networks', test: 'Quiz 2', grade: 'B+', marks: '82/100', date: '2024-02-10' },
  ]

  const attendanceData = [
    { subject: 'Data Structures', present: 28, total: 30, percentage: 93 },
    { subject: 'Database Systems', present: 26, total: 30, percentage: 87 },
    { subject: 'Computer Networks', present: 29, total: 30, percentage: 97 },
    { subject: 'Software Engineering', present: 27, total: 30, percentage: 90 },
  ]

  const messages = [
    { from: 'Class Teacher', subject: 'Parent-Teacher Meeting', date: '2 hours ago', priority: 'high' },
    { from: 'Finance Office', subject: 'Fee Payment Reminder', date: '1 day ago', priority: 'medium' },
    { from: 'Library', subject: 'Book Return Reminder', date: '2 days ago', priority: 'low' },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header - PayPal/Razorpay Style */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-medium text-gray-900">UniERP Parent</h1>
                <p className="text-sm text-gray-600">Child Progress Monitoring</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-normal text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-600">Parent of {childInfo.name}</p>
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
              <p className="text-blue-100 text-lg">Monitor {childInfo.name}'s academic progress and stay connected with the school</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-medium">92%</div>
              <div className="text-sm text-blue-100">Attendance Rate</div>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-blue-500 bg-opacity-30 rounded-lg p-3">
              <p className="text-blue-200">Student:</p>
              <p className="font-semibold">{childInfo.name}</p>
            </div>
            <div className="bg-blue-500 bg-opacity-30 rounded-lg p-3">
              <p className="text-blue-200">Class:</p>
              <p className="font-semibold">{childInfo.class}</p>
            </div>
            <div className="bg-blue-500 bg-opacity-30 rounded-lg p-3">
              <p className="text-blue-200">Roll Number:</p>
              <p className="font-semibold">{childInfo.rollNumber}</p>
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

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Recent Grades */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                Recent Grades
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentGrades.map((grade, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div>
                      <h4 className="font-normal text-gray-900">{grade.subject}</h4>
                      <p className="text-sm text-gray-600">{grade.test}</p>
                      <p className="text-xs text-gray-500">{grade.date}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-medium text-blue-600">{grade.grade}</div>
                      <div className="text-sm text-gray-600">{grade.marks}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Subject-wise Attendance */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <CheckCircle className="h-5 w-5 mr-2 text-blue-600" />
                Subject-wise Attendance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {attendanceData.map((attendance, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-normal text-gray-900">{attendance.subject}</h4>
                      <span className={`text-sm font-normal ${
                        attendance.percentage >= 95 ? 'text-green-600' :
                        attendance.percentage >= 85 ? 'text-blue-600' :
                        attendance.percentage >= 75 ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {attendance.percentage}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>Present: {attendance.present}/{attendance.total}</span>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            attendance.percentage >= 95 ? 'bg-green-500' :
                            attendance.percentage >= 85 ? 'bg-blue-500' :
                            attendance.percentage >= 75 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${attendance.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Messages Section */}
        <Card className="border-gray-200 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center text-gray-900">
              <MessageCircle className="h-5 w-5 mr-2 text-blue-600" />
              Recent Messages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    message.priority === 'high' ? 'bg-red-500' :
                    message.priority === 'medium' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-normal text-gray-900">{message.subject}</h4>
                      <span className="text-xs text-gray-500">{message.date}</span>
                    </div>
                    <p className="text-sm text-gray-600">From: {message.from}</p>
                  </div>
                  <Button size="sm" variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    View
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-normal text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Link href="/parent-portal/fees" className="h-16 bg-blue-600 hover:bg-blue-700 text-white justify-start px-6 rounded-lg flex items-center transition-colors">
              <DollarSign className="h-5 w-5 mr-3" />
              <div className="text-left">
                <div className="font-normal">Pay Fees</div>
                <div className="text-sm opacity-90">₹15,000 due</div>
              </div>
            </Link>
            <Link href="/parent-portal/communication" className="h-16 border border-gray-300 justify-start px-6 hover:bg-gray-50 rounded-lg flex items-center transition-colors">
              <Calendar className="h-5 w-5 mr-3 text-gray-600" />
              <div className="text-left">
                <div className="font-normal text-gray-900">Schedule Meeting</div>
                <div className="text-sm text-gray-600">With teacher</div>
              </div>
            </Link>
            <Link href="/parent-portal/progress" className="h-16 border border-gray-300 justify-start px-6 hover:bg-gray-50 rounded-lg flex items-center transition-colors">
              <BookOpen className="h-5 w-5 mr-3 text-gray-600" />
              <div className="text-left">
                <div className="font-normal text-gray-900">View Reports</div>
                <div className="text-sm text-gray-600">Academic progress</div>
              </div>
            </Link>
            <Link href="/parent-portal/communication" className="h-16 border border-gray-300 justify-start px-6 hover:bg-gray-50 rounded-lg flex items-center transition-colors">
              <MessageCircle className="h-5 w-5 mr-3 text-gray-600" />
              <div className="text-left">
                <div className="font-normal text-gray-900">Contact School</div>
                <div className="text-sm text-gray-600">Send message</div>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
