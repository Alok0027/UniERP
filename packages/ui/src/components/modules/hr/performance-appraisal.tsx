'use client'

import React, { useState } from 'react'
import { Star, Target, TrendingUp, Calendar, User, Award, FileText, Plus } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Textarea } from '../../ui/textarea'
import { Progress } from '../../ui/progress'
import { cn } from '../../../lib/utils'

interface Goal {
  id: string
  title: string
  description: string
  category: 'teaching' | 'research' | 'service' | 'professional_development'
  targetDate: Date
  status: 'not_started' | 'in_progress' | 'completed' | 'overdue'
  progress: number
  weightage: number
}

interface AppraisalCycle {
  id: string
  name: string
  startDate: Date
  endDate: Date
  status: 'upcoming' | 'active' | 'completed'
  participants: number
}

interface PerformanceReview {
  id: string
  employeeId: string
  employeeName: string
  reviewerId: string
  reviewerName: string
  cycleId: string
  cycleName: string
  goals: Goal[]
  selfRating: number
  supervisorRating: number
  finalRating: number
  strengths: string[]
  areasForImprovement: string[]
  feedback: string
  developmentPlan: string
  status: 'pending' | 'self_completed' | 'supervisor_review' | 'completed'
  submittedDate?: Date
  reviewedDate?: Date
}

interface PerformanceAppraisalProps {
  reviews?: PerformanceReview[]
  cycles?: AppraisalCycle[]
  onCreateReview?: (review: Omit<PerformanceReview, 'id'>) => void
  onUpdateReview?: (reviewId: string, updates: Partial<PerformanceReview>) => void
  onSubmitSelfReview?: (reviewId: string) => void
  className?: string
}

