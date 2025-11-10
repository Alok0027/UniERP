'use client'

import React, { useState } from 'react'
import { Download, FileText, Calculator, TrendingUp, Award, Users, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Progress } from '../../ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { cn } from '../../../lib/utils'

interface StudentResult {
  studentId: string
  studentName: string
  rollNumber: string
  subjects: SubjectResult[]
  sgpa: number
  cgpa: number
  totalCredits: number
  earnedCredits: number
  grade: string
  rank: number
  status: 'pass' | 'fail' | 'reappear'
}

interface SubjectResult {
  subjectCode: string
  subjectName: string
  credits: number
  internalMarks: number
  externalMarks: number
  totalMarks: number
  maxMarks: number
  grade: string
  gradePoints: number
  status: 'pass' | 'fail'
}

interface ResultProcessingProps {
  examType: 'semester' | 'annual'
  semester?: number
  academicYear: string
  results?: StudentResult[]
  onGenerateResults?: () => void
  onPublishResults?: () => void
  onDownloadReport?: (format: 'pdf' | 'excel') => void
  className?: string
}

export function ResultProcessing({ 
  examType,
  semester,
  academicYear,
  results = [],
  onGenerateResults,
  onPublishResults,
  onDownloadReport,
  className 
}: ResultProcessingProps) {
  const [selectedStudent, setSelectedStudent] = useState<StudentResult | null>(null)
  const [processingStatus, setProcessingStatus] = useState<'idle' | 'processing' | 'completed'>('idle')
  const [filterStatus, setFilterStatus] = useState<'all' | 'pass' | 'fail' | 'reappear'>('all')

  const filteredResults = results.filter(result => {
    if (filterStatus === 'all') return true
    return result.status === filterStatus
  })

  const statistics = {
    totalStudents: results.length,
    passed: results.filter(r => r.status === 'pass').length,
    failed: results.filter(r => r.status === 'fail').length,
    reappear: results.filter(r => r.status === 'reappear').length,
    averageSGPA: results.length > 0 ? results.reduce((acc, r) => acc + r.sgpa, 0) / results.length : 0,
    averageCGPA: results.length > 0 ? results.reduce((acc, r) => acc + r.cgpa, 0) / results.length : 0
  }

  const passPercentage = results.length > 0 ? (statistics.passed / statistics.totalStudents) * 100 : 0

  const handleGenerateResults = async () => {
    setProcessingStatus('processing')
    // Simulate processing
    setTimeout(() => {
      setProcessingStatus('completed')
      onGenerateResults?.()
    }, 3000)
  }

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+':
      case 'A': return 'bg-green-100 text-green-800'
      case 'B+':
      case 'B': return 'bg-blue-100 text-blue-800'
      case 'C+':
      case 'C': return 'bg-yellow-100 text-yellow-800'
      case 'D':
      case 'F': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pass': return 'bg-green-100 text-green-800'
      case 'fail': return 'bg-red-100 text-red-800'
      case 'reappear': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Result Processing</h2>
          <p className="text-gray-600">
            {examType === 'semester' ? `Semester ${semester}` : 'Annual'} Results - {academicYear}
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline"
            onClick={() => onDownloadReport?.('excel')}
            disabled={results.length === 0}
          >
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Button 
            variant="outline"
            onClick={() => onDownloadReport?.('pdf')}
            disabled={results.length === 0}
          >
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button 
            onClick={handleGenerateResults}
            disabled={processingStatus === 'processing'}
          >
            <Calculator className="h-4 w-4 mr-2" />
            {processingStatus === 'processing' ? 'Processing...' : 'Generate Results'}
          </Button>
        </div>
      </div>

      {/* Processing Status */}
      {processingStatus === 'processing' && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-normal">Processing Results</span>
                <span className="text-sm text-gray-500">Calculating SGPA/CGPA...</span>
              </div>
              <Progress value={66} className="w-full" />
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calculator className="h-4 w-4" />
                Computing grades and generating transcripts...
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Students</p>
                <p className="text-2xl font-medium">{statistics.totalStudents}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Pass Rate</p>
                <p className="text-2xl font-medium text-green-600">{passPercentage.toFixed(1)}%</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Avg SGPA</p>
                <p className="text-2xl font-medium">{statistics.averageSGPA.toFixed(2)}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Avg CGPA</p>
                <p className="text-2xl font-medium">{statistics.averageCGPA.toFixed(2)}</p>
              </div>
              <Award className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Results Table */}
      <Tabs defaultValue="overview" className="w-full">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="detailed">Detailed Results</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>
          <Select value={filterStatus} onValueChange={(value: any) => setFilterStatus(value)}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Students</SelectItem>
              <SelectItem value="pass">Passed</SelectItem>
              <SelectItem value="fail">Failed</SelectItem>
              <SelectItem value="reappear">Reappear</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <TabsContent value="overview" className="space-y-4">
          {filteredResults.map((result) => (
            <Card key={result.studentId} className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedStudent(result)}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div>
                      <h3 className="font-normal">{result.studentName}</h3>
                      <p className="text-sm text-gray-500">Roll: {result.rollNumber}</p>
                    </div>
                    <Badge className={getStatusColor(result.status)}>
                      {result.status.toUpperCase()}
                    </Badge>
                    <Badge className={getGradeColor(result.grade)}>
                      {result.grade}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-sm text-gray-500">SGPA</p>
                        <p className="text-lg font-medium">{result.sgpa.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">CGPA</p>
                        <p className="text-lg font-medium">{result.cgpa.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Rank</p>
                        <p className="text-lg font-medium">#{result.rank}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Credits: {result.earnedCredits}/{result.totalCredits}</span>
                    <Progress value={(result.earnedCredits / result.totalCredits) * 100} className="w-32" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="detailed">
          {/* Detailed subject-wise results */}
          <div className="space-y-4">
            {filteredResults.map((result) => (
              <Card key={result.studentId}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{result.studentName} - {result.rollNumber}</span>
                    <div className="flex gap-2">
                      <Badge className={getGradeColor(result.grade)}>{result.grade}</Badge>
                      <Badge className={getStatusColor(result.status)}>{result.status}</Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">Subject</th>
                          <th className="text-center p-2">Credits</th>
                          <th className="text-center p-2">Internal</th>
                          <th className="text-center p-2">External</th>
                          <th className="text-center p-2">Total</th>
                          <th className="text-center p-2">Grade</th>
                          <th className="text-center p-2">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {result.subjects.map((subject) => (
                          <tr key={subject.subjectCode} className="border-b">
                            <td className="p-2">
                              <div>
                                <div className="font-normal">{subject.subjectName}</div>
                                <div className="text-gray-500">{subject.subjectCode}</div>
                              </div>
                            </td>
                            <td className="text-center p-2">{subject.credits}</td>
                            <td className="text-center p-2">{subject.internalMarks}</td>
                            <td className="text-center p-2">{subject.externalMarks}</td>
                            <td className="text-center p-2">{subject.totalMarks}/{subject.maxMarks}</td>
                            <td className="text-center p-2">
                              <Badge className={getGradeColor(subject.grade)}>
                                {subject.grade}
                              </Badge>
                            </td>
                            <td className="text-center p-2">
                              <Badge className={getStatusColor(subject.status)}>
                                {subject.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics">
          {/* Analytics and charts would go here */}
          <Card>
            <CardHeader>
              <CardTitle>Result Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-normal mb-4">Grade Distribution</h4>
                  {/* Grade distribution chart would go here */}
                  <div className="space-y-2">
                    {['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F'].map(grade => {
                      const count = results.filter(r => r.grade === grade).length
                      const percentage = results.length > 0 ? (count / results.length) * 100 : 0
                      return (
                        <div key={grade} className="flex items-center justify-between">
                          <span className="text-sm">{grade}</span>
                          <div className="flex items-center gap-2">
                            <Progress value={percentage} className="w-20" />
                            <span className="text-sm w-12">{count}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
                <div>
                  <h4 className="font-normal mb-4">Performance Metrics</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Highest SGPA:</span>
                      <span className="font-medium">{Math.max(...results.map(r => r.sgpa)).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Lowest SGPA:</span>
                      <span className="font-medium">{Math.min(...results.map(r => r.sgpa)).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pass Rate:</span>
                      <span className="font-medium">{passPercentage.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Publish Results */}
      {processingStatus === 'completed' && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="font-normal">Results processed successfully</span>
              </div>
              <Button onClick={onPublishResults}>
                Publish Results
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
