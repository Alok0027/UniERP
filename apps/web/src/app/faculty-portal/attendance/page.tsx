'use client'

import { useState, useEffect } from 'react'
import { UserCheck, Calendar, Users, Search, Filter, Save, Download } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import Link from 'next/link'

export default function FacultyAttendancePage() {
  const [user, setUser] = useState<any>(null)
  const [selectedClass, setSelectedClass] = useState('CS601')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [attendance, setAttendance] = useState<{[key: string]: 'present' | 'absent' | 'late'}>({})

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
    { id: 'CS601', name: 'Data Structures & Algorithms', students: 45, time: '09:00 AM' },
    { id: 'CS602', name: 'Database Management Systems', students: 38, time: '11:00 AM' },
    { id: 'CS603', name: 'Computer Networks', students: 42, time: '02:00 PM' }
  ]

  const students = [
    { rollNo: 'CS2021001', name: 'Aarav Sharma', email: 'aarav.sharma@college.edu' },
    { rollNo: 'CS2021002', name: 'Diya Patel', email: 'diya.patel@college.edu' },
    { rollNo: 'CS2021003', name: 'Arjun Kumar', email: 'arjun.kumar@college.edu' },
    { rollNo: 'CS2021004', name: 'Ananya Singh', email: 'ananya.singh@college.edu' },
    { rollNo: 'CS2021005', name: 'Vihaan Gupta', email: 'vihaan.gupta@college.edu' },
    { rollNo: 'CS2021006', name: 'Ishita Verma', email: 'ishita.verma@college.edu' },
    { rollNo: 'CS2021007', name: 'Reyansh Jain', email: 'reyansh.jain@college.edu' },
    { rollNo: 'CS2021008', name: 'Aadya Reddy', email: 'aadya.reddy@college.edu' },
    { rollNo: 'CS2021009', name: 'Kabir Mehta', email: 'kabir.mehta@college.edu' },
    { rollNo: 'CS2021010', name: 'Myra Agarwal', email: 'myra.agarwal@college.edu' }
  ]

  const attendanceStats = {
    totalStudents: students.length,
    present: Object.values(attendance).filter(status => status === 'present').length,
    absent: Object.values(attendance).filter(status => status === 'absent').length,
    late: Object.values(attendance).filter(status => status === 'late').length
  }

  const handleAttendanceChange = (rollNo: string, status: 'present' | 'absent' | 'late') => {
    setAttendance(prev => ({
      ...prev,
      [rollNo]: status
    }))
  }

  const markAllPresent = () => {
    const newAttendance: {[key: string]: 'present' | 'absent' | 'late'} = {}
    students.forEach(student => {
      newAttendance[student.rollNo] = 'present'
    })
    setAttendance(newAttendance)
  }

  const saveAttendance = () => {
    // Save attendance logic here
    alert('Attendance saved successfully!')
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const selectedClassData = classes.find(c => c.id === selectedClass)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/faculty-portal/dashboard" className="flex items-center">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center mr-3">
                  <UserCheck className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-medium text-gray-900">Attendance Management</h1>
                  <p className="text-sm text-gray-600">Mark and track student attendance</p>
                </div>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                {classes.map(cls => (
                  <option key={cls.id} value={cls.id}>{cls.name}</option>
                ))}
              </select>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
              <Button onClick={saveAttendance} size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save Attendance
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Attendance Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Students</p>
                  <p className="text-2xl font-medium text-gray-900">{attendanceStats.totalStudents}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Present</p>
                  <p className="text-2xl font-medium text-green-600">{attendanceStats.present}</p>
                </div>
                <UserCheck className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Absent</p>
                  <p className="text-2xl font-medium text-red-600">{attendanceStats.absent}</p>
                </div>
                <Users className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Late</p>
                  <p className="text-2xl font-medium text-yellow-600">{attendanceStats.late}</p>
                </div>
                <Calendar className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Student List */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{selectedClassData?.name} - {selectedDate}</span>
                  <div className="flex items-center space-x-2">
                    <Button onClick={markAllPresent} size="sm" variant="outline">
                      Mark All Present
                    </Button>
                    <Button size="sm" variant="outline">
                      <Filter className="h-4 w-4 mr-1" />
                      Filter
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {students.map((student, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{student.name}</p>
                          <p className="text-sm text-gray-600">{student.rollNo}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleAttendanceChange(student.rollNo, 'present')}
                          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                            attendance[student.rollNo] === 'present'
                              ? 'bg-green-100 text-green-800 border-2 border-green-300'
                              : 'bg-gray-100 text-gray-600 hover:bg-green-50'
                          }`}
                        >
                          Present
                        </button>
                        <button
                          onClick={() => handleAttendanceChange(student.rollNo, 'late')}
                          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                            attendance[student.rollNo] === 'late'
                              ? 'bg-yellow-100 text-yellow-800 border-2 border-yellow-300'
                              : 'bg-gray-100 text-gray-600 hover:bg-yellow-50'
                          }`}
                        >
                          Late
                        </button>
                        <button
                          onClick={() => handleAttendanceChange(student.rollNo, 'absent')}
                          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                            attendance[student.rollNo] === 'absent'
                              ? 'bg-red-100 text-red-800 border-2 border-red-300'
                              : 'bg-gray-100 text-gray-600 hover:bg-red-50'
                          }`}
                        >
                          Absent
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Class Info */}
            <Card>
              <CardHeader>
                <CardTitle>Class Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Course</p>
                    <p className="font-medium text-gray-900">{selectedClassData?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Time</p>
                    <p className="font-medium text-gray-900">{selectedClassData?.time}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Students</p>
                    <p className="font-medium text-gray-900">{selectedClassData?.students}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date</p>
                    <p className="font-medium text-gray-900">{selectedDate}</p>
                  </div>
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
                    <Download className="h-4 w-4 mr-2" />
                    Export Attendance
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    View History
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Search className="h-4 w-4 mr-2" />
                    Search Student
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <UserCheck className="h-4 w-4 mr-2" />
                    Attendance Report
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Attendance Percentage */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Attendance Rate</span>
                      <span className="font-medium">
                        {attendanceStats.totalStudents > 0 
                          ? Math.round(((attendanceStats.present + attendanceStats.late) / attendanceStats.totalStudents) * 100)
                          : 0}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                        style={{ 
                          width: `${attendanceStats.totalStudents > 0 
                            ? ((attendanceStats.present + attendanceStats.late) / attendanceStats.totalStudents) * 100 
                            : 0}%` 
                        }}
                      ></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 bg-green-50 rounded">
                      <div className="text-lg font-medium text-green-600">{attendanceStats.present}</div>
                      <div className="text-xs text-green-600">Present</div>
                    </div>
                    <div className="p-2 bg-yellow-50 rounded">
                      <div className="text-lg font-medium text-yellow-600">{attendanceStats.late}</div>
                      <div className="text-xs text-yellow-600">Late</div>
                    </div>
                    <div className="p-2 bg-red-50 rounded">
                      <div className="text-lg font-medium text-red-600">{attendanceStats.absent}</div>
                      <div className="text-xs text-red-600">Absent</div>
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
