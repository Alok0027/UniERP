'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable } from '@college-erp/ui'
import { Users, UserPlus, Search, Filter, Download, Edit, Trash2, Eye } from 'lucide-react'

interface Student {
  id: string
  studentId: string
  admissionNumber: string
  user: {
    firstName: string
    lastName: string
    email: string
    phone: string
  }
  course: string
  semester: number
  section: string
  batch: string
  category: string
  isActive: boolean
  createdAt: string
}

export default function StudentsManagementPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCourse, setSelectedCourse] = useState('ALL')
  const [selectedSemester, setSelectedSemester] = useState('ALL')

  useEffect(() => {
    fetchStudents()
  }, [selectedCourse, selectedSemester])

  const fetchStudents = async () => {
    try {
      const params = new URLSearchParams()
      if (selectedCourse !== 'ALL') params.append('course', selectedCourse)
      if (selectedSemester !== 'ALL') params.append('semester', selectedSemester)
      
      const response = await fetch(`/api/students?${params}`)
      const data = await response.json()
      setStudents(data)
    } catch (error) {
      console.error('Error fetching students:', error)
    } finally {
      setLoading(false)
    }
  }

  const stats = [
    {
      title: 'Total Students',
      value: students.length.toString(),
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Active Students',
      value: students.filter(s => s.isActive).length.toString(),
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'New Admissions',
      value: students.filter(s => new Date(s.createdAt) > new Date(Date.now() - 30*24*60*60*1000)).length.toString(),
      icon: UserPlus,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Courses',
      value: new Set(students.map(s => s.course)).size.toString(),
      icon: Users,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  const columns = [
    {
      key: 'studentId' as keyof Student,
      title: 'Student ID',
    },
    {
      key: 'user' as keyof Student,
      title: 'Name',
      render: (value: any) => `${value.firstName} ${value.lastName}`,
    },
    {
      key: 'user' as keyof Student,
      title: 'Email',
      render: (value: any) => value.email,
    },
    {
      key: 'course' as keyof Student,
      title: 'Course',
    },
    {
      key: 'semester' as keyof Student,
      title: 'Semester',
    },
    {
      key: 'section' as keyof Student,
      title: 'Section',
    },
    {
      key: 'category' as keyof Student,
      title: 'Category',
      render: (value: string) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value === 'GENERAL' ? 'bg-blue-100 text-blue-800' :
          value === 'OBC' ? 'bg-green-100 text-green-800' :
          value === 'SC' ? 'bg-yellow-100 text-yellow-800' :
          value === 'ST' ? 'bg-red-100 text-red-800' :
          'bg-purple-100 text-purple-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'isActive' as keyof Student,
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
    return <div className="flex items-center justify-center h-64">Loading students...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">Student Management</h1>
          <p className="text-muted-foreground">
            Manage student records, enrollment, and academic information
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
          <Button>
            <UserPlus className="w-4 h-4 mr-2" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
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

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Students</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <select 
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="px-3 py-2 border border-input rounded-md text-sm"
            >
              <option value="ALL">All Courses</option>
              <option value="B.Tech CSE">B.Tech CSE</option>
              <option value="B.Tech ECE">B.Tech ECE</option>
              <option value="B.Tech ME">B.Tech ME</option>
              <option value="MBA">MBA</option>
            </select>
            <select 
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="px-3 py-2 border border-input rounded-md text-sm"
            >
              <option value="ALL">All Semesters</option>
              <option value="1">Semester 1</option>
              <option value="2">Semester 2</option>
              <option value="3">Semester 3</option>
              <option value="4">Semester 4</option>
              <option value="5">Semester 5</option>
              <option value="6">Semester 6</option>
              <option value="7">Semester 7</option>
              <option value="8">Semester 8</option>
            </select>
            <select className="px-3 py-2 border border-input rounded-md text-sm">
              <option>All Categories</option>
              <option>GENERAL</option>
              <option>OBC</option>
              <option>SC</option>
              <option>ST</option>
              <option>EWS</option>
            </select>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardHeader>
          <CardTitle>Students List</CardTitle>
          <CardDescription>
            Complete list of enrolled students
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            data={students}
            columns={columns}
            searchable={true}
            pagination={true}
            onRowClick={(student) => {
              console.log('Selected student:', student)
            }}
          />
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <UserPlus className="w-8 h-8 mx-auto mb-2 text-blue-600" />
            <h3 className="font-normal">Bulk Import</h3>
            <p className="text-sm text-gray-500 mt-1">Import students from Excel/CSV</p>
            <Button className="mt-3" size="sm">Import</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Eye className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <h3 className="font-normal">Student Analytics</h3>
            <p className="text-sm text-gray-500 mt-1">View detailed analytics and reports</p>
            <Button className="mt-3" size="sm" variant="outline">View Analytics</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Download className="w-8 h-8 mx-auto mb-2 text-purple-600" />
            <h3 className="font-normal">Generate Reports</h3>
            <p className="text-sm text-gray-500 mt-1">Create custom student reports</p>
            <Button className="mt-3" size="sm" variant="outline">Generate</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
