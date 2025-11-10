'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { BarChart3, Calendar, BookOpen, TrendingUp, TrendingDown, Award, FileText, Eye } from 'lucide-react'

interface Grade {
  id: string
  subject: string
  assessmentType: 'assignment' | 'quiz' | 'midterm' | 'final' | 'project'
  title: string
  maxMarks: number
  obtainedMarks: number
  percentage: number
  grade: string
  date: string
  semester: string
  feedback?: string
}

interface SubjectSummary {
  subject: string
  totalMarks: number
  obtainedMarks: number
  percentage: number
  grade: string
  credits: number
}

export default function GradesPage() {
  const [grades, setGrades] = useState<Grade[]>([])
  const [subjectSummaries, setSubjectSummaries] = useState<SubjectSummary[]>([])
  const [selectedSemester, setSelectedSemester] = useState('current')
  const [selectedSubject, setSelectedSubject] = useState('all')
  const [loading, setLoading] = useState(true)

  // Mock data
  useEffect(() => {
    const mockGrades: Grade[] = [
      {
        id: '1',
        subject: 'Data Structures',
        assessmentType: 'assignment',
        title: 'Stack and Queue Implementation',
        maxMarks: 100,
        obtainedMarks: 85,
        percentage: 85,
        grade: 'A',
        date: '2024-02-15',
        semester: '6th',
        feedback: 'Good implementation with proper error handling. Could improve time complexity analysis.'
      },
      {
        id: '2',
        subject: 'Data Structures',
        assessmentType: 'quiz',
        title: 'Binary Trees Quiz',
        maxMarks: 50,
        obtainedMarks: 42,
        percentage: 84,
        grade: 'A',
        date: '2024-02-20',
        semester: '6th'
      },
      {
        id: '3',
        subject: 'Database Systems',
        assessmentType: 'midterm',
        title: 'Mid-term Examination',
        maxMarks: 100,
        obtainedMarks: 78,
        percentage: 78,
        grade: 'B+',
        date: '2024-02-25',
        semester: '6th',
        feedback: 'Good understanding of normalization. Need to work on query optimization.'
      },
      {
        id: '4',
        subject: 'Computer Networks',
        assessmentType: 'project',
        title: 'Network Protocol Simulation',
        maxMarks: 150,
        obtainedMarks: 135,
        percentage: 90,
        grade: 'A+',
        date: '2024-03-01',
        semester: '6th',
        feedback: 'Excellent project with comprehensive analysis and implementation.'
      },
      {
        id: '5',
        subject: 'Software Engineering',
        assessmentType: 'assignment',
        title: 'Software Testing Report',
        maxMarks: 80,
        obtainedMarks: 72,
        percentage: 90,
        grade: 'A+',
        date: '2024-03-05',
        semester: '6th'
      },
      {
        id: '6',
        subject: 'Database Systems',
        assessmentType: 'assignment',
        title: 'Database Design Project',
        maxMarks: 120,
        obtainedMarks: 95,
        percentage: 79,
        grade: 'B+',
        date: '2024-03-08',
        semester: '6th'
      }
    ]

    const mockSubjectSummaries: SubjectSummary[] = [
      {
        subject: 'Data Structures',
        totalMarks: 500,
        obtainedMarks: 425,
        percentage: 85,
        grade: 'A',
        credits: 4
      },
      {
        subject: 'Database Systems',
        totalMarks: 500,
        obtainedMarks: 390,
        percentage: 78,
        grade: 'B+',
        credits: 4
      },
      {
        subject: 'Computer Networks',
        totalMarks: 500,
        obtainedMarks: 445,
        percentage: 89,
        grade: 'A',
        credits: 4
      },
      {
        subject: 'Software Engineering',
        totalMarks: 500,
        obtainedMarks: 460,
        percentage: 92,
        grade: 'A+',
        credits: 4
      },
      {
        subject: 'Operating Systems',
        totalMarks: 500,
        obtainedMarks: 410,
        percentage: 82,
        grade: 'A',
        credits: 4
      }
    ]

    setTimeout(() => {
      setGrades(mockGrades)
      setSubjectSummaries(mockSubjectSummaries)
      setLoading(false)
    }, 1000)
  }, [])

  const filteredGrades = grades.filter(grade => {
    const matchesSemester = selectedSemester === 'current' || grade.semester === selectedSemester
    const matchesSubject = selectedSubject === 'all' || grade.subject === selectedSubject
    return matchesSemester && matchesSubject
  })

  const calculateCGPA = () => {
    const totalCredits = subjectSummaries.reduce((sum, subject) => sum + subject.credits, 0)
    const totalGradePoints = subjectSummaries.reduce((sum, subject) => {
      const gradePoint = getGradePoint(subject.grade)
      return sum + (gradePoint * subject.credits)
    }, 0)
    return (totalGradePoints / totalCredits).toFixed(2)
  }

  const getGradePoint = (grade: string): number => {
    const gradePoints: { [key: string]: number } = {
      'A+': 10, 'A': 9, 'B+': 8, 'B': 7, 'C+': 6, 'C': 5, 'D': 4, 'F': 0
    }
    return gradePoints[grade] || 0
  }

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+': return 'text-green-700 bg-green-100'
      case 'A': return 'text-green-600 bg-green-50'
      case 'B+': return 'text-blue-600 bg-blue-50'
      case 'B': return 'text-blue-500 bg-blue-50'
      case 'C+': return 'text-yellow-600 bg-yellow-50'
      case 'C': return 'text-yellow-500 bg-yellow-50'
      case 'D': return 'text-orange-600 bg-orange-50'
      case 'F': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getAssessmentIcon = (type: string) => {
    switch (type) {
      case 'assignment': return FileText
      case 'quiz': return BookOpen
      case 'midterm': return BarChart3
      case 'final': return Award
      case 'project': return TrendingUp
      default: return FileText
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium text-gray-900 flex items-center">
              <BarChart3 className="h-6 w-6 mr-2 text-blue-600" />
              Academic Performance
            </h1>
            <p className="text-gray-600 mt-1">View your grades and academic progress</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="current">Current Semester (6th)</option>
            <option value="5th">5th Semester</option>
            <option value="4th">4th Semester</option>
            <option value="3rd">3rd Semester</option>
          </select>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Subjects</option>
            <option value="Data Structures">Data Structures</option>
            <option value="Database Systems">Database Systems</option>
            <option value="Computer Networks">Computer Networks</option>
            <option value="Software Engineering">Software Engineering</option>
            <option value="Operating Systems">Operating Systems</option>
          </select>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Academic Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Current CGPA</p>
                  <p className="text-3xl font-medium text-blue-600">{calculateCGPA()}</p>
                </div>
                <Award className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Semester Average</p>
                  <p className="text-3xl font-medium text-green-600">
                    {Math.round(subjectSummaries.reduce((sum, s) => sum + s.percentage, 0) / subjectSummaries.length)}%
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Credits</p>
                  <p className="text-3xl font-medium text-purple-600">
                    {subjectSummaries.reduce((sum, s) => sum + s.credits, 0)}
                  </p>
                </div>
                <BookOpen className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Assessments</p>
                  <p className="text-3xl font-medium text-orange-600">{filteredGrades.length}</p>
                </div>
                <FileText className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Subject-wise Performance */}
        <Card className="border-gray-200 mb-8">
          <CardHeader>
            <CardTitle className="text-gray-900">Subject-wise Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Subject</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Marks</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Percentage</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Grade</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Credits</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {subjectSummaries.map((subject, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div className="font-normal text-gray-900">{subject.subject}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900">{subject.obtainedMarks}/{subject.totalMarks}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900">{subject.percentage}%</div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-sm font-normal ${getGradeColor(subject.grade)}`}>
                          {subject.grade}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900">{subject.credits}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${subject.percentage}%` }}
                          ></div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Recent Assessments */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="text-gray-900">Recent Assessments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredGrades.map((grade) => {
                const IconComponent = getAssessmentIcon(grade.assessmentType)
                return (
                  <div key={grade.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <IconComponent className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-normal text-gray-900">{grade.title}</h3>
                            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                              {grade.assessmentType.charAt(0).toUpperCase() + grade.assessmentType.slice(1)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{grade.subject}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center">
                              <Calendar className="h-3 w-3 mr-1" />
                              {new Date(grade.date).toLocaleDateString()}
                            </span>
                            <span>Marks: {grade.obtainedMarks}/{grade.maxMarks}</span>
                            <span>({grade.percentage}%)</span>
                          </div>
                          {grade.feedback && (
                            <div className="mt-2 p-2 bg-blue-50 rounded text-sm text-blue-800">
                              <strong>Feedback:</strong> {grade.feedback}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-normal ${getGradeColor(grade.grade)}`}>
                          {grade.grade}
                        </span>
                        <div className="text-sm text-gray-600 mt-1">{grade.percentage}%</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {filteredGrades.length === 0 && (
              <div className="text-center py-12">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-normal text-gray-900 mb-2">No grades found</h3>
                <p className="text-gray-600">No assessments found for the selected filters.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
