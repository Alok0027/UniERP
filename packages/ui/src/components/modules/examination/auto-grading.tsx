'use client'

import React, { useState } from 'react'
import { CheckCircle, XCircle, Clock, Brain, FileText, BarChart3, Award } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Progress } from '../../ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { cn } from '../../../lib/utils'

interface Answer {
  questionId: string
  studentAnswer: string
  correctAnswer: string
  marks: number
  maxMarks: number
  isCorrect: boolean
  confidence: number
  feedback?: string
}

interface GradingResult {
  studentId: string
  studentName: string
  examId: string
  totalMarks: number
  maxMarks: number
  percentage: number
  grade: string
  answers: Answer[]
  gradingTime: number
  status: 'completed' | 'in_progress' | 'failed'
}

interface AutoGradingProps {
  examId: string
  submissions?: GradingResult[]
  onStartGrading?: (examId: string) => void
  onReviewAnswer?: (studentId: string, questionId: string) => void
  className?: string
}

export function AutoGrading({ 
  examId, 
  submissions = [], 
  onStartGrading,
  onReviewAnswer,
  className 
}: AutoGradingProps) {
  const [selectedSubmission, setSelectedSubmission] = useState<GradingResult | null>(null)
  const [gradingInProgress, setGradingInProgress] = useState(false)
  const [gradingProgress, setGradingProgress] = useState(0)

  const handleStartGrading = async () => {
    setGradingInProgress(true)
    setGradingProgress(0)
    
    // Simulate grading progress
    const interval = setInterval(() => {
      setGradingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setGradingInProgress(false)
          return 100
        }
        return prev + 10
      })
    }, 500)
    
    onStartGrading?.(examId)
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

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600'
    if (confidence >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const gradingStats = {
    totalSubmissions: submissions.length,
    completed: submissions.filter(s => s.status === 'completed').length,
    inProgress: submissions.filter(s => s.status === 'in_progress').length,
    failed: submissions.filter(s => s.status === 'failed').length,
    averageScore: submissions.length > 0 
      ? submissions.reduce((acc, s) => acc + s.percentage, 0) / submissions.length 
      : 0
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Auto Grading System</h2>
          <p className="text-gray-600">AI-powered automatic grading and evaluation</p>
        </div>
        <Button 
          onClick={handleStartGrading}
          disabled={gradingInProgress}
        >
          <Brain className="h-4 w-4 mr-2" />
          {gradingInProgress ? 'Grading...' : 'Start Auto Grading'}
        </Button>
      </div>

      {/* Grading Progress */}
      {gradingInProgress && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-normal">Grading Progress</span>
                <span className="text-sm text-gray-500">{gradingProgress}%</span>
              </div>
              <Progress value={gradingProgress} className="w-full" />
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                Processing submissions with AI models...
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
                <p className="text-sm font-normal text-gray-600">Total Submissions</p>
                <p className="text-2xl font-medium">{gradingStats.totalSubmissions}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Completed</p>
                <p className="text-2xl font-medium text-green-600">{gradingStats.completed}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">In Progress</p>
                <p className="text-2xl font-medium text-yellow-600">{gradingStats.inProgress}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Average Score</p>
                <p className="text-2xl font-medium">{gradingStats.averageScore.toFixed(1)}%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Submissions List */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Submissions</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="review">Needs Review</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {submissions.map((submission) => (
            <Card key={submission.studentId} className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedSubmission(submission)}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div>
                      <h3 className="font-normal">{submission.studentName}</h3>
                      <p className="text-sm text-gray-500">ID: {submission.studentId}</p>
                    </div>
                    <Badge className={getGradeColor(submission.grade)}>
                      {submission.grade}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-medium">
                      {submission.totalMarks}/{submission.maxMarks}
                    </div>
                    <div className="text-sm text-gray-500">
                      {submission.percentage.toFixed(1)}%
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>Graded in {submission.gradingTime}s</span>
                    <Badge variant={submission.status === 'completed' ? 'default' : 'secondary'}>
                      {submission.status}
                    </Badge>
                  </div>
                  <Progress value={submission.percentage} className="w-32" />
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="completed">
          {/* Similar structure for completed submissions */}
        </TabsContent>

        <TabsContent value="review">
          {/* Similar structure for submissions needing review */}
        </TabsContent>
      </Tabs>

      {/* Detailed View Modal */}
      {selectedSubmission && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Detailed Review: {selectedSubmission.studentName}</span>
              <Button variant="outline" onClick={() => setSelectedSubmission(null)}>
                Close
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {selectedSubmission.answers.map((answer, index) => (
                <div key={answer.questionId} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-normal">Question {index + 1}</span>
                      <Badge variant={answer.isCorrect ? 'default' : 'destructive'}>
                        {answer.marks}/{answer.maxMarks} marks
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn("text-sm font-normal", getConfidenceColor(answer.confidence))}>
                        {answer.confidence}% confidence
                      </span>
                      {answer.isCorrect ? 
                        <CheckCircle className="h-5 w-5 text-green-600" /> : 
                        <XCircle className="h-5 w-5 text-red-600" />
                      }
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-normal text-gray-700">Student Answer:</p>
                      <p className="text-gray-600 bg-gray-50 p-2 rounded">{answer.studentAnswer}</p>
                    </div>
                    <div>
                      <p className="font-normal text-gray-700">Correct Answer:</p>
                      <p className="text-gray-600 bg-green-50 p-2 rounded">{answer.correctAnswer}</p>
                    </div>
                  </div>
                  
                  {answer.feedback && (
                    <div className="mt-2">
                      <p className="font-normal text-gray-700">AI Feedback:</p>
                      <p className="text-gray-600 bg-blue-50 p-2 rounded text-sm">{answer.feedback}</p>
                    </div>
                  )}
                  
                  <div className="mt-2 flex justify-end">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => onReviewAnswer?.(selectedSubmission.studentId, answer.questionId)}
                    >
                      Manual Review
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
