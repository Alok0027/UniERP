'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable } from '@college-erp/ui'
import { BookOpen, Plus, Edit, Trash2, Users, Calendar, FileText } from 'lucide-react'

interface Course {
  id: string
  code: string
  name: string
  description: string
  duration: number
  totalSeats: number
  isActive: boolean
  subjects: Subject[]
}

interface Subject {
  id: string
  code: string
  name: string
  credits: number
  semester: number
  courseId: string
  facultyId: string
  isActive: boolean
  faculty?: {
    user: {
      firstName: string
      lastName: string
    }
  }
}

export default function AcademicManagementPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('courses')

  useEffect(() => {
    fetchAcademicData()
  }, [])

  const fetchAcademicData = async () => {
    try {
      const [coursesRes, subjectsRes] = await Promise.all([
        fetch('/api/academic?type=courses'),
        fetch('/api/academic?type=subjects')
      ])
      
      const coursesData = await coursesRes.json()
      const subjectsData = await subjectsRes.json()
      
      setCourses(coursesData)
      setSubjects(subjectsData)
    } catch (error) {
      console.error('Error fetching academic data:', error)
    } finally {
      setLoading(false)
    }
  }

  const academicStats = [
    {
      title: 'Total Courses',
      value: courses.length.toString(),
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Active Subjects',
      value: subjects.filter(s => s.isActive).length.toString(),
      icon: FileText,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Total Seats',
      value: courses.reduce((sum, course) => sum + course.totalSeats, 0).toString(),
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Semesters',
      value: '8',
      icon: Calendar,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  const courseColumns = [
    {
      key: 'code' as keyof Course,
      title: 'Course Code',
    },
    {
      key: 'name' as keyof Course,
      title: 'Course Name',
    },
    {
      key: 'duration' as keyof Course,
      title: 'Duration (Years)',
    },
    {
      key: 'totalSeats' as keyof Course,
      title: 'Total Seats',
    },
    {
      key: 'subjects' as keyof Course,
      title: 'Subjects',
      render: (value: Subject[]) => value?.length || 0,
    },
    {
      key: 'isActive' as keyof Course,
      title: 'Status',
      render: (value: boolean) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {value ? 'Active' : 'Inactive'}
        </span>
      ),
    },
  ]

  const subjectColumns = [
    {
      key: 'code' as keyof Subject,
      title: 'Subject Code',
    },
    {
      key: 'name' as keyof Subject,
      title: 'Subject Name',
    },
    {
      key: 'credits' as keyof Subject,
      title: 'Credits',
    },
    {
      key: 'semester' as keyof Subject,
      title: 'Semester',
    },
    {
      key: 'faculty' as keyof Subject,
      title: 'Faculty',
      render: (value: any) => value ? `${value.user.firstName} ${value.user.lastName}` : 'Not Assigned',
    },
    {
      key: 'isActive' as keyof Subject,
      title: 'Status',
      render: (value: boolean) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {value ? 'Active' : 'Inactive'}
        </span>
      ),
    },
  ]

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading academic data...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">Academic Management</h1>
          <p className="text-muted-foreground">
            Manage courses, subjects, and academic curriculum
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Curriculum Report
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add {activeTab === 'courses' ? 'Course' : 'Subject'}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {academicStats.map((stat, index) => (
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

      {/* Tabs */}
      <div className="border-b">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'courses', label: 'Courses' },
            { id: 'subjects', label: 'Subjects' },
            { id: 'curriculum', label: 'Curriculum Planning' },
            { id: 'syllabus', label: 'Syllabus Management' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-normal text-sm ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'courses' && (
        <Card>
          <CardHeader>
            <CardTitle>Courses</CardTitle>
            <CardDescription>
              Manage academic courses and programs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              data={courses}
              columns={courseColumns}
              searchable={true}
              pagination={true}
              onRowClick={(course) => {
                console.log('Selected course:', course)
              }}
            />
          </CardContent>
        </Card>
      )}

      {activeTab === 'subjects' && (
        <Card>
          <CardHeader>
            <CardTitle>Subjects</CardTitle>
            <CardDescription>
              Manage subjects and their assignments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              data={subjects}
              columns={subjectColumns}
              searchable={true}
              pagination={true}
              onRowClick={(subject) => {
                console.log('Selected subject:', subject)
              }}
            />
          </CardContent>
        </Card>
      )}

      {activeTab === 'curriculum' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Curriculum Planning</CardTitle>
              <CardDescription>
                Plan and structure academic curriculum
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-normal">B.Tech Computer Science</h4>
                  <p className="text-sm text-gray-500 mt-1">8 Semesters • 160 Credits</p>
                  <div className="mt-3 flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline">
                      <FileText className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-normal">B.Tech Electronics</h4>
                  <p className="text-sm text-gray-500 mt-1">8 Semesters • 160 Credits</p>
                  <div className="mt-3 flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline">
                      <FileText className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Semester Structure</CardTitle>
              <CardDescription>
                Credit distribution across semesters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Array.from({ length: 8 }, (_, i) => (
                  <div key={i} className="flex justify-between items-center p-3 border rounded">
                    <span className="font-normal">Semester {i + 1}</span>
                    <div className="text-right">
                      <span className="text-sm text-gray-500">20 Credits</span>
                      <div className="text-xs text-gray-400">6 Subjects</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'syllabus' && (
        <Card>
          <CardHeader>
            <CardTitle>Syllabus Management</CardTitle>
            <CardDescription>
              Manage subject syllabus and learning outcomes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {subjects.slice(0, 6).map((subject, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <h4 className="font-normal">{subject.name}</h4>
                    <p className="text-sm text-gray-500">{subject.code}</p>
                    <div className="mt-3 space-y-1 text-xs text-gray-400">
                      <p>Credits: {subject.credits}</p>
                      <p>Semester: {subject.semester}</p>
                    </div>
                    <div className="mt-3 flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4 mr-1" />
                        Edit Syllabus
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
