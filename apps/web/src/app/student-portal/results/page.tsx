'use client'

import { useState, useEffect } from 'react'
import { BarChart3, TrendingUp, Award, Download, Filter, Eye, Calendar } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import Link from 'next/link'

export default function StudentResultsPage() {
  const [user, setUser] = useState<any>(null)
  const [selectedSemester, setSelectedSemester] = useState('6')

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

  const semesterResults = {
    '6': {
      semester: '6th Semester',
      sgpa: '8.4',
      cgpa: '8.2',
      status: 'Pass',
      subjects: [
        { code: 'CS601', name: 'Data Structures & Algorithms', credits: 4, grade: 'A', marks: '85/100', gpa: 9.0 },
        { code: 'CS602', name: 'Database Management Systems', credits: 4, grade: 'A-', marks: '78/100', gpa: 8.5 },
        { code: 'CS603', name: 'Computer Networks', credits: 3, grade: 'B+', marks: '82/100', gpa: 8.0 },
        { code: 'CS604', name: 'Software Engineering', credits: 4, grade: 'A', marks: '88/100', gpa: 9.0 },
        { code: 'CS605', name: 'Operating Systems', credits: 4, grade: 'A-', marks: '80/100', gpa: 8.5 },
        { code: 'CS606', name: 'Machine Learning', credits: 3, grade: 'A', marks: '90/100', gpa: 9.0 },
      ]
    },
    '5': {
      semester: '5th Semester',
      sgpa: '8.1',
      cgpa: '8.0',
      status: 'Pass',
      subjects: [
        { code: 'CS501', name: 'Design & Analysis of Algorithms', credits: 4, grade: 'A-', marks: '79/100', gpa: 8.5 },
        { code: 'CS502', name: 'Computer Organization', credits: 4, grade: 'B+', marks: '75/100', gpa: 8.0 },
        { code: 'CS503', name: 'Theory of Computation', credits: 3, grade: 'A', marks: '86/100', gpa: 9.0 },
        { code: 'CS504', name: 'Compiler Design', credits: 4, grade: 'B+', marks: '77/100', gpa: 8.0 },
        { code: 'CS505', name: 'Web Technologies', credits: 3, grade: 'A', marks: '89/100', gpa: 9.0 },
        { code: 'CS506', name: 'Mobile Computing', credits: 3, grade: 'A-', marks: '81/100', gpa: 8.5 },
      ]
    }
  }

  const achievements = [
    { title: 'Dean\'s List', semester: '6th Semester', description: 'Top 10% of the class' },
    { title: 'Best Project Award', semester: '5th Semester', description: 'Machine Learning Project' },
    { title: 'Academic Excellence', semester: '4th Semester', description: 'CGPA above 8.5' },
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

  const currentResults = semesterResults[selectedSemester as keyof typeof semesterResults]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/student-portal/dashboard" className="flex items-center">
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-medium text-gray-900">Academic Results</h1>
                  <p className="text-sm text-gray-600">Grades & Performance Analysis</p>
                </div>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <select 
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="6">6th Semester</option>
                <option value="5">5th Semester</option>
                <option value="4">4th Semester</option>
                <option value="3">3rd Semester</option>
              </select>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Performance Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Current CGPA</p>
                  <p className="text-3xl font-medium">{currentResults.cgpa}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Semester GPA</p>
                  <p className="text-2xl font-medium text-gray-900">{currentResults.sgpa}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Class Rank</p>
                  <p className="text-2xl font-medium text-gray-900">8/120</p>
                </div>
                <Award className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Credits Earned</p>
                  <p className="text-2xl font-medium text-gray-900">142/180</p>
                </div>
                <Calendar className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Subject Results */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{currentResults.semester} Results</span>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    currentResults.status === 'Pass' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {currentResults.status}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-2 text-sm font-normal text-gray-600">Subject</th>
                        <th className="text-center py-3 px-2 text-sm font-normal text-gray-600">Credits</th>
                        <th className="text-center py-3 px-2 text-sm font-normal text-gray-600">Marks</th>
                        <th className="text-center py-3 px-2 text-sm font-normal text-gray-600">Grade</th>
                        <th className="text-center py-3 px-2 text-sm font-normal text-gray-600">GPA</th>
                        <th className="text-center py-3 px-2 text-sm font-normal text-gray-600">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {currentResults.subjects.map((subject, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="py-4 px-2">
                            <div>
                              <p className="font-normal text-gray-900">{subject.name}</p>
                              <p className="text-sm text-gray-500">{subject.code}</p>
                            </div>
                          </td>
                          <td className="text-center py-4 px-2 text-sm text-gray-600">{subject.credits}</td>
                          <td className="text-center py-4 px-2 text-sm text-gray-600">{subject.marks}</td>
                          <td className="text-center py-4 px-2">
                            <span className={`px-2 py-1 rounded-full text-sm font-normal ${getGradeColor(subject.grade)}`}>
                              {subject.grade}
                            </span>
                          </td>
                          <td className="text-center py-4 px-2 text-sm font-medium text-gray-900">{subject.gpa}</td>
                          <td className="text-center py-4 px-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Achievements & Analysis */}
          <div className="space-y-6">
            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2 text-yellow-600" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></div>
                        <div className="flex-1">
                          <h4 className="font-normal text-gray-900">{achievement.title}</h4>
                          <p className="text-sm text-gray-600">{achievement.semester}</p>
                          <p className="text-xs text-gray-500 mt-1">{achievement.description}</p>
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
                    <span className="text-sm text-gray-600">A Grades</span>
                    <div className="flex items-center">
                      <div className="w-20 h-2 bg-gray-200 rounded-full mr-2">
                        <div className="w-16 h-2 bg-green-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-normal">3</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">A- Grades</span>
                    <div className="flex items-center">
                      <div className="w-20 h-2 bg-gray-200 rounded-full mr-2">
                        <div className="w-10 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-normal">2</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">B+ Grades</span>
                    <div className="flex items-center">
                      <div className="w-20 h-2 bg-gray-200 rounded-full mr-2">
                        <div className="w-5 h-2 bg-purple-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-normal">1</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">6th Semester</span>
                    <span className="font-normal text-purple-600">8.4 SGPA</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">5th Semester</span>
                    <span className="font-normal text-blue-600">8.1 SGPA</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">4th Semester</span>
                    <span className="font-normal text-green-600">7.9 SGPA</span>
                  </div>
                  <div className="mt-4 p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 text-green-600 mr-2" />
                      <span className="text-sm text-green-800">Improving trend: +0.5 GPA over 2 semesters</span>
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
