'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { Calendar, Clock, CheckCircle, XCircle, AlertTriangle, TrendingDown, BarChart3 } from 'lucide-react'

interface AttendanceRecord {
  id: string
  date: string
  status: string
  subject: {
    name: string
    code: string
  }
  faculty: {
    user: {
      firstName: string
      lastName: string
    }
  }
}

export default function StudentAttendancePage() {
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState('current_month')

  useEffect(() => {
    fetchAttendance()
  }, [selectedPeriod])

  const fetchAttendance = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockData: AttendanceRecord[] = [
        {
          id: '1',
          date: '2024-02-15',
          status: 'PRESENT',
          subject: { name: 'Data Structures', code: 'CS301' },
          faculty: { user: { firstName: 'Dr. Rajesh', lastName: 'Kumar' } }
        },
        {
          id: '2',
          date: '2024-02-15',
          status: 'ABSENT',
          subject: { name: 'Database Systems', code: 'CS302' },
          faculty: { user: { firstName: 'Prof. Priya', lastName: 'Sharma' } }
        },
        {
          id: '3',
          date: '2024-02-14',
          status: 'PRESENT',
          subject: { name: 'Computer Networks', code: 'CS303' },
          faculty: { user: { firstName: 'Dr. Amit', lastName: 'Singh' } }
        }
      ]
      setAttendanceRecords(mockData)
    } catch (error) {
      console.error('Error fetching attendance:', error)
    } finally {
      setLoading(false)
    }
  }

  const attendanceStats = {
    overall: 85.5,
    present: 68,
    absent: 8,
    late: 4,
    excused: 2,
    totalClasses: 82
  }

  const subjectWiseAttendance = [
    { subject: 'Data Structures', code: 'CS301', percentage: 92.3, present: 24, total: 26 },
    { subject: 'Database Systems', code: 'CS302', percentage: 88.0, present: 22, total: 25 },
    { subject: 'Computer Networks', code: 'CS303', percentage: 80.8, present: 21, total: 26 },
    { subject: 'Software Engineering', code: 'CS304', percentage: 84.6, present: 22, total: 26 },
    { subject: 'Operating Systems', code: 'CS305', percentage: 76.9, present: 20, total: 26 }
  ]

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 85) return 'text-green-600'
    if (percentage >= 75) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getAttendanceBgColor = (percentage: number) => {
    if (percentage >= 85) return 'bg-green-50'
    if (percentage >= 75) return 'bg-yellow-50'
    return 'bg-red-50'
  }

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading attendance...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">My Attendance</h1>
          <p className="text-muted-foreground">
            Track your class attendance and maintain minimum requirements
          </p>
        </div>
        <div className="flex space-x-2">
          <select 
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-input rounded-md text-sm"
          >
            <option value="current_month">Current Month</option>
            <option value="current_semester">Current Semester</option>
            <option value="last_month">Last Month</option>
            <option value="custom">Custom Range</option>
          </select>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card className={`${getAttendanceBgColor(attendanceStats.overall)}`}>
          <CardContent className="p-6">
            <div className="flex items-center">
              <BarChart3 className={`h-8 w-8 ${getAttendanceColor(attendanceStats.overall)}`} />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Overall</p>
                <p className="text-2xl font-medium">{attendanceStats.overall}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Present</p>
                <p className="text-2xl font-medium">{attendanceStats.present}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <XCircle className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Absent</p>
                <p className="text-2xl font-medium">{attendanceStats.absent}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Late</p>
                <p className="text-2xl font-medium">{attendanceStats.late}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Total Classes</p>
                <p className="text-2xl font-medium">{attendanceStats.totalClasses}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Alert */}
      {attendanceStats.overall < 75 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-600 mr-3" />
              <div>
                <h3 className="font-normal text-red-800">Attendance Warning</h3>
                <p className="text-sm text-red-700">
                  Your attendance is below the minimum requirement of 75%. Please attend classes regularly to avoid academic penalties.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Subject-wise Attendance */}
        <Card>
          <CardHeader>
            <CardTitle>Subject-wise Attendance</CardTitle>
            <CardDescription>
              Attendance breakdown by individual subjects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjectWiseAttendance.map((subject, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-normal text-sm">{subject.subject}</h4>
                    <p className="text-xs text-gray-500">{subject.code}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            subject.percentage >= 85 ? 'bg-green-500' :
                            subject.percentage >= 75 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${subject.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {subject.present}/{subject.total} classes attended
                    </p>
                  </div>
                  <div className="text-right ml-4">
                    <p className={`text-lg font-medium ${getAttendanceColor(subject.percentage)}`}>
                      {subject.percentage}%
                    </p>
                    {subject.percentage < 75 && (
                      <p className="text-xs text-red-600">Below minimum</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Attendance */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Attendance</CardTitle>
            <CardDescription>
              Your attendance record for the last few classes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {attendanceRecords.map((record, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      record.status === 'PRESENT' ? 'bg-green-500' :
                      record.status === 'ABSENT' ? 'bg-red-500' :
                      record.status === 'LATE' ? 'bg-yellow-500' :
                      'bg-blue-500'
                    }`}></div>
                    <div>
                      <h4 className="font-normal text-sm">{record.subject.name}</h4>
                      <p className="text-xs text-gray-500">
                        {record.subject.code} • {record.faculty.user.firstName} {record.faculty.user.lastName}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-normal">{new Date(record.date).toLocaleDateString()}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      record.status === 'PRESENT' ? 'bg-green-100 text-green-800' :
                      record.status === 'ABSENT' ? 'bg-red-100 text-red-800' :
                      record.status === 'LATE' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {record.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Calendar View */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Calendar View</CardTitle>
          <CardDescription>
            Visual representation of your attendance for the current month
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm font-normal text-gray-500 p-2">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 28 }, (_, i) => {
              const day = i + 1
              const hasClass = Math.random() > 0.3 // Mock data
              const isPresent = Math.random() > 0.2 // Mock data
              
              return (
                <div key={day} className={`
                  aspect-square flex items-center justify-center text-sm border rounded
                  ${!hasClass ? 'bg-gray-50 text-gray-400' :
                    isPresent ? 'bg-green-100 text-green-800 border-green-200' :
                    'bg-red-100 text-red-800 border-red-200'}
                `}>
                  {day}
                </div>
              )
            })}
          </div>
          <div className="flex items-center justify-center space-x-6 mt-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span>Present</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span>Absent</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gray-300 rounded"></div>
              <span>No Class</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
