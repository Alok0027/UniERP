'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { Trophy, TrendingUp, Download, Eye, BarChart3, Award, Calendar, FileText } from 'lucide-react'

interface ExamResult {
  id: string
  marksObtained: number
  grade: string
  examination: {
    name: string
    examType: string
    maxMarks: number
    passingMarks: number
    date: string
    subject: {
      name: string
      code: string
      credits: number
    }
  }
}

interface SemesterResult {
  semester: number
  sgpa: number
  totalCredits: number
  results: ExamResult[]
}

export default function StudentResultsPage() {
  const [results, setResults] = useState<ExamResult[]>([])
  const [semesterResults, setSemesterResults] = useState<SemesterResult[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedSemester, setSelectedSemester] = useState('ALL')

  useEffect(() => {
    fetchResults()
  }, [selectedSemester])

  const fetchResults = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockResults: ExamResult[] = [
        {
          id: '1',
          marksObtained: 85,
          grade: 'A',
          examination: {
            name: 'Mid-term Examination',
            examType: 'INTERNAL',
            maxMarks: 100,
            passingMarks: 40,
            date: '2024-02-15',
            subject: {
              name: 'Data Structures',
              code: 'CS301',
              credits: 4
            }
          }
        },
        {
          id: '2',
          marksObtained: 92,
          grade: 'A+',
          examination: {
            name: 'Semester End Examination',
            examType: 'SEMESTER',
            maxMarks: 100,
            passingMarks: 40,
            date: '2024-01-20',
            subject: {
              name: 'Database Systems',
              code: 'CS302',
              credits: 4
            }
          }
        },
        {
          id: '3',
          marksObtained: 78,
          grade: 'B+',
          examination: {
            name: 'Semester End Examination',
            examType: 'SEMESTER',
            maxMarks: 100,
            passingMarks: 40,
            date: '2024-01-18',
            subject: {
              name: 'Computer Networks',
              code: 'CS303',
              credits: 3
            }
          }
        }
      ]

      const mockSemesterResults: SemesterResult[] = [
        {
          semester: 6,
          sgpa: 8.7,
          totalCredits: 22,
          results: mockResults
        },
        {
          semester: 5,
          sgpa: 8.4,
          totalCredits: 22,
          results: []
        },
        {
          semester: 4,
          sgpa: 8.9,
          totalCredits: 22,
          results: []
        }
      ]

      setResults(mockResults)
      setSemesterResults(mockSemesterResults)
    } catch (error) {
      console.error('Error fetching results:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateCGPA = () => {
    if (semesterResults.length === 0) return 0
    const totalSGPA = semesterResults.reduce((sum, sem) => sum + sem.sgpa, 0)
    return (totalSGPA / semesterResults.length).toFixed(2)
  }

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+': return 'text-green-600'
      case 'A': return 'text-green-500'
      case 'B+': return 'text-blue-600'
      case 'B': return 'text-blue-500'
      case 'C+': return 'text-yellow-600'
      case 'C': return 'text-yellow-500'
      default: return 'text-red-600'
    }
  }

  const getPerformanceLevel = (percentage: number) => {
    if (percentage >= 90) return { level: 'Excellent', color: 'text-green-600', bgColor: 'bg-green-50' }
    if (percentage >= 80) return { level: 'Very Good', color: 'text-blue-600', bgColor: 'bg-blue-50' }
    if (percentage >= 70) return { level: 'Good', color: 'text-yellow-600', bgColor: 'bg-yellow-50' }
    if (percentage >= 60) return { level: 'Average', color: 'text-orange-600', bgColor: 'bg-orange-50' }
    return { level: 'Below Average', color: 'text-red-600', bgColor: 'bg-red-50' }
  }

  const academicStats = [
    {
      title: 'Current CGPA',
      value: calculateCGPA(),
      icon: Trophy,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Current SGPA',
      value: semesterResults[0]?.sgpa.toFixed(2) || '0.00',
      icon: Award,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Total Credits',
      value: semesterResults.reduce((sum, sem) => sum + sem.totalCredits, 0).toString(),
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Completed Semesters',
      value: semesterResults.length.toString(),
      icon: Calendar,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading results...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">Examination Results</h1>
          <p className="text-muted-foreground">
            View your academic performance and examination results
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download Transcript
          </Button>
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Grade Report
          </Button>
        </div>
      </div>

      {/* Academic Stats */}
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

      {/* Performance Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Academic Performance Overview
          </CardTitle>
          <CardDescription>
            Your semester-wise academic progress
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {semesterResults.map((semester, index) => {
              const performance = getPerformanceLevel((semester.sgpa / 10) * 100)
              return (
                <Card key={index} className={`${performance.bgColor} border-l-4 ${
                  semester.sgpa >= 9 ? 'border-l-green-500' :
                  semester.sgpa >= 8 ? 'border-l-blue-500' :
                  semester.sgpa >= 7 ? 'border-l-yellow-500' :
                  'border-l-red-500'
                }`}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-normal">Semester {semester.semester}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${performance.bgColor} ${performance.color}`}>
                        {performance.level}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">SGPA:</span>
                        <span className="font-medium text-lg">{semester.sgpa}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Credits:</span>
                        <span className="font-normal">{semester.totalCredits}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            semester.sgpa >= 9 ? 'bg-green-500' :
                            semester.sgpa >= 8 ? 'bg-blue-500' :
                            semester.sgpa >= 7 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${(semester.sgpa / 10) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Results */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Examination Results</CardTitle>
            <CardDescription>
              Your latest exam results and grades
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {results.map((result, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-normal">{result.examination.subject.name}</h4>
                      <p className="text-sm text-gray-500">
                        {result.examination.subject.code} • {result.examination.examType}
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(result.examination.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-medium">
                        {result.marksObtained}/{result.examination.maxMarks}
                      </span>
                      <span className={`text-lg font-medium ${getGradeColor(result.grade)}`}>
                        {result.grade}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      {((result.marksObtained / result.examination.maxMarks) * 100).toFixed(1)}%
                    </p>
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
            <CardDescription>
              Your performance across different subjects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {['A+', 'A', 'B+', 'B', 'C+', 'C'].map((grade, index) => {
                const count = results.filter(r => r.grade === grade).length
                const percentage = results.length > 0 ? (count / results.length) * 100 : 0
                
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className={`font-normal ${getGradeColor(grade)}`}>Grade {grade}</span>
                      <span>{count} subjects ({percentage.toFixed(0)}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          grade === 'A+' || grade === 'A' ? 'bg-green-500' :
                          grade === 'B+' || grade === 'B' ? 'bg-blue-500' :
                          grade === 'C+' || grade === 'C' ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Results Table */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Results</CardTitle>
          <CardDescription>
            Complete examination results with subject details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <select 
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="px-3 py-2 border border-input rounded-md text-sm"
            >
              <option value="ALL">All Semesters</option>
              {semesterResults.map((sem) => (
                <option key={sem.semester} value={sem.semester.toString()}>
                  Semester {sem.semester}
                </option>
              ))}
            </select>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-normal">Subject</th>
                  <th className="text-left p-3 font-normal">Code</th>
                  <th className="text-left p-3 font-normal">Credits</th>
                  <th className="text-left p-3 font-normal">Exam Type</th>
                  <th className="text-left p-3 font-normal">Marks</th>
                  <th className="text-left p-3 font-normal">Grade</th>
                  <th className="text-left p-3 font-normal">Percentage</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3">{result.examination.subject.name}</td>
                    <td className="p-3">{result.examination.subject.code}</td>
                    <td className="p-3">{result.examination.subject.credits}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        result.examination.examType === 'SEMESTER' ? 'bg-blue-100 text-blue-800' :
                        result.examination.examType === 'INTERNAL' ? 'bg-green-100 text-green-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {result.examination.examType}
                      </span>
                    </td>
                    <td className="p-3 font-normal">
                      {result.marksObtained}/{result.examination.maxMarks}
                    </td>
                    <td className="p-3">
                      <span className={`font-medium ${getGradeColor(result.grade)}`}>
                        {result.grade}
                      </span>
                    </td>
                    <td className="p-3">
                      {((result.marksObtained / result.examination.maxMarks) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Download className="w-8 h-8 mx-auto mb-2 text-blue-600" />
            <h3 className="font-normal">Download Transcript</h3>
            <p className="text-sm text-gray-500 mt-1">Get official academic transcript</p>
            <Button className="mt-3" size="sm">Download</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <BarChart3 className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <h3 className="font-normal">Performance Analytics</h3>
            <p className="text-sm text-gray-500 mt-1">Detailed performance analysis</p>
            <Button className="mt-3" size="sm" variant="outline">View Analytics</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Trophy className="w-8 h-8 mx-auto mb-2 text-purple-600" />
            <h3 className="font-normal">Achievements</h3>
            <p className="text-sm text-gray-500 mt-1">View academic achievements</p>
            <Button className="mt-3" size="sm" variant="outline">View All</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