export function PerformanceAppraisal({ 
  reviews = [],
  cycles = [],
  onCreateReview,
  onUpdateReview,
  onSubmitSelfReview,
  className 
}: PerformanceAppraisalProps) {
  const [selectedCycle, setSelectedCycle] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedReview, setSelectedReview] = useState<PerformanceReview | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)

  // Mock data if none provided
  const mockCycles: AppraisalCycle[] = [
    {
      id: '1',
      name: 'Annual Review 2024',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-12-31'),
      status: 'active',
      participants: 45
    },
    {
      id: '2',
      name: 'Mid-Year Review 2024',
      startDate: new Date('2024-06-01'),
      endDate: new Date('2024-06-30'),
      status: 'completed',
      participants: 42
    }
  ]

  const mockReviews: PerformanceReview[] = [
    {
      id: '1',
      employeeId: 'EMP001',
      employeeName: 'Dr. Rajesh Kumar',
      reviewerId: 'EMP100',
      reviewerName: 'Dr. Priya Sharma',
      cycleId: '1',
      cycleName: 'Annual Review 2024',
      goals: [
        {
          id: '1',
          title: 'Complete Advanced Database Course',
          description: 'Develop and deliver a new course on advanced database systems',
          category: 'teaching',
          targetDate: new Date('2024-12-15'),
          status: 'in_progress',
          progress: 75,
          weightage: 30
        },
        {
          id: '2',
          title: 'Publish Research Paper',
          description: 'Submit research paper to IEEE conference',
          category: 'research',
          targetDate: new Date('2024-11-30'),
          status: 'completed',
          progress: 100,
          weightage: 40
        },
        {
          id: '3',
          title: 'Student Mentoring Program',
          description: 'Mentor 10 students in their final year projects',
          category: 'service',
          targetDate: new Date('2024-12-31'),
          status: 'in_progress',
          progress: 60,
          weightage: 20
        }
      ],
      selfRating: 4.2,
      supervisorRating: 4.0,
      finalRating: 4.1,
      strengths: ['Excellent research skills', 'Strong student engagement', 'Innovative teaching methods'],
      areasForImprovement: ['Time management', 'Administrative tasks completion'],
      feedback: 'Dr. Kumar has shown excellent performance in research and teaching. His innovative approach to database courses has received positive feedback from students.',
      developmentPlan: 'Focus on improving administrative efficiency and consider leadership training for department coordination.',
      status: 'supervisor_review',
      submittedDate: new Date('2024-10-15')
    }
  ]

  const cycleData = cycles.length > 0 ? cycles : mockCycles
  const reviewData = reviews.length > 0 ? reviews : mockReviews

  const filteredReviews = reviewData.filter(review => {
    const matchesCycle = selectedCycle === 'all' || review.cycleId === selectedCycle
    const matchesStatus = filterStatus === 'all' || review.status === filterStatus
    return matchesCycle && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-gray-100 text-gray-800'
      case 'self_completed': return 'bg-blue-100 text-blue-800'
      case 'supervisor_review': return 'bg-yellow-100 text-yellow-800'
      case 'completed': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getGoalStatusColor = (status: string) => {
    switch (status) {
      case 'not_started': return 'bg-gray-100 text-gray-800'
      case 'in_progress': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'overdue': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'teaching': return '📚'
      case 'research': return '🔬'
      case 'service': return '🤝'
      case 'professional_development': return '📈'
      default: return '📋'
    }
  }

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return 'text-green-600'
    if (rating >= 3.5) return 'text-blue-600'
    if (rating >= 2.5) return 'text-yellow-600'
    return 'text-red-600'
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  const statistics = {
    totalReviews: reviewData.length,
    completedReviews: reviewData.filter(r => r.status === 'completed').length,
    pendingReviews: reviewData.filter(r => r.status === 'pending' || r.status === 'self_completed').length,
    avgRating: reviewData.filter(r => r.finalRating > 0).reduce((acc, r) => acc + r.finalRating, 0) / 
               reviewData.filter(r => r.finalRating > 0).length || 0
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Performance Appraisal</h2>
          <p className="text-gray-600">Manage employee performance reviews and goal tracking</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                New Review
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Performance Review</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-normal">Employee</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select employee" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emp1">Dr. Rajesh Kumar</SelectItem>
                        <SelectItem value="emp2">Ms. Priya Sharma</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-normal">Review Cycle</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select cycle" />
                      </SelectTrigger>
                      <SelectContent>
                        {cycleData.map(cycle => (
                          <SelectItem key={cycle.id} value={cycle.id}>{cycle.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => setIsCreateDialogOpen(false)}>
                    Create Review
                  </Button>
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button>
            <Calendar className="h-4 w-4 mr-2" />
            New Cycle
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Reviews</p>
                <p className="text-2xl font-medium">{statistics.totalReviews}</p>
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
                <p className="text-2xl font-medium text-green-600">{statistics.completedReviews}</p>
              </div>
              <Award className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Pending</p>
                <p className="text-2xl font-medium text-yellow-600">{statistics.pendingReviews}</p>
              </div>
              <Calendar className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Avg Rating</p>
                <p className={`text-2xl font-medium ${getRatingColor(statistics.avgRating)}`}>
                  {statistics.avgRating.toFixed(1)}
                </p>
              </div>
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <Select value={selectedCycle} onValueChange={setSelectedCycle}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cycles</SelectItem>
                {cycleData.map(cycle => (
                  <SelectItem key={cycle.id} value={cycle.id}>{cycle.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="self_completed">Self Completed</SelectItem>
                <SelectItem value="supervisor_review">Under Review</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <Card key={review.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div>
                      <h3 className="font-semibold">{review.employeeName}</h3>
                      <p className="text-sm text-gray-600">{review.cycleName}</p>
                      <p className="text-sm text-gray-600">Reviewer: {review.reviewerName}</p>
                    </div>
                    <Badge className={getStatusColor(review.status)}>
                      {review.status.replace('_', ' ')}
                    </Badge>
                  </div>

                  {/* Ratings */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Self Rating</p>
                      <div className="flex items-center gap-2">
                        <div className="flex">{renderStars(review.selfRating)}</div>
                        <span className="text-sm font-normal">{review.selfRating.toFixed(1)}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Supervisor Rating</p>
                      <div className="flex items-center gap-2">
                        <div className="flex">{renderStars(review.supervisorRating)}</div>
                        <span className="text-sm font-normal">{review.supervisorRating.toFixed(1)}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Final Rating</p>
                      <div className="flex items-center gap-2">
                        <div className="flex">{renderStars(review.finalRating)}</div>
                        <span className={`text-sm font-medium ${getRatingColor(review.finalRating)}`}>
                          {review.finalRating.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Goals Progress */}
                  <div className="mb-4">
                    <h4 className="font-normal text-sm mb-2">Goals Progress</h4>
                    <div className="space-y-2">
                      {review.goals.slice(0, 3).map((goal) => (
                        <div key={goal.id} className="flex items-center gap-3">
                          <span className="text-lg">{getCategoryIcon(goal.category)}</span>
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-sm font-normal">{goal.title}</span>
                              <div className="flex items-center gap-2">
                                <Badge className={getGoalStatusColor(goal.status)} variant="outline">
                                  {goal.status.replace('_', ' ')}
                                </Badge>
                                <span className="text-sm text-gray-600">{goal.progress}%</span>
                              </div>
                            </div>
                            <Progress value={goal.progress} className="h-2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Key Highlights */}
                  {review.strengths.length > 0 && (
                    <div className="mb-3">
                      <h4 className="font-normal text-sm mb-1 text-green-700">Strengths</h4>
                      <div className="flex flex-wrap gap-1">
                        {review.strengths.slice(0, 3).map((strength, index) => (
                          <Badge key={index} className="bg-green-100 text-green-800" variant="outline">
                            {strength}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2 ml-4">
                  {review.status === 'pending' && (
                    <Button size="sm" onClick={() => onSubmitSelfReview?.(review.id)}>
                      Start Review
                    </Button>
                  )}
                  <Button size="sm" variant="outline" onClick={() => setSelectedReview(review)}>
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active Cycles */}
      <Card>
        <CardHeader>
          <CardTitle>Review Cycles</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {cycleData.map((cycle) => (
              <div key={cycle.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-normal">{cycle.name}</h4>
                  <p className="text-sm text-gray-600">
                    {cycle.startDate.toLocaleDateString()} - {cycle.endDate.toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-600">{cycle.participants} participants</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={cycle.status === 'active' ? 'bg-green-100 text-green-800' : 
                                   cycle.status === 'completed' ? 'bg-gray-100 text-gray-800' : 
                                   'bg-blue-100 text-blue-800'}>
                    {cycle.status}
                  </Badge>
                  <Button size="sm" variant="outline">
                    Manage
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Review Modal */}
      {selectedReview && (
        <Dialog open={!!selectedReview} onOpenChange={() => setSelectedReview(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Performance Review - {selectedReview.employeeName}</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              {/* Goals Detail */}
              <div>
                <h3 className="font-semibold mb-3">Goals & Objectives</h3>
                <div className="space-y-4">
                  {selectedReview.goals.map((goal) => (
                    <div key={goal.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{getCategoryIcon(goal.category)}</span>
                          <h4 className="font-normal">{goal.title}</h4>
                        </div>
                        <Badge className={getGoalStatusColor(goal.status)}>
                          {goal.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{goal.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <span className="text-sm">Progress: {goal.progress}%</span>
                          <span className="text-sm">Weight: {goal.weightage}%</span>
                          <span className="text-sm">Due: {goal.targetDate.toLocaleDateString()}</span>
                        </div>
                        <Progress value={goal.progress} className="w-32 h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feedback */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">Strengths</h3>
                  <div className="space-y-2">
                    {selectedReview.strengths.map((strength, index) => (
                      <div key={index} className="p-2 bg-green-50 rounded text-sm">
                        {strength}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">Areas for Improvement</h3>
                  <div className="space-y-2">
                    {selectedReview.areasForImprovement.map((area, index) => (
                      <div key={index} className="p-2 bg-yellow-50 rounded text-sm">
                        {area}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Detailed Feedback */}
              <div>
                <h3 className="font-semibold mb-3">Supervisor Feedback</h3>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm">{selectedReview.feedback}</p>
                </div>
              </div>

              {/* Development Plan */}
              <div>
                <h3 className="font-semibold mb-3">Development Plan</h3>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm">{selectedReview.developmentPlan}</p>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
