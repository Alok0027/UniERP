'use client'

import { useState, useEffect } from 'react'
import { Calendar, Clock, MapPin, User, ChevronLeft, ChevronRight, Download, Filter } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import Link from 'next/link'

export default function StudentTimetablePage() {
  const [user, setUser] = useState<any>(null)
  const [selectedWeek, setSelectedWeek] = useState(0)
  const [viewMode, setViewMode] = useState<'week' | 'day'>('week')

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

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ]

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

  const timetableData = {
    'Monday': {
      '09:00 AM': { subject: 'Data Structures', faculty: 'Dr. Sharma', room: 'CS-101', type: 'Lecture' },
      '10:00 AM': { subject: 'Database Systems', faculty: 'Prof. Kumar', room: 'CS-102', type: 'Lecture' },
      '11:00 AM': { subject: 'Computer Networks', faculty: 'Dr. Patel', room: 'CS-103', type: 'Tutorial' },
      '02:00 PM': { subject: 'Software Engineering', faculty: 'Prof. Singh', room: 'CS-104', type: 'Lab' },
      '03:00 PM': { subject: 'Software Engineering', faculty: 'Prof. Singh', room: 'CS-104', type: 'Lab' },
    },
    'Tuesday': {
      '09:00 AM': { subject: 'Operating Systems', faculty: 'Dr. Verma', room: 'CS-105', type: 'Lecture' },
      '10:00 AM': { subject: 'Data Structures', faculty: 'Dr. Sharma', room: 'CS-101', type: 'Lab' },
      '11:00 AM': { subject: 'Data Structures', faculty: 'Dr. Sharma', room: 'CS-101', type: 'Lab' },
      '02:00 PM': { subject: 'Computer Networks', faculty: 'Dr. Patel', room: 'CS-103', type: 'Lecture' },
      '03:00 PM': { subject: 'Database Systems', faculty: 'Prof. Kumar', room: 'CS-102', type: 'Tutorial' },
    },
    'Wednesday': {
      '09:00 AM': { subject: 'Machine Learning', faculty: 'Dr. Gupta', room: 'CS-106', type: 'Lecture' },
      '10:00 AM': { subject: 'Operating Systems', faculty: 'Dr. Verma', room: 'CS-105', type: 'Tutorial' },
      '11:00 AM': { subject: 'Software Engineering', faculty: 'Prof. Singh', room: 'CS-104', type: 'Lecture' },
      '02:00 PM': { subject: 'Machine Learning', faculty: 'Dr. Gupta', room: 'CS-106', type: 'Lab' },
      '03:00 PM': { subject: 'Machine Learning', faculty: 'Dr. Gupta', room: 'CS-106', type: 'Lab' },
    },
    'Thursday': {
      '09:00 AM': { subject: 'Database Systems', faculty: 'Prof. Kumar', room: 'CS-102', type: 'Lab' },
      '10:00 AM': { subject: 'Database Systems', faculty: 'Prof. Kumar', room: 'CS-102', type: 'Lab' },
      '11:00 AM': { subject: 'Operating Systems', faculty: 'Dr. Verma', room: 'CS-105', type: 'Lecture' },
      '02:00 PM': { subject: 'Computer Networks', faculty: 'Dr. Patel', room: 'CS-103', type: 'Lab' },
      '03:00 PM': { subject: 'Computer Networks', faculty: 'Dr. Patel', room: 'CS-103', type: 'Lab' },
    },
    'Friday': {
      '09:00 AM': { subject: 'Data Structures', faculty: 'Dr. Sharma', room: 'CS-101', type: 'Tutorial' },
      '10:00 AM': { subject: 'Machine Learning', faculty: 'Dr. Gupta', room: 'CS-106', type: 'Lecture' },
      '11:00 AM': { subject: 'Software Engineering', faculty: 'Prof. Singh', room: 'CS-104', type: 'Tutorial' },
      '02:00 PM': { subject: 'Seminar', faculty: 'Various', room: 'Auditorium', type: 'Seminar' },
    },
    'Saturday': {
      '09:00 AM': { subject: 'Project Work', faculty: 'Dr. Sharma', room: 'CS-101', type: 'Project' },
      '10:00 AM': { subject: 'Project Work', faculty: 'Dr. Sharma', room: 'CS-101', type: 'Project' },
      '11:00 AM': { subject: 'Extra Curricular', faculty: 'Various', room: 'Various', type: 'Activity' },
    }
  }

  const getSubjectColor = (subject: string) => {
    const colors = {
      'Data Structures': 'bg-blue-100 text-blue-800 border-blue-200',
      'Database Systems': 'bg-green-100 text-green-800 border-green-200',
      'Computer Networks': 'bg-purple-100 text-purple-800 border-purple-200',
      'Software Engineering': 'bg-orange-100 text-orange-800 border-orange-200',
      'Operating Systems': 'bg-red-100 text-red-800 border-red-200',
      'Machine Learning': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'Project Work': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Seminar': 'bg-pink-100 text-pink-800 border-pink-200',
      'Extra Curricular': 'bg-gray-100 text-gray-800 border-gray-200'
    }
    return colors[subject as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200'
  }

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
              <Link href="/student-portal/dashboard" className="flex items-center">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-medium text-gray-900">Class Timetable</h1>
                  <p className="text-sm text-gray-600">Computer Science • 6th Semester</p>
                </div>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'week' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('week')}
              >
                Week View
              </Button>
              <Button
                variant={viewMode === 'day' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('day')}
              >
                Day View
              </Button>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-normal text-gray-700">
              Week {selectedWeek + 1} • Nov 10-16, 2025
            </span>
            <Button variant="outline" size="sm">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Timetable Grid */}
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-normal text-gray-700 border-r border-gray-200">
                      Time
                    </th>
                    {weekDays.map((day) => (
                      <th key={day} className="px-4 py-3 text-center text-sm font-normal text-gray-700 border-r border-gray-200 min-w-[150px]">
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {timeSlots.map((time) => (
                    <tr key={time} className="hover:bg-gray-50">
                      <td className="px-4 py-4 text-sm font-normal text-gray-600 border-r border-gray-200 bg-gray-50">
                        {time}
                      </td>
                      {weekDays.map((day) => {
                        const classData = timetableData[day as keyof typeof timetableData]?.[time]
                        return (
                          <td key={`${day}-${time}`} className="px-2 py-2 border-r border-gray-200">
                            {classData ? (
                              <div className={`p-3 rounded-lg border ${getSubjectColor(classData.subject)} cursor-pointer hover:shadow-sm transition-shadow`}>
                                <div className="font-normal text-sm mb-1">{classData.subject}</div>
                                <div className="text-xs opacity-80 mb-1">
                                  <User className="h-3 w-3 inline mr-1" />
                                  {classData.faculty}
                                </div>
                                <div className="text-xs opacity-80 flex items-center">
                                  <MapPin className="h-3 w-3 mr-1" />
                                  {classData.room}
                                  <span className="ml-2 px-1 py-0.5 bg-white bg-opacity-50 rounded text-xs">
                                    {classData.type}
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <div className="h-20"></div>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Legend */}
        <div className="mt-6 bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-normal text-gray-900 mb-4">Class Types</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
              <span className="text-sm text-gray-700">Lecture</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
              <span className="text-sm text-gray-700">Lab</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-purple-500 rounded mr-2"></div>
              <span className="text-sm text-gray-700">Tutorial</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-orange-500 rounded mr-2"></div>
              <span className="text-sm text-gray-700">Project</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Classes This Week</p>
                  <p className="text-2xl font-medium text-gray-900">24</p>
                </div>
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Lab Sessions</p>
                  <p className="text-2xl font-medium text-gray-900">8</p>
                </div>
                <User className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Free Periods</p>
                  <p className="text-2xl font-medium text-gray-900">6</p>
                </div>
                <Calendar className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
