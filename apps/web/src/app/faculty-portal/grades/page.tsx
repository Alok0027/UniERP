'use client'

import { useState, useEffect } from 'react'
import { BarChart3, Users, FileText, Download, Filter, Eye, Edit, Save } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import Link from 'next/link'

export default function FacultyGradesPage() {
  const [user, setUser] = useState<any>(null)
  const [selectedClass, setSelectedClass] = useState('CS601')
  const [selectedAssignment, setSelectedAssignment] = useState('all')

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
    { id: 'CS601', name: 'Data Structures & Algorithms', students: 45 },
    { id: 'CS602', name: 'Database Management Systems', students: 38 },
    { id: 'CS603', name: 'Computer Networks', students: 42 }
  ]

  const assignments = [
    { id: 'A1', name: 'Assignment 1 - Basic Algorithms', maxMarks: 100, submissions: 43, graded: 43 },
    { id: 'A2', name: 'Assignment 2 - Sorting Algorithms', maxMarks: 100, submissions: 45, graded: 40 },
    { id: 'A3', name: 'Mid-term Examination', maxMarks: 100, submissions: 45, graded: 45 },
    { id: 'A4', name: 'Assignment 3 - Graph Algorithms', maxMarks: 100, submissions: 42, graded: 35 }
  ]

  const studentGrades = [
    {
      rollNo: 'CS2021001',
      name: 'Aarav Sharma',
      email: 'aarav.sharma@college.edu',
      grades: { A1: 85, A2: 78, A3: 92, A4: 88 },
      total: 343,
      percentage: 85.75,
      grade: 'A'
    },
    {
      rollNo: 'CS2021002',
      name: 'Diya Patel',
      email: 'diya.patel@college.edu',
      grades: { A1: 92, A2: 85, A3: 88, A4: 90 },
      total: 355,
      percentage: 88.75,
      grade: 'A'
    },
    {
      rollNo: 'CS2021003',
      name: 'Arjun Kumar',
      email: 'arjun.kumar@college.edu',
      grades: { A1: 78, A2: 82, A3: 85, A4: 80 },
      total: 325,
      percentage: 81.25,
      grade: 'A-'
    },
    {
      rollNo: 'CS2021004',
      name: 'Ananya Singh',
      email: 'ananya.singh@college.edu',
      grades: { A1: 88, A2: 90, A3: 94, A4: 92 },
      total: 364,
      percentage: 91.0,
      grade: 'A+'
    },
    {
      rollNo: 'CS2021005',
      name: 'Vihaan Gupta',
      email: 'vihaan.gupta@college.edu',
      grades: { A1: 75, A2: 78, A3: 80, A4: 76 },
      total: 309,
      percentage: 77.25,
      grade: 'B+'
    }
  ]

  const getGradeColor = (grade: string) => {
    const colors = {
      'A+': 'text-green-700 bg-green-100',
      'A': 'text-green-600 bg-green-50',
      'A-': 'text-blue-600 bg-blue-50',
      'B+': 'text-purple-600 bg-purple-50',
      'B': 'text-orange-600 bg-orange-50',
      'B-': 'text-red-600 bg-red-50',
    }
    return colors[grade as keyof typeof colors] || 'text-gray-600 bg-gray-50'
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const selectedClassData = classes.find(c => c.id === selectedClass)
  const classAverage = studentGrades.reduce((sum, student) => sum + student.percentage, 0) / studentGrades.length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/faculty-portal/dashboard" className="flex items-center">
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-medium text-gray-900">Grades & Assessment</h1>
                  <p className="text-sm text-gray-600">Manage student grades and evaluations</p>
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
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Grades
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Grade Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Students</p>
                  <p className="text-2xl font-medium text-gray-900">{selectedClassData?.students}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Class Average</p>
                  <p className="text-2xl font-medium text-green-600">{classAverage.toFixed(1)}%</p>
                </div>
                <BarChart3 className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Assignments</p>
                  <p className="text-2xl font-medium text-purple-600">{assignments.length}</p>
                </div>
                <FileText className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Pending Grades</p>
                  <p className="text-2xl font-medium text-orange-600">12</p>
                </div>
                <Edit className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Student Grades Table */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{selectedClassData?.name} - Student Grades</span>
                  <div className="flex items-center space-x-2">
                    <select 
                      value={selectedAssignment}
                      onChange={(e) => setSelectedAssignment(e.target.value)}
                      className="text-sm border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="all">All Assignments</option>
                      {assignments.map(assignment => (
                        <option key={assignment.id} value={assignment.id}>{assignment.name}</option>
                      ))}
                    </select>
                    <Button size="sm" variant="outline">
                      <Filter className="h-4 w-4 mr-1" />
                      Filter
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-2 text-sm font-normal text-gray-600">Student</th>
                        <th className="text-center py-3 px-2 text-sm font-normal text-gray-600">Roll No</th>
                        {assignments.map(assignment => (
                          <th key={assignment.id} className="text-center py-3 px-2 text-sm font-normal text-gray-600">
                            {assignment.id}
                          </th>
                        ))}
                        <th className="text-center py-3 px-2 text-sm font-normal text-gray-600">Total</th>
                        <th className="text-center py-3 px-2 text-sm font-normal text-gray-600">%</th>
                        <th className="text-center py-3 px-2 text-sm font-normal text-gray-600">Grade</th>
                        <th className="text-center py-3 px-2 text-sm font-normal text-gray-600">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {studentGrades.map((student, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="py-4 px-2">
                            <div>
                              <p className="font-normal text-gray-900">{student.name}</p>
                              <p className="text-sm text-gray-500">{student.email}</p>
                            </div>
                          </td>
                          <td className="text-center py-4 px-2 text-sm text-gray-600">{student.rollNo}</td>
                          {assignments.map(assignment => (
                            <td key={assignment.id} className="text-center py-4 px-2">
                              <input
                                type="number"
                                value={student.grades[assignment.id as keyof typeof student.grades] || ''}
                                className="w-16 text-center border border-gray-300 rounded px-2 py-1 text-sm"
                                max={assignment.maxMarks}
                                min="0"
                              />
                            </td>
                          ))}
                          <td className="text-center py-4 px-2 font-medium text-gray-900">{student.total}</td>
                          <td className="text-center py-4 px-2 font-medium text-gray-900">{student.percentage}%</td>
                          <td className="text-center py-4 px-2">
                            <span className={`px-2 py-1 rounded-full text-sm font-normal ${getGradeColor(student.grade)}`}>
                              {student.grade}
                            </span>
                          </td>
                          <td className="text-center py-4 px-2">
                            <div className="flex justify-center space-x-1">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Save className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Assignment Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Assignment Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {assignments.map((assignment, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-normal text-sm text-gray-900">{assignment.id}</h4>
                        <span className="text-xs text-gray-500">{assignment.maxMarks} marks</span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{assignment.name}</p>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">Submissions: {assignment.submissions}</span>
                        <span className="text-gray-500">Graded: {assignment.graded}</span>
                      </div>
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-1">
                          <div 
                            className="bg-green-500 h-1 rounded-full" 
                            style={{ width: `${(assignment.graded / assignment.submissions) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Grade Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Grade Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">A+ Grades</span>
                    <div className="flex items-center">
                      <div className="w-16 h-2 bg-gray-200 rounded-full mr-2">
                        <div className="w-3 h-2 bg-green-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-normal">1</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">A Grades</span>
                    <div className="flex items-center">
                      <div className="w-16 h-2 bg-gray-200 rounded-full mr-2">
                        <div className="w-8 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-normal">2</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">A- Grades</span>
                    <div className="flex items-center">
                      <div className="w-16 h-2 bg-gray-200 rounded-full mr-2">
                        <div className="w-4 h-2 bg-purple-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-normal">1</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">B+ Grades</span>
                    <div className="flex items-center">
                      <div className="w-16 h-2 bg-gray-200 rounded-full mr-2">
                        <div className="w-4 h-2 bg-orange-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-normal">1</span>
                    </div>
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
                    <FileText className="h-4 w-4 mr-2" />
                    Create Assignment
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Report
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Grade Analytics
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    Student Performance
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
