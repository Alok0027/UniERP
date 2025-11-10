'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { FileText, Plus, Search, Edit, Trash2, Eye, Calendar, Users, Clock, Award } from 'lucide-react'

interface Exam {
  id: string
  title: string
  subject: string
  course: string
  semester: string
  examType: 'midterm' | 'final' | 'quiz' | 'assignment'
  date: string
  startTime: string
  duration: number
  maxMarks: number
  totalQuestions: number
  passingMarks: number
  status: 'draft' | 'scheduled' | 'ongoing' | 'completed' | 'cancelled'
  enrolledStudents: number
  submittedStudents: number
  venue?: string
  instructions?: string
}

export default function ExaminationManagementPage() {
  const [exams, setExams] = useState<Exam[]>([])
  const [filteredExams, setFilteredExams] = useState<Exam[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockExams: Exam[] = [
      {
        id: '1',
        title: 'Data Structures Mid-term',
        subject: 'Data Structures',
        course: 'Computer Science',
        semester: '3rd',
        examType: 'midterm',
        date: '2024-03-20',
        startTime: '10:00',
        duration: 120,
        maxMarks: 100,
        totalQuestions: 50,
        passingMarks: 40,
        status: 'scheduled',
        enrolledStudents: 45,
        submittedStudents: 0,
        venue: 'CS Lab 1',
        instructions: 'No external materials allowed. Calculator permitted.'
      },
      {
        id: '2',
        title: 'Database Systems Final',
        subject: 'Database Systems',
        course: 'Computer Science',
        semester: '4th',
        examType: 'final',
        date: '2024-04-15',
        startTime: '09:00',
        duration: 180,
        maxMarks: 150,
        totalQuestions: 75,
        passingMarks: 60,
        status: 'draft',
        enrolledStudents: 42,
        submittedStudents: 0,
        venue: 'Main Hall',
        instructions: 'Comprehensive exam covering all topics.'
      },
      {
        id: '3',
        title: 'Programming Quiz 1',
        subject: 'Programming Fundamentals',
        course: 'Computer Science',
        semester: '1st',
        examType: 'quiz',
        date: '2024-03-10',
        startTime: '14:00',
        duration: 60,
        maxMarks: 50,
        totalQuestions: 25,
        passingMarks: 20,
        status: 'completed',
        enrolledStudents: 60,
        submittedStudents: 58,
        venue: 'CS Lab 2'
      }
    ]

    setTimeout(() => {
      setExams(mockExams)
      setFilteredExams(mockExams)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = exams.filter(exam => {
      const matchesSearch = 
        exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exam.subject.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesCourse = selectedCourse === 'all' || exam.course === selectedCourse
      const matchesStatus = selectedStatus === 'all' || exam.status === selectedStatus

      return matchesSearch && matchesCourse && matchesStatus
    })

    setFilteredExams(filtered)
  }, [searchTerm, selectedCourse, selectedStatus, exams])

  const handleAddExam = (examData: Partial<Exam>) => {
    const newExam: Exam = {
      id: Date.now().toString(),
      title: examData.title || '',
      subject: examData.subject || '',
      course: examData.course || '',
      semester: examData.semester || '',
      examType: examData.examType || 'quiz',
      date: examData.date || '',
      startTime: examData.startTime || '',
      duration: examData.duration || 60,
      maxMarks: examData.maxMarks || 100,
      totalQuestions: examData.totalQuestions || 50,
      passingMarks: examData.passingMarks || 40,
      status: 'draft',
      enrolledStudents: 45,
      submittedStudents: 0,
      venue: examData.venue || '',
      instructions: examData.instructions || ''
    }

    setExams([...exams, newExam])
    setShowAddModal(false)
  }

  const handleEditExam = (examData: Partial<Exam>) => {
    if (!selectedExam) return

    const updatedExams = exams.map(exam =>
      exam.id === selectedExam.id
        ? { ...exam, ...examData }
        : exam
    )

    setExams(updatedExams)
    setShowEditModal(false)
    setSelectedExam(null)
  }

  const handleDeleteExam = (examId: string) => {
    if (confirm('Are you sure you want to delete this exam?')) {
      setExams(exams.filter(exam => exam.id !== examId))
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'text-blue-600 bg-blue-100'
      case 'ongoing': return 'text-green-600 bg-green-100'
      case 'completed': return 'text-gray-600 bg-gray-100'
      case 'draft': return 'text-yellow-600 bg-yellow-100'
      case 'cancelled': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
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
              <FileText className="h-6 w-6 mr-2 text-blue-600" />
              Examination Management
            </h1>
            <p className="text-gray-600 mt-1">Create and manage examinations and assessments</p>
          </div>
          <Button 
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Exam
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search exams by title or subject..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Courses</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
            <option value="Electronics Engineering">Electronics Engineering</option>
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="draft">Draft</option>
            <option value="scheduled">Scheduled</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 py-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Exams</p>
                  <p className="text-2xl font-medium text-gray-900">{exams.length}</p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Scheduled</p>
                  <p className="text-2xl font-medium text-blue-600">{exams.filter(e => e.status === 'scheduled').length}</p>
                </div>
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-medium text-green-600">{exams.filter(e => e.status === 'completed').length}</p>
                </div>
                <Award className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Students</p>
                  <p className="text-2xl font-medium text-purple-600">{exams.reduce((sum, e) => sum + e.enrolledStudents, 0)}</p>
                </div>
                <Users className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Exams Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredExams.map((exam) => (
            <Card key={exam.id} className="border-gray-200 hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg text-gray-900 mb-1">{exam.title}</CardTitle>
                    <p className="text-sm text-gray-600">{exam.subject} • {exam.semester} Semester</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-normal ${getStatusColor(exam.status)}`}>
                    {exam.status.charAt(0).toUpperCase() + exam.status.slice(1)}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      Date:
                    </span>
                    <span className="font-normal text-gray-900">
                      {new Date(exam.date).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      Time:
                    </span>
                    <span className="font-normal text-gray-900">{exam.startTime} ({exam.duration}min)</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Max Marks:</span>
                    <span className="font-normal text-gray-900">{exam.maxMarks}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Questions:</span>
                    <span className="font-normal text-gray-900">{exam.totalQuestions}</span>
                  </div>
                  {exam.venue && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Venue:</span>
                      <span className="font-normal text-gray-900">{exam.venue}</span>
                    </div>
                  )}
                </div>

                {exam.status === 'completed' && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                      <span>Submission Rate</span>
                      <span>{Math.round((exam.submittedStudents / exam.enrolledStudents) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(exam.submittedStudents / exam.enrolledStudents) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedExam(exam)
                      setShowEditModal(true)
                    }}
                    className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteExam(exam.id)}
                    className="border-red-300 text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredExams.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">No exams found</h3>
            <p className="text-gray-600 mb-4">Create your first exam to get started.</p>
            <Button 
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Exam
            </Button>
          </div>
        )}
      </div>

      {/* Add Exam Modal */}
      {showAddModal && (
        <ExamModal
          title="Create New Exam"
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddExam}
        />
      )}

      {/* Edit Exam Modal */}
      {showEditModal && selectedExam && (
        <ExamModal
          title="Edit Exam"
          exam={selectedExam}
          onClose={() => {
            setShowEditModal(false)
            setSelectedExam(null)
          }}
          onSubmit={handleEditExam}
        />
      )}
    </div>
  )
}

// Exam Modal Component
function ExamModal({ 
  title, 
  exam, 
  onClose, 
  onSubmit 
}: { 
  title: string
  exam?: Exam
  onClose: () => void
  onSubmit: (data: Partial<Exam>) => void
}) {
  const [formData, setFormData] = useState({
    title: exam?.title || '',
    subject: exam?.subject || '',
    course: exam?.course || '',
    semester: exam?.semester || '',
    examType: exam?.examType || 'quiz',
    date: exam?.date || '',
    startTime: exam?.startTime || '',
    duration: exam?.duration || 60,
    maxMarks: exam?.maxMarks || 100,
    totalQuestions: exam?.totalQuestions || 50,
    passingMarks: exam?.passingMarks || 40,
    venue: exam?.venue || '',
    instructions: exam?.instructions || ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-medium text-gray-900 mb-4">{title}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Exam Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Subject</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Course</label>
              <select
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select Course</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Electronics Engineering">Electronics Engineering</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Semester</label>
              <select
                value={formData.semester}
                onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select Semester</option>
                <option value="1st">1st Semester</option>
                <option value="2nd">2nd Semester</option>
                <option value="3rd">3rd Semester</option>
                <option value="4th">4th Semester</option>
                <option value="5th">5th Semester</option>
                <option value="6th">6th Semester</option>
                <option value="7th">7th Semester</option>
                <option value="8th">8th Semester</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Exam Type</label>
              <select
                value={formData.examType}
                onChange={(e) => setFormData({ ...formData, examType: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="quiz">Quiz</option>
                <option value="midterm">Mid-term</option>
                <option value="final">Final Exam</option>
                <option value="assignment">Assignment</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Date</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Start Time</label>
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Duration (min)</label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Max Marks</label>
              <input
                type="number"
                value={formData.maxMarks}
                onChange={(e) => setFormData({ ...formData, maxMarks: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Questions</label>
              <input
                type="number"
                value={formData.totalQuestions}
                onChange={(e) => setFormData({ ...formData, totalQuestions: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Venue</label>
            <input
              type="text"
              value={formData.venue}
              onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Instructions</label>
            <textarea
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
          </div>
          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            >
              {exam ? 'Update' : 'Create'} Exam
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
