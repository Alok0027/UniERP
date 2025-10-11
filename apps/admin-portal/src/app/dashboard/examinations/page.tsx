'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable } from '@college-erp/ui'
import { FileText, Plus, Calendar, Clock, Users, CheckCircle, AlertCircle } from 'lucide-react'

interface Examination {
  id: string
  name: string
  examType: string
  date: string
  startTime: string
  endTime: string
  room: string
  maxMarks: number
  passingMarks: number
  semester: number
  isActive: boolean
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
  examResults: ExamResult[]
}

interface ExamResult {
  id: string
  marksObtained: number
  grade: string
  student: {
    user: {
      firstName: string
      lastName: string
    }
  }
}

export default function ExaminationsPage() {
  const [examinations, setExaminations] = useState<Examination[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedExamType, setSelectedExamType] = useState('ALL')
  const [selectedSemester, setSelectedSemester] = useState('ALL')

  useEffect(() => {
    fetchExaminations()
  }, [selectedExamType, selectedSemester])

  const fetchExaminations = async () => {
    try {
      const params = new URLSearchParams()
      if (selectedExamType !== 'ALL') params.append('examType', selectedExamType)
      if (selectedSemester !== 'ALL') params.append('semester', selectedSemester)
      
      const response = await fetch(`/api/examinations?${params}`)
      const data = await response.json()
      setExaminations(data)
    } catch (error) {
      console.error('Error fetching examinations:', error)
    } finally {
      setLoading(false)
    }
  }

  const examStats = [
    {
      title: 'Total Exams',
      value: examinations.length.toString(),
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Upcoming Exams',
      value: examinations.filter(e => new Date(e.date) > new Date()).length.toString(),
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Completed Exams',
      value: examinations.filter(e => new Date(e.date) < new Date()).length.toString(),
      icon: CheckCircle,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Results Pending',
      value: examinations.filter(e => e.examResults.length === 0 && new Date(e.date) < new Date()).length.toString(),
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  const examColumns = [
    {
      key: 'name' as keyof Examination,
      title: 'Exam Name',
    },
    {
      key: 'subject' as keyof Examination,
      title: 'Subject',
      render: (value: any) => `${value.name} (${value.code})`,
    },
    {
      key: 'examType' as keyof Examination,
      title: 'Type',
      render: (value: string) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value === 'INTERNAL' ? 'bg-blue-100 text-blue-800' :
          value === 'SEMESTER' ? 'bg-green-100 text-green-800' :
          value === 'ANNUAL' ? 'bg-purple-100 text-purple-800' :
          'bg-yellow-100 text-yellow-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'date' as keyof Examination,
      title: 'Date',
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
    {
      key: 'startTime' as keyof Examination,
      title: 'Time',
      render: (value: string, row: Examination) => `${value} - ${row.endTime}`,
    },
    {
      key: 'room' as keyof Examination,
      title: 'Room',
    },
    {
      key: 'maxMarks' as keyof Examination,
      title: 'Max Marks',
    },
    {
      key: 'semester' as keyof Examination,
      title: 'Semester',
    },
  ]

  const upcomingExams = examinations
    .filter(exam => new Date(exam.date) > new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5)

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading examinations...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Examination Management</h1>
          <p className="text-muted-foreground">
            Schedule exams, manage question papers, and process results
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Exam Schedule
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Schedule Exam
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {examStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upcoming Exams */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Examinations</CardTitle>
            <CardDescription>
              Exams scheduled in the coming days
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingExams.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No upcoming exams scheduled</p>
              ) : (
                upcomingExams.map((exam, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">{exam.name}</h4>
                        <p className="text-sm text-gray-500">
                          {exam.subject.name} • Semester {exam.semester}
                        </p>
                        <p className="text-xs text-gray-400">
                          {new Date(exam.date).toLocaleDateString()} • {exam.startTime} - {exam.endTime} • {exam.room}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        exam.examType === 'INTERNAL' ? 'bg-blue-100 text-blue-800' :
                        exam.examType === 'SEMESTER' ? 'bg-green-100 text-green-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {exam.examType}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">Max: {exam.maxMarks} marks</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common examination tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                Schedule New Exam
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="w-4 h-4 mr-2" />
                View Exam Calendar
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                Question Bank
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                Hall Allocation
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <CheckCircle className="w-4 h-4 mr-2" />
                Result Processing
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Examinations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <select 
              value={selectedExamType}
              onChange={(e) => setSelectedExamType(e.target.value)}
              className="px-3 py-2 border border-input rounded-md text-sm"
            >
              <option value="ALL">All Types</option>
              <option value="INTERNAL">Internal</option>
              <option value="SEMESTER">Semester</option>
              <option value="ANNUAL">Annual</option>
              <option value="SUPPLEMENTARY">Supplementary</option>
            </select>
            <select 
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="px-3 py-2 border border-input rounded-md text-sm"
            >
              <option value="ALL">All Semesters</option>
              {Array.from({ length: 8 }, (_, i) => (
                <option key={i} value={(i + 1).toString()}>Semester {i + 1}</option>
              ))}
            </select>
            <select className="px-3 py-2 border border-input rounded-md text-sm">
              <option>All Subjects</option>
              <option>Data Structures</option>
              <option>Database Systems</option>
              <option>Computer Networks</option>
              <option>Operating Systems</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Examinations Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Examinations</CardTitle>
          <CardDescription>
            Complete list of scheduled examinations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            data={examinations}
            columns={examColumns}
            searchable={true}
            pagination={true}
            onRowClick={(exam) => {
              console.log('Selected exam:', exam)
            }}
          />
        </CardContent>
      </Card>

      {/* Exam Management Sections */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Calendar className="w-8 h-8 mx-auto mb-2 text-blue-600" />
            <h3 className="font-medium">Exam Scheduling</h3>
            <p className="text-sm text-gray-500 mt-1">Schedule and manage exam dates</p>
            <Button className="mt-3" size="sm">Manage Schedule</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <FileText className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <h3 className="font-medium">Question Papers</h3>
            <p className="text-sm text-gray-500 mt-1">Create and manage question papers</p>
            <Button className="mt-3" size="sm" variant="outline">Question Bank</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-purple-600" />
            <h3 className="font-medium">Result Processing</h3>
            <p className="text-sm text-gray-500 mt-1">Process and publish exam results</p>
            <Button className="mt-3" size="sm" variant="outline">Process Results</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
