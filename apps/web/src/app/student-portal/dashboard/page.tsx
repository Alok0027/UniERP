'use client'

import { useState, useEffect } from 'react'
import { GraduationCap, Calendar, BookOpen, DollarSign, BarChart3, Clock, LogOut, CheckCircle, Building, TrendingUp, User } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import Link from 'next/link'

export default function StudentDashboardPage() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const auth = localStorage.getItem('auth')
    if (auth) {
      const authData = JSON.parse(auth)
      if (authData.isAuthenticated && authData.user.portalType === 'student') {
        setUser(authData.user)
      } else {
        window.location.href = '/student-portal/auth/signin'
      }
    } else {
      window.location.href = '/student-portal/auth/signin'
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

  const stats = [
    { title: 'Current Semester', value: '6th', icon: Calendar, change: 'Final year' },
    { title: 'Attendance', value: '92%', icon: CheckCircle, change: '+2% this month' },
    { title: 'CGPA', value: '8.4', icon: BarChart3, change: 'Excellent' },
    { title: 'Pending Fees', value: '₹15,000', icon: DollarSign, change: 'Due in 10 days' },
  ]

  const todaySchedule = [
    { time: '09:00 AM', subject: 'Data Structures', room: 'CS-101', type: 'Lecture' },
    { time: '11:00 AM', subject: 'Database Systems', room: 'CS-102', type: 'Lab' },
    { time: '02:00 PM', subject: 'Computer Networks', room: 'CS-103', type: 'Tutorial' },
  ]

  const recentGrades = [
    { subject: 'Data Structures', assignment: 'Assignment 3', grade: 'A', marks: '85/100' },
    { subject: 'Database Systems', assignment: 'Mid-term Exam', grade: 'A-', marks: '78/100' },
    { subject: 'Computer Networks', assignment: 'Lab Report', grade: 'B+', marks: '82/100' },
  ]

  const announcements = [
    { title: 'Mid-term Results Published', date: '2 hours ago', type: 'Academic' },
    { title: 'Library Extended Hours', date: '1 day ago', type: 'General' },
    { title: 'Fee Payment Deadline', date: '2 days ago', type: 'Finance' },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header - PayPal/Razorpay Style */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-medium text-gray-900">UniERP Student</h1>
                <p className="text-sm text-gray-600">Academic Progress Portal</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-normal text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-600">Computer Science • 6th Semester</p>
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
              <p className="text-blue-100 text-lg">Track your academic progress, view schedules, and access student services</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-medium">8.4</div>
              <div className="text-sm text-blue-100">Current CGPA</div>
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Today's Schedule */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-normal text-gray-900 flex items-center">
                <Clock className="h-5 w-5 mr-2 text-green-600" />
                Today's Schedule
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {todaySchedule.map((cls, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <h4 className="font-normal text-gray-900">{cls.subject}</h4>
                      <p className="text-sm text-gray-500">{cls.room} • {cls.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-normal text-green-600">{cls.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Grades */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-normal text-gray-900 flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-purple-600" />
                Recent Grades
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentGrades.map((grade, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <h4 className="font-normal text-gray-900">{grade.subject}</h4>
                      <p className="text-sm text-gray-500">{grade.assignment}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-medium text-purple-600">{grade.grade}</p>
                      <p className="text-xs text-gray-500">{grade.marks}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Announcements */}
        <div className="mt-8 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-normal text-gray-900">Recent Announcements</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {announcements.map((announcement, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-normal text-gray-900">{announcement.title}</p>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        announcement.type === 'Academic' ? 'bg-blue-100 text-blue-800' :
                        announcement.type === 'Finance' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {announcement.type}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">{announcement.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Student Services */}
        <div className="mt-8 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-normal text-gray-900">Student Services & Resources</h3>
            <p className="text-sm text-gray-500">Access academic resources and campus services</p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer hover:border-purple-300">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <BookOpen className="h-5 w-5 text-purple-600" />
                  </div>
                  <h4 className="ml-3 font-normal text-gray-900">Digital Library</h4>
                </div>
                <p className="text-sm text-gray-500 mb-3">Access books, e-books, and research materials</p>
                <div className="space-y-1 text-xs text-gray-600">
                  <div>• Book Search & Reserve</div>
                  <div>• E-book Access</div>
                  <div>• Research Databases</div>
                  <div>• Study Materials</div>
                </div>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer hover:border-orange-300">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Building className="h-5 w-5 text-orange-600" />
                  </div>
                  <h4 className="ml-3 font-normal text-gray-900">Hostel Services</h4>
                </div>
                <p className="text-sm text-gray-500 mb-3">Hostel booking, mess billing, and facilities</p>
                <div className="space-y-1 text-xs text-gray-600">
                  <div>• Room Booking</div>
                  <div>• Mess Bill Status</div>
                  <div>• Visitor Registration</div>
                  <div>• Maintenance Requests</div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer hover:border-red-300">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <DollarSign className="h-5 w-5 text-red-600" />
                  </div>
                  <h4 className="ml-3 font-normal text-gray-900">Transport Services</h4>
                </div>
                <p className="text-sm text-gray-500 mb-3">Bus routes, tracking, and transportation</p>
                <div className="space-y-1 text-xs text-gray-600">
                  <div>• Bus Route Info</div>
                  <div>• Live Bus Tracking</div>
                  <div>• Transport Pass</div>
                  <div>• Route Schedules</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-normal text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Link href="/student-portal/timetable" className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-normal text-gray-700">View Timetable</span>
              </Link>
              <Link href="/student-portal/results" className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <BarChart3 className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-normal text-gray-700">Check Results</span>
              </Link>
              <Link href="/student-portal/fees" className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <DollarSign className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-normal text-gray-700">Pay Fees</span>
              </Link>
              <Link href="/student-portal/library" className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <BookOpen className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-normal text-gray-700">Library</span>
              </Link>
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
            <a href="/parent-portal/auth/signin" className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors">
              Parent Portal
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
