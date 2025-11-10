'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, BarChart3, Calendar, Award, BookOpen, Clock, Target } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import Link from 'next/link'

export default function ParentProgressPage() {
  const [user, setUser] = useState<any>(null)
  const [selectedSemester, setSelectedSemester] = useState('6')

  useEffect(() => {
    const auth = localStorage.getItem('auth')
    if (auth) {
      const authData = JSON.parse(auth)
      if (authData.isAuthenticated && authData.user.portalType === 'parent') {
        setUser(authData.user)
      } else {
        window.location.href = '/parent-portal/auth/signin'
      }
    } else {
      window.location.href = '/parent-portal/auth/signin'
    }
  }, [])

  const childInfo = {
    name: 'Rahul Sharma',
    rollNumber: 'CS2021001',
    class: 'Computer Science - 6th Semester',
    currentCGPA: 8.4,
    currentSGPA: 8.6
  }

  const academicProgress = {
    '6': {
      semester: '6th Semester',
      sgpa: 8.6,
      subjects: [
        { name: 'Data Structures & Algorithms', grade: 'A', marks: '85/100', credits: 4 },
        { name: 'Database Management Systems', grade: 'A-', marks: '78/100', credits: 4 },
        { name: 'Computer Networks', grade: 'B+', marks: '82/100', credits: 3 },
        { name: 'Software Engineering', grade: 'A', marks: '88/100', credits: 4 },
        { name: 'Operating Systems', grade: 'A-', marks: '80/100', credits: 4 },
        { name: 'Machine Learning', grade: 'A', marks: '90/100', credits: 3 }
      ]
    },
    '5': {
      semester: '5th Semester',
      sgpa: 8.1,
      subjects: [
        { name: 'Design & Analysis of Algorithms', grade: 'A-', marks: '79/100', credits: 4 },
        { name: 'Computer Organization', grade: 'B+', marks: '75/100', credits: 4 },
        { name: 'Theory of Computation', grade: 'A', marks: '86/100', credits: 3 },
        { name: 'Compiler Design', grade: 'B+', marks: '77/100', credits: 4 },
        { name: 'Web Technologies', grade: 'A', marks: '89/100', credits: 3 },
        { name: 'Mobile Computing', grade: 'A-', marks: '81/100', credits: 3 }
      ]
    }
  }

  const attendanceData = [
    { month: 'Aug 2025', percentage: 95, classes: 22, present: 21 },
    { month: 'Sep 2025', percentage: 88, classes: 25, present: 22 },
    { month: 'Oct 2025', percentage: 92, classes: 24, present: 22 },
    { month: 'Nov 2025', percentage: 94, classes: 18, present: 17 }
  ]

  const achievements = [
    { title: 'Dean\'s List', date: '2025-10-15', description: 'Academic Excellence - Top 10%' },
    { title: 'Best Project Award', date: '2025-09-20', description: 'Machine Learning Project Competition' },
    { title: 'Perfect Attendance', date: '2025-08-30', description: 'August 2025 - 100% Attendance' }
  ]

  const upcomingEvents = [
    { title: 'Mid-term Examinations', date: '2025-11-20', type: 'Exam' },
    { title: 'Parent-Teacher Meeting', date: '2025-11-25', type: 'Meeting' },
    { title: 'Project Submission', date: '2025-11-30', type: 'Assignment' }
  ]

  const getGradeColor = (grade: string) => {
    const colors = {
      'A+': 'text-green-700 bg-green-100',
      'A': 'text-green-600 bg-green-50',
      'A-': 'text-blue-600 bg-blue-50',
      'B+': 'text-purple-600 bg-purple-50',
      'B': 'text-orange-600 bg-orange-50'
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

  const currentProgress = academicProgress[selectedSemester as keyof typeof academicProgress]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/parent-portal/dashboard" className="flex items-center">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-medium text-gray-900">Academic Progress</h1>
                  <p className="text-sm text-gray-600">{childInfo.name} - Performance Tracking</p>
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
              </select>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Current CGPA</p>
                  <p className="text-3xl font-medium">{childInfo.currentCGPA}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Semester GPA</p>
                  <p className="text-2xl font-medium text-green-600">{currentProgress.sgpa}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Class Rank</p>
                  <p className="text-2xl font-medium text-purple-600">8/120</p>
                </div>
                <Award className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Attendance</p>
                  <p className="text-2xl font-medium text-orange-600">92%</p>
                </div>
                <Calendar className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Academic Performance */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>{currentProgress.semester} - Subject Performance</CardTitle>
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
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {currentProgress.subjects.map((subject, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="py-4 px-2">
                            <p className="font-normal text-gray-900">{subject.name}</p>
                          </td>
                          <td className="text-center py-4 px-2 text-sm text-gray-600">{subject.credits}</td>
                          <td className="text-center py-4 px-2 text-sm text-gray-600">{subject.marks}</td>
                          <td className="text-center py-4 px-2">
                            <span className={`px-2 py-1 rounded-full text-sm font-normal ${getGradeColor(subject.grade)}`}>
                              {subject.grade}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Attendance Tracking */}
            <Card>
              <CardHeader>
                <CardTitle>Attendance Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {attendanceData.map((month, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-normal text-gray-900">{month.month}</p>
                        <p className="text-sm text-gray-600">{month.present}/{month.classes} classes attended</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-medium ${
                          month.percentage >= 90 ? 'text-green-600' : 
                          month.percentage >= 80 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {month.percentage}%
                        </p>
                        <div className="w-20 h-2 bg-gray-200 rounded-full mt-1">
                          <div 
                            className={`h-2 rounded-full ${
                              month.percentage >= 90 ? 'bg-green-500' : 
                              month.percentage >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${month.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2 text-yellow-600" />
                  Recent Achievements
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
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                          <p className="text-xs text-gray-500 mt-1">{achievement.date}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-normal text-gray-900">{event.title}</p>
                        <p className="text-xs text-gray-600">{event.date}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        event.type === 'Exam' ? 'bg-red-100 text-red-800' :
                        event.type === 'Meeting' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {event.type}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Performance Insights */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 text-green-600 mr-2" />
                      <span className="text-sm text-green-800">Improving trend in CGPA</span>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center">
                      <Target className="h-4 w-4 text-blue-600 mr-2" />
                      <span className="text-sm text-blue-800">Strong performance in technical subjects</span>
                    </div>
                  </div>
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-yellow-600 mr-2" />
                      <span className="text-sm text-yellow-800">Maintain consistent attendance</span>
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
