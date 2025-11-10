'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable } from '@college-erp/ui'
import { Users, CheckCircle, XCircle, Clock, Calendar, Filter, Download, Plus } from 'lucide-react'

interface AttendanceRecord {
  id: string
  date: string
  status: string
  remarks: string
  student: {
    id: string
    studentId: string
    user: {
      firstName: string
      lastName: string
    }
  }
  subject: {
    name: string
    code: string
  }
}

interface ClassSession {
  id: string
  subject: {
    name: string
    code: string
  }
  date: string
  startTime: string
  endTime: string
  semester: number
  section: string
  totalStudents: number
  presentStudents: number
  absentStudents: number
}

export default function FacultyAttendancePage() {
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([])
  const [classSessions, setClassSessions] = useState<ClassSession[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedSubject, setSelectedSubject] = useState('ALL')
  const [markingMode, setMarkingMode] = useState(false)

  useEffect(() => {
    fetchAttendanceData()
  }, [selectedDate, selectedSubject])

  const fetchAttendanceData = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockRecords: AttendanceRecord[] = [
        {
          id: '1',
          date: '2024-02-15',
          status: 'PRESENT',
          remarks: '',
          student: {
            id: '1',
            studentId: 'CSE21001',
            user: { firstName: 'Arjun', lastName: 'Mehta' }
          },
          subject: { name: 'Data Structures', code: 'CS301' }
        },
        {
          id: '2',
          date: '2024-02-15',
          status: 'ABSENT',
          remarks: 'Medical leave',
          student: {
            id: '2',
            studentId: 'CSE21002',
            user: { firstName: 'Priya', lastName: 'Singh' }
          },
          subject: { name: 'Data Structures', code: 'CS301' }
        }
      ]

      const mockSessions: ClassSession[] = [
        {
          id: '1',
          subject: { name: 'Data Structures', code: 'CS301' },
          date: '2024-02-15',
          startTime: '09:00',
          endTime: '10:00',
          semester: 6,
          section: 'A',
          totalStudents: 45,
          presentStudents: 42,
          absentStudents: 3
        },
        {
          id: '2',
          subject: { name: 'Database Systems', code: 'CS302' },
          date: '2024-02-15',
          startTime: '11:00',
          endTime: '12:00',
          semester: 4,
          section: 'B',
          totalStudents: 48,
          presentStudents: 45,
          absentStudents: 3
        }
      ]

      setAttendanceRecords(mockRecords)
      setClassSessions(mockSessions)
    } catch (error) {
      console.error('Error fetching attendance data:', error)
    } finally {
      setLoading(false)
    }
  }

  const attendanceStats = [
    {
      title: 'Total Classes Today',
      value: classSessions.length.toString(),
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Students Present',
      value: classSessions.reduce((sum, session) => sum + session.presentStudents, 0).toString(),
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Students Absent',
      value: classSessions.reduce((sum, session) => sum + session.absentStudents, 0).toString(),
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'Attendance Rate',
      value: classSessions.length > 0 ? 
        `${((classSessions.reduce((sum, session) => sum + session.presentStudents, 0) / 
           classSessions.reduce((sum, session) => sum + session.totalStudents, 0)) * 100).toFixed(1)}%` : '0%',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  const attendanceColumns = [
    {
      key: 'student' as keyof AttendanceRecord,
      title: 'Student ID',
      render: (value: any) => value.studentId,
    },
    {
      key: 'student' as keyof AttendanceRecord,
      title: 'Student Name',
      render: (value: any) => `${value.user.firstName} ${value.user.lastName}`,
    },
    {
      key: 'subject' as keyof AttendanceRecord,
      title: 'Subject',
      render: (value: any) => `${value.name} (${value.code})`,
    },
    {
      key: 'date' as keyof AttendanceRecord,
      title: 'Date',
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
    {
      key: 'status' as keyof AttendanceRecord,
      title: 'Status',
      render: (value: string) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value === 'PRESENT' ? 'bg-green-100 text-green-800' :
          value === 'ABSENT' ? 'bg-red-100 text-red-800' :
          value === 'LATE' ? 'bg-yellow-100 text-yellow-800' :
          'bg-blue-100 text-blue-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'remarks' as keyof AttendanceRecord,
      title: 'Remarks',
    },
  ]

  const mockStudents = [
    { id: '1', studentId: 'CSE21001', name: 'Arjun Mehta', status: 'PRESENT' },
    { id: '2', studentId: 'CSE21002', name: 'Priya Singh', status: 'ABSENT' },
    { id: '3', studentId: 'CSE21003', name: 'Rohit Kumar', status: 'PRESENT' },
    { id: '4', studentId: 'CSE21004', name: 'Kavya Reddy', status: 'LATE' },
    { id: '5', studentId: 'CSE21005', name: 'Amit Sharma', status: 'PRESENT' },
  ]

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading attendance data...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">Attendance Management</h1>
          <p className="text-muted-foreground">
            Mark attendance, view reports, and track student participation
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button onClick={() => setMarkingMode(!markingMode)}>
            <Plus className="w-4 h-4 mr-2" />
            {markingMode ? 'Cancel Marking' : 'Mark Attendance'}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {attendanceStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-normal text-gray-500">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-medium">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Attendance Marking Mode */}
      {markingMode && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Mark Attendance - Data Structures (CS301)
            </CardTitle>
            <CardDescription>
              Semester 6 Section A • {new Date().toLocaleDateString()} • 09:00 - 10:00
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockStudents.map((student, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-normal">{student.name}</h4>
                      <p className="text-sm text-gray-500">{student.studentId}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      variant={student.status === 'PRESENT' ? 'default' : 'outline'}
                      className="text-green-600"
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Present
                    </Button>
                    <Button 
                      size="sm" 
                      variant={student.status === 'ABSENT' ? 'default' : 'outline'}
                      className="text-red-600"
                    >
                      <XCircle className="w-4 h-4 mr-1" />
                      Absent
                    </Button>
                    <Button 
                      size="sm" 
                      variant={student.status === 'LATE' ? 'default' : 'outline'}
                      className="text-yellow-600"
                    >
                      <Clock className="w-4 h-4 mr-1" />
                      Late
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-end space-x-2 mt-4">
              <Button variant="outline" onClick={() => setMarkingMode(false)}>
                Cancel
              </Button>
              <Button>
                Save Attendance
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's Classes */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Today's Classes</CardTitle>
            <CardDescription>
              Your scheduled classes and attendance status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {classSessions.map((session, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-normal">{session.subject.name}</h4>
                      <p className="text-sm text-gray-500">
                        {session.subject.code} • Semester {session.semester} Section {session.section}
                      </p>
                      <p className="text-xs text-gray-400">
                        {session.startTime} - {session.endTime}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-4 mb-2">
                      <div className="text-center">
                        <p className="text-lg font-medium text-green-600">{session.presentStudents}</p>
                        <p className="text-xs text-gray-500">Present</p>
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-medium text-red-600">{session.absentStudents}</p>
                        <p className="text-xs text-gray-500">Absent</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">
                      {((session.presentStudents / session.totalStudents) * 100).toFixed(1)}% attendance
                    </p>
                    <Button size="sm" className="mt-2">
                      View Details
                    </Button>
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
            <CardDescription>
              Common attendance management tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                Mark New Attendance
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="w-4 h-4 mr-2" />
                View Attendance Calendar
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Student Attendance Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                Export Monthly Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Filter className="w-4 h-4 mr-2" />
                Defaulters List
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Attendance Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 border border-input rounded-md text-sm"
            />
            <select 
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-3 py-2 border border-input rounded-md text-sm"
            >
              <option value="ALL">All Subjects</option>
              <option value="CS301">Data Structures</option>
              <option value="CS302">Database Systems</option>
              <option value="CS303">Computer Networks</option>
            </select>
            <select className="px-3 py-2 border border-input rounded-md text-sm">
              <option>All Status</option>
              <option>Present</option>
              <option>Absent</option>
              <option>Late</option>
              <option>Excused</option>
            </select>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Records Table */}
      <Card>
        <CardHeader>
          <CardTitle>Attendance Records</CardTitle>
          <CardDescription>
            Complete attendance history for your classes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            data={attendanceRecords}
            columns={attendanceColumns}
            searchable={true}
            pagination={true}
            onRowClick={(record) => {
              console.log('Selected record:', record)
            }}
          />
        </CardContent>
      </Card>

      {/* Attendance Analytics */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Subject-wise Attendance</CardTitle>
            <CardDescription>
              Attendance rates across your subjects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { subject: 'Data Structures', code: 'CS301', rate: 92.5 },
                { subject: 'Database Systems', code: 'CS302', rate: 88.3 },
                { subject: 'Computer Networks', code: 'CS303', rate: 85.7 },
              ].map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-normal">{item.subject} ({item.code})</span>
                    <span>{item.rate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        item.rate >= 90 ? 'bg-green-500' :
                        item.rate >= 80 ? 'bg-blue-500' :
                        item.rate >= 70 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${item.rate}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Attendance Trend</CardTitle>
            <CardDescription>
              Attendance patterns over the week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day, index) => {
                const rate = 85 + Math.random() * 10 // Mock data
                return (
                  <div key={index} className="flex justify-between items-center p-2">
                    <span className="text-sm font-normal">{day}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${rate}%` }}
                        ></div>
                      </div>
                      <span className="text-sm">{rate.toFixed(1)}%</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
