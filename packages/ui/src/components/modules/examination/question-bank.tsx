'use client'

import React, { useState } from 'react'
import { Plus, Search, Filter, Edit, Trash2, Copy, BookOpen, Brain, Clock } from 'lucide-react'
import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Textarea } from '../../ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { cn } from '../../../lib/utils'

interface Question {
  id: string
  question: string
  type: 'mcq' | 'short' | 'long' | 'true_false' | 'fill_blank'
  subject: string
  topic: string
  difficulty: 'easy' | 'medium' | 'hard'
  marks: number
  options?: string[]
  correctAnswer: string | number
  explanation?: string
  tags: string[]
  createdBy: string
  createdAt: Date
  usageCount: number
}

interface QuestionBankProps {
  questions?: Question[]
  onAddQuestion?: (question: Omit<Question, 'id' | 'createdAt' | 'usageCount'>) => void
  onEditQuestion?: (id: string, question: Partial<Question>) => void
  onDeleteQuestion?: (id: string) => void
  className?: string
}

export function QuestionBank({ 
  questions = [], 
  onAddQuestion,
  onEditQuestion,
  onDeleteQuestion,
  className 
}: QuestionBankProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSubject, setFilterSubject] = useState('all')
  const [filterDifficulty, setFilterDifficulty] = useState('all')
  const [filterType, setFilterType] = useState('all')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null)

  // New question form state
  const [newQuestion, setNewQuestion] = useState({
    question: '',
    type: 'mcq' as Question['type'],
    subject: '',
    topic: '',
    difficulty: 'medium' as Question['difficulty'],
    marks: 1,
    options: ['', '', '', ''],
    correctAnswer: '',
    explanation: '',
    tags: [] as string[],
    createdBy: 'Current User'
  })

  const filteredQuestions = questions.filter(q => {
    const matchesSearch = q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         q.topic.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSubject = filterSubject === 'all' || q.subject === filterSubject
    const matchesDifficulty = filterDifficulty === 'all' || q.difficulty === filterDifficulty
    const matchesType = filterType === 'all' || q.type === filterType
    
    return matchesSearch && matchesSubject && matchesDifficulty && matchesType
  })

  const subjects = [...new Set(questions.map(q => q.subject))]

  const handleAddQuestion = () => {
    if (newQuestion.question.trim()) {
      onAddQuestion?.({
        ...newQuestion,
        tags: newQuestion.tags.filter(tag => tag.trim() !== '')
      })
      setNewQuestion({
        question: '',
        type: 'mcq',
        subject: '',
        topic: '',
        difficulty: 'medium',
        marks: 1,
        options: ['', '', '', ''],
        correctAnswer: '',
        explanation: '',
        tags: [],
        createdBy: 'Current User'
      })
      setIsAddDialogOpen(false)
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'mcq': return <BookOpen className="h-4 w-4" />
      case 'short': return <Edit className="h-4 w-4" />
      case 'long': return <Brain className="h-4 w-4" />
      case 'true_false': return <Clock className="h-4 w-4" />
      default: return <BookOpen className="h-4 w-4" />
    }
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Question Bank</h2>
          <p className="text-gray-600">Manage and organize exam questions</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Question
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Question</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-normal">Subject</label>
                  <Input
                    value={newQuestion.subject}
                    onChange={(e) => setNewQuestion(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder="Enter subject"
                  />
                </div>
                <div>
                  <label className="text-sm font-normal">Topic</label>
                  <Input
                    value={newQuestion.topic}
                    onChange={(e) => setNewQuestion(prev => ({ ...prev, topic: e.target.value }))}
                    placeholder="Enter topic"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-normal">Type</label>
                  <Select value={newQuestion.type} onValueChange={(value: Question['type']) => 
                    setNewQuestion(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mcq">Multiple Choice</SelectItem>
                      <SelectItem value="short">Short Answer</SelectItem>
                      <SelectItem value="long">Long Answer</SelectItem>
                      <SelectItem value="true_false">True/False</SelectItem>
                      <SelectItem value="fill_blank">Fill in Blank</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-normal">Difficulty</label>
                  <Select value={newQuestion.difficulty} onValueChange={(value: Question['difficulty']) => 
                    setNewQuestion(prev => ({ ...prev, difficulty: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-normal">Marks</label>
                  <Input
                    type="number"
                    value={newQuestion.marks}
                    onChange={(e) => setNewQuestion(prev => ({ ...prev, marks: parseInt(e.target.value) || 1 }))}
                    min="1"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-normal">Question</label>
                <Textarea
                  value={newQuestion.question}
                  onChange={(e) => setNewQuestion(prev => ({ ...prev, question: e.target.value }))}
                  placeholder="Enter the question"
                  rows={3}
                />
              </div>

              {newQuestion.type === 'mcq' && (
                <div>
                  <label className="text-sm font-normal">Options</label>
                  <div className="space-y-2">
                    {newQuestion.options.map((option, index) => (
                      <Input
                        key={index}
                        value={option}
                        onChange={(e) => {
                          const newOptions = [...newQuestion.options]
                          newOptions[index] = e.target.value
                          setNewQuestion(prev => ({ ...prev, options: newOptions }))
                        }}
                        placeholder={`Option ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="text-sm font-normal">Correct Answer</label>
                <Input
                  value={newQuestion.correctAnswer}
                  onChange={(e) => setNewQuestion(prev => ({ ...prev, correctAnswer: e.target.value }))}
                  placeholder="Enter correct answer"
                />
              </div>

              <div>
                <label className="text-sm font-normal">Explanation (Optional)</label>
                <Textarea
                  value={newQuestion.explanation}
                  onChange={(e) => setNewQuestion(prev => ({ ...prev, explanation: e.target.value }))}
                  placeholder="Explain the correct answer"
                  rows={2}
                />
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddQuestion}>
                  Add Question
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search questions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterSubject} onValueChange={setFilterSubject}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Subject" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                {subjects.map(subject => (
                  <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterDifficulty} onValueChange={setFilterDifficulty}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="mcq">Multiple Choice</SelectItem>
                <SelectItem value="short">Short Answer</SelectItem>
                <SelectItem value="long">Long Answer</SelectItem>
                <SelectItem value="true_false">True/False</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.map((question) => (
          <Card key={question.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {getTypeIcon(question.type)}
                    <Badge className={getDifficultyColor(question.difficulty)}>
                      {question.difficulty}
                    </Badge>
                    <Badge variant="outline">{question.marks} marks</Badge>
                    <span className="text-sm text-gray-500">{question.subject} • {question.topic}</span>
                  </div>
                  <p className="text-gray-900 mb-2">{question.question}</p>
                  {question.type === 'mcq' && question.options && (
                    <div className="grid grid-cols-2 gap-2 mb-2">
                      {question.options.map((option, index) => (
                        <div key={index} className="text-sm text-gray-600 flex items-center">
                          <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs mr-2">
                            {String.fromCharCode(65 + index)}
                          </span>
                          {option}
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>Used {question.usageCount} times</span>
                    <span>By {question.createdBy}</span>
                    <span>{question.createdAt.toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button size="sm" variant="outline">
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setEditingQuestion(question)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => onDeleteQuestion?.(question.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredQuestions.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">No questions found</h3>
            <p className="text-gray-500">Try adjusting your search or filters, or add a new question.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
