'use client'

import { useState, useEffect } from 'react'
import { Users, Calendar, Clock, MapPin, BookOpen, FileText, BarChart3, Plus } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import Link from 'next/link'

export default function FacultyClassesPage() {
  const [user, setUser] = useState<any>(null)
  const [selectedSemester, setSelectedSemester] = useState('current')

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

  const classes = [
    {
      id: 'CS601',
      name: 'Data Structures & Algorithms',
      semester: '6th',
      students: 45,
      schedule: [
        { day: 'Monday', time: '09:00 AM - 10:00 AM', room: 'CS-101', type: 'Lecture' },
        { day: 'Tuesday', time: '10:00 AM - 12:00 PM', room: 'CS-101', type: 'Lab' },
        { day: 'Friday', time: '09:00 AM - 10:00 AM', room: 'CS-101', type: 'Tutorial' }
      ],
      attendance: 92,
      assignments: 3,
      nextClass: 'Today, 09:00 AM'
    },
    {
      id: 'CS602',
      name: 'Database Management Systems',
      semester: '6th',
      students: 38,
      schedule: [
        { day: 'Monday', time: '11:00 AM - 12:00 PM', room: 'CS-102', type: 'Lecture' },
        { day: 'Thursday', time: '09:00 AM - 11:00 AM', room: 'CS-102', type: 'Lab' },
        { day: 'Tuesday', time: '03:00 PM - 04:00 PM', room: 'CS-102', type: 'Tutorial' }
      ],
      attendance: 88,
      assignments: 2,
      nextClass: 'Today, 11:00 AM'
    },
    {
      id: 'CS603',
      name: 'Computer Networks',
      semester: '6th',
      students: 42,
      schedule: [
        { day: 'Wednesday', time: '09:00 AM - 10:00 AM', room: 'CS-103', type: 'Lecture' },
        { day: 'Thursday', time: '02:00 PM - 04:00 PM', room: 'CS-103', type: 'Lab' },
        { day: 'Friday', time: '11:00 AM - 12:00 PM', room: 'CS-103', type: 'Tutorial' }
      ],
      attendance: 95,
      assignments: 4,
      nextClass: 'Tomorrow, 09:00 AM'
    }
  ]

  const recentActivities = [
    { action: 'Assignment graded', class: 'Data Structures', time: '2 hours ago' },
    { action: 'Attendance marked', class: 'Database Systems', time: '4 hours ago' },
    { action: 'New assignment posted', class: 'Computer Networks', time: '1 day ago' },
    { action: 'Class notes uploaded', class: 'Data Structures', time: '2 days ago' }
  ]

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/faculty-portal/dashboard" className="flex items-center">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-medium text-gray-900">My Classes</h1>
                  <p className="text-sm text-gray-600">Manage courses and students</p>
                </div>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <select 
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="current">Current Semester</option>
                <option value="previous">Previous Semester</option>
              </select>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Class
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Class Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Classes</p>
                  <p className="text-2xl font-medium text-gray-900">{classes.length}</p>
                </div>
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Students</p>
                  <p className="text-2xl font-medium text-gray-900">{classes.reduce((sum, cls) => sum + cls.students, 0)}</p>
                </div>
                <Users className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Avg Attendance</p>
                  <p className="text-2xl font-medium text-gray-900">{Math.round(classes.reduce((sum, cls) => sum + cls.attendance, 0) / classes.length)}%</p>
                </div>
                <BarChart3 className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Assignments</p>
                  <p className="text-2xl font-medium text-gray-900">{classes.reduce((sum, cls) => sum + cls.assignments, 0)}</p>
                </div>
                <FileText className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Classes List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Current Classes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {classes.map((cls, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-sm transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-medium text-gray-900">{cls.name}</h3>
                          <p className="text-sm text-gray-600">{cls.id} • {cls.semester} Semester</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                          <Button size="sm">
                            Manage
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center">
                          <Users className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-600">{cls.students} Students</span>
                        </div>
                        <div className="flex items-center">
                          <BarChart3 className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-600">{cls.attendance}% Attendance</span>
                        </div>
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-600">{cls.assignments} Assignments</span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Schedule</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                          {cls.schedule.map((schedule, schedIndex) => (
                            <div key={schedIndex} className="bg-gray-50 rounded p-2">
                              <div className="text-xs font-medium text-gray-900">{schedule.day}</div>
                              <div className="text-xs text-gray-600">{schedule.time}</div>
                              <div className="text-xs text-gray-500">{schedule.room} • {schedule.type}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="h-4 w-4 mr-1" />
                          Next class: {cls.nextClass}
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="ghost">
                            <Calendar className="h-4 w-4 mr-1" />
                            Attendance
                          </Button>
                          <Button size="sm" variant="ghost">
                            <FileText className="h-4 w-4 mr-1" />
                            Assignments
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Today's Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                  Today's Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-blue-900">Data Structures</p>
                      <p className="text-xs text-blue-700">CS-101 • Lecture</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-blue-900">09:00 AM</p>
                      <p className="text-xs text-blue-700">45 students</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-green-900">Database Systems</p>
                      <p className="text-xs text-green-700">CS-102 • Lecture</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-green-900">11:00 AM</p>
                      <p className="text-xs text-green-700">38 students</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-normal text-gray-900">{activity.action}</p>
                        <p className="text-xs text-gray-600">{activity.class}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    Mark Attendance
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Create Assignment
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Reports
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    Student List
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
