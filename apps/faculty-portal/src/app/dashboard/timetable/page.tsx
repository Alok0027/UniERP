'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { Calendar, Clock, Users, MapPin, Plus, Edit, Filter } from 'lucide-react'

interface TimetableSlot {
  id: string
  dayOfWeek: number
  startTime: string
  endTime: string
  room: string
  semester: number
  section: string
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

export default function FacultyTimetablePage() {
  const [timetableSlots, setTimetableSlots] = useState<TimetableSlot[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedWeek, setSelectedWeek] = useState('current')
  const [viewMode, setViewMode] = useState<'week' | 'day'>('week')

  useEffect(() => {
    fetchTimetable()
  }, [selectedWeek])

  const fetchTimetable = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockData: TimetableSlot[] = [
        {
          id: '1',
          dayOfWeek: 1, // Monday
          startTime: '09:00',
          endTime: '10:00',
          room: 'CS-101',
          semester: 6,
          section: 'A',
          subject: { name: 'Data Structures', code: 'CS301' },
          faculty: { user: { firstName: 'Dr. Rajesh', lastName: 'Kumar' } }
        },
        {
          id: '2',
          dayOfWeek: 1, // Monday
          startTime: '11:00',
          endTime: '12:00',
          room: 'CS-102',
          semester: 4,
          section: 'B',
          subject: { name: 'Database Systems', code: 'CS302' },
          faculty: { user: { firstName: 'Dr. Rajesh', lastName: 'Kumar' } }
        },
        {
          id: '3',
          dayOfWeek: 2, // Tuesday
          startTime: '10:00',
          endTime: '11:00',
          room: 'CS-103',
          semester: 6,
          section: 'A',
          subject: { name: 'Data Structures Lab', code: 'CS301L' },
          faculty: { user: { firstName: 'Dr. Rajesh', lastName: 'Kumar' } }
        },
        {
          id: '4',
          dayOfWeek: 3, // Wednesday
          startTime: '14:00',
          endTime: '15:00',
          room: 'CS-101',
          semester: 4,
          section: 'A',
          subject: { name: 'Computer Networks', code: 'CS303' },
          faculty: { user: { firstName: 'Dr. Rajesh', lastName: 'Kumar' } }
        }
      ]
      setTimetableSlots(mockData)
    } catch (error) {
      console.error('Error fetching timetable:', error)
    } finally {
      setLoading(false)
    }
  }

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
  ]

  const getTodaysClasses = () => {
    const today = new Date().getDay()
    return timetableSlots.filter(slot => slot.dayOfWeek === today)
  }

  const getUpcomingClass = () => {
    const todaysClasses = getTodaysClasses()
    const currentTime = new Date().toTimeString().slice(0, 5)
    return todaysClasses.find(slot => slot.startTime > currentTime)
  }

  const weeklyStats = {
    totalClasses: timetableSlots.length,
    uniqueSubjects: new Set(timetableSlots.map(slot => slot.subject.code)).size,
    totalHours: timetableSlots.length, // Assuming 1 hour per slot
    sections: new Set(timetableSlots.map(slot => `${slot.semester}-${slot.section}`)).size
  }

  const upcomingClass = getUpcomingClass()

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading timetable...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">My Timetable</h1>
          <p className="text-muted-foreground">
            Manage your class schedule and teaching assignments
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Class
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Total Classes</p>
                <p className="text-2xl font-medium">{weeklyStats.totalClasses}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Sections</p>
                <p className="text-2xl font-medium">{weeklyStats.sections}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Weekly Hours</p>
                <p className="text-2xl font-medium">{weeklyStats.totalHours}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <MapPin className="h-8 w-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Subjects</p>
                <p className="text-2xl font-medium">{weeklyStats.uniqueSubjects}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Next Class Alert */}
      {upcomingClass && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-blue-600 mr-3" />
              <div>
                <h3 className="font-normal text-blue-800">Next Class</h3>
                <p className="text-sm text-blue-700">
                  {upcomingClass.subject.name} ({upcomingClass.subject.code}) - 
                  Semester {upcomingClass.semester} Section {upcomingClass.section} - 
                  Room {upcomingClass.room} at {upcomingClass.startTime}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-between items-center">
        <div className="flex space-x-2">
          <Button 
            variant={viewMode === 'week' ? 'default' : 'outline'}
            onClick={() => setViewMode('week')}
            size="sm"
          >
            Week View
          </Button>
          <Button 
            variant={viewMode === 'day' ? 'default' : 'outline'}
            onClick={() => setViewMode('day')}
            size="sm"
          >
            Day View
          </Button>
        </div>
        <select 
          value={selectedWeek}
          onChange={(e) => setSelectedWeek(e.target.value)}
          className="px-3 py-2 border border-input rounded-md text-sm"
        >
          <option value="current">Current Week</option>
          <option value="next">Next Week</option>
          <option value="previous">Previous Week</option>
        </select>
      </div>

      {/* Timetable Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Timetable</CardTitle>
          <CardDescription>
            Your complete class schedule for the week
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border p-2 bg-gray-50 text-left font-normal">Time</th>
                  {days.slice(1, 6).map(day => (
                    <th key={day} className="border p-2 bg-gray-50 text-center font-normal min-w-[150px]">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map(time => (
                  <tr key={time}>
                    <td className="border p-2 font-normal bg-gray-50">{time}</td>
                    {days.slice(1, 6).map((day, dayIndex) => {
                      const dayOfWeek = dayIndex + 1
                      const slot = timetableSlots.find(s => 
                        s.dayOfWeek === dayOfWeek && s.startTime === time
                      )
                      
                      return (
                        <td key={day} className="border p-1 h-20 align-top">
                          {slot && (
                            <div className="bg-blue-100 border border-blue-200 rounded p-2 h-full hover:bg-blue-200 transition-colors cursor-pointer">
                              <div className="text-xs font-normal text-blue-800">
                                {slot.subject.code}
                              </div>
                              <div className="text-xs text-blue-600 mt-1">
                                Sem {slot.semester}-{slot.section}
                              </div>
                              <div className="text-xs text-blue-500 mt-1">
                                {slot.room}
                              </div>
                              <div className="text-xs text-blue-500">
                                {slot.startTime}-{slot.endTime}
                              </div>
                            </div>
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

      {/* Today's Classes */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Classes</CardTitle>
          <CardDescription>
            Your class schedule for today
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {getTodaysClasses().length === 0 ? (
              <p className="text-center text-gray-500 py-8">No classes scheduled for today</p>
            ) : (
              getTodaysClasses().map((slot, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-normal">{slot.subject.name}</h4>
                      <p className="text-sm text-gray-500">
                        {slot.subject.code} • Semester {slot.semester} Section {slot.section}
                      </p>
                      <p className="text-xs text-gray-400">
                        {slot.startTime} - {slot.endTime} • Room {slot.room}
                      </p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm">
                      Take Attendance
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Subject Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Subject Summary</CardTitle>
          <CardDescription>
            Overview of subjects you're teaching this semester
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from(new Set(timetableSlots.map(slot => slot.subject.code))).map(subjectCode => {
              const subjectSlots = timetableSlots.filter(slot => slot.subject.code === subjectCode)
              const subject = subjectSlots[0].subject
              const sections = new Set(subjectSlots.map(slot => `${slot.semester}-${slot.section}`))
              
              return (
                <Card key={subjectCode} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <h4 className="font-normal">{subject.name}</h4>
                    <p className="text-sm text-gray-500">{subject.code}</p>
                    <div className="mt-3 space-y-1 text-xs text-gray-400">
                      <p>Classes per week: {subjectSlots.length}</p>
                      <p>Sections: {Array.from(sections).join(', ')}</p>
                    </div>
                    <Button className="w-full mt-3" size="sm" variant="outline">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
