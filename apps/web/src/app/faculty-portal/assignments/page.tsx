'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { BookOpen, Plus, Search, Edit, Trash2, Eye, Calendar, Users, FileText, Clock } from 'lucide-react'

interface Assignment {
  id: string
  title: string
  description: string
  subject: string
  course: string
  semester: string
  dueDate: string
  maxMarks: number
  status: 'draft' | 'published' | 'closed'
  submissions: number
  totalStudents: number
  createdDate: string
  attachments?: string[]
}

export default function AssignmentsManagementPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [filteredAssignments, setFilteredAssignments] = useState<Assignment[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null)
  const [loading, setLoading] = useState(true)

  // Mock data
  useEffect(() => {
    const mockAssignments: Assignment[] = [
      {
        id: '1',
        title: 'Data Structures Implementation',
        description: 'Implement basic data structures including Stack, Queue, and Linked List in C++',
        subject: 'Data Structures',
        course: 'Computer Science',
        semester: '3rd',
        dueDate: '2024-03-15',
        maxMarks: 100,
        status: 'published',
        submissions: 35,
        totalStudents: 45,
        createdDate: '2024-02-15',
        attachments: ['assignment_template.pdf', 'sample_code.cpp']
      },
      {
        id: '2',
        title: 'Database Design Project',
        description: 'Design and implement a complete database system for a library management system',
        subject: 'Database Systems',
        course: 'Computer Science',
        semester: '4th',
        dueDate: '2024-03-20',
        maxMarks: 150,
        status: 'published',
        submissions: 28,
        totalStudents: 42,
        createdDate: '2024-02-20',
        attachments: ['requirements.pdf']
      },
      {
        id: '3',
        title: 'Network Protocol Analysis',
        description: 'Analyze different network protocols and create a comparative study',
        subject: 'Computer Networks',
        course: 'Computer Science',
        semester: '5th',
        dueDate: '2024-03-25',
        maxMarks: 80,
        status: 'draft',
        submissions: 0,
        totalStudents: 38,
        createdDate: '2024-02-25'
      },
      {
        id: '4',
        title: 'Software Testing Report',
        description: 'Create comprehensive test cases and execute testing for a given software application',
        subject: 'Software Engineering',
        course: 'Computer Science',
        semester: '6th',
        dueDate: '2024-02-28',
        maxMarks: 120,
        status: 'closed',
        submissions: 40,
        totalStudents: 40,
        createdDate: '2024-01-28'
      }
    ]

    setTimeout(() => {
      setAssignments(mockAssignments)
      setFilteredAssignments(mockAssignments)
      setLoading(false)
    }, 1000)
  }, [])

  // Filter assignments
  useEffect(() => {
    let filtered = assignments.filter(assignment => {
      const matchesSearch = 
        assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        assignment.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        assignment.subject.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesSubject = selectedSubject === 'all' || assignment.subject === selectedSubject
      const matchesStatus = selectedStatus === 'all' || assignment.status === selectedStatus

      return matchesSearch && matchesSubject && matchesStatus
    })

    setFilteredAssignments(filtered)
  }, [searchTerm, selectedSubject, selectedStatus, assignments])

  const handleAddAssignment = (assignmentData: Partial<Assignment>) => {
    const newAssignment: Assignment = {
      id: Date.now().toString(),
      title: assignmentData.title || '',
      description: assignmentData.description || '',
      subject: assignmentData.subject || '',
      course: assignmentData.course || '',
      semester: assignmentData.semester || '',
      dueDate: assignmentData.dueDate || '',
      maxMarks: assignmentData.maxMarks || 100,
      status: 'draft',
      submissions: 0,
      totalStudents: 45, // Mock value
      createdDate: new Date().toISOString().split('T')[0],
      attachments: []
    }

    setAssignments([...assignments, newAssignment])
    setShowAddModal(false)
  }

  const handleEditAssignment = (assignmentData: Partial<Assignment>) => {
    if (!selectedAssignment) return

    const updatedAssignments = assignments.map(assignment =>
      assignment.id === selectedAssignment.id
        ? { ...assignment, ...assignmentData }
        : assignment
    )

    setAssignments(updatedAssignments)
    setShowEditModal(false)
    setSelectedAssignment(null)
  }

  const handleDeleteAssignment = (assignmentId: string) => {
    if (confirm('Are you sure you want to delete this assignment?')) {
      setAssignments(assignments.filter(assignment => assignment.id !== assignmentId))
    }
  }

  const handlePublishAssignment = (assignmentId: string) => {
    const updatedAssignments = assignments.map(assignment =>
      assignment.id === assignmentId
        ? { ...assignment, status: 'published' as const }
        : assignment
    )
    setAssignments(updatedAssignments)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'text-green-600 bg-green-100'
      case 'draft': return 'text-yellow-600 bg-yellow-100'
      case 'closed': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getDueDateColor = (dueDate: string) => {
    const today = new Date()
    const due = new Date(dueDate)
    const diffDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 3600 * 24))
    
    if (diffDays < 0) return 'text-red-600'
    if (diffDays <= 3) return 'text-orange-600'
    return 'text-gray-600'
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
              <BookOpen className="h-6 w-6 mr-2 text-blue-600" />
              Assignment Management
            </h1>
            <p className="text-gray-600 mt-1">Create and manage assignments for your courses</p>
          </div>
          <Button 
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Assignment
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
                placeholder="Search assignments by title, description, or subject..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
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
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="closed">Closed</option>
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
                  <p className="text-sm text-gray-600">Total Assignments</p>
                  <p className="text-2xl font-medium text-gray-900">{assignments.length}</p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Published</p>
                  <p className="text-2xl font-medium text-green-600">{assignments.filter(a => a.status === 'published').length}</p>
                </div>
                <Eye className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Draft</p>
                  <p className="text-2xl font-medium text-yellow-600">{assignments.filter(a => a.status === 'draft').length}</p>
                </div>
                <Edit className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg Submissions</p>
                  <p className="text-2xl font-medium text-purple-600">
                    {Math.round(assignments.reduce((sum, a) => sum + (a.submissions / a.totalStudents * 100), 0) / assignments.length)}%
                  </p>
                </div>
                <Users className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Assignments Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredAssignments.map((assignment) => (
            <Card key={assignment.id} className="border-gray-200 hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg text-gray-900 mb-1">{assignment.title}</CardTitle>
                    <p className="text-sm text-gray-600">{assignment.subject} • {assignment.semester} Semester</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-normal ${getStatusColor(assignment.status)}`}>
                    {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{assignment.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Due Date:</span>
                    <span className={`font-normal ${getDueDateColor(assignment.dueDate)}`}>
                      {new Date(assignment.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Max Marks:</span>
                    <span className="font-normal text-gray-900">{assignment.maxMarks}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Submissions:</span>
                    <span className="font-normal text-gray-900">
                      {assignment.submissions}/{assignment.totalStudents}
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                    <span>Submission Progress</span>
                    <span>{Math.round((assignment.submissions / assignment.totalStudents) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(assignment.submissions / assignment.totalStudents) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  {assignment.status === 'draft' && (
                    <Button
                      size="sm"
                      onClick={() => handlePublishAssignment(assignment.id)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      Publish
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedAssignment(assignment)
                      setShowEditModal(true)
                    }}
                    className="border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteAssignment(assignment.id)}
                    className="border-red-300 text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAssignments.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">No assignments found</h3>
            <p className="text-gray-600 mb-4">Create your first assignment to get started.</p>
            <Button 
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Assignment
            </Button>
          </div>
        )}
      </div>

      {/* Add Assignment Modal */}
      {showAddModal && (
        <AssignmentModal
          title="Create New Assignment"
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddAssignment}
        />
      )}

      {/* Edit Assignment Modal */}
      {showEditModal && selectedAssignment && (
        <AssignmentModal
          title="Edit Assignment"
          assignment={selectedAssignment}
          onClose={() => {
            setShowEditModal(false)
            setSelectedAssignment(null)
          }}
          onSubmit={handleEditAssignment}
        />
      )}
    </div>
  )
}

// Assignment Modal Component
function AssignmentModal({ 
  title, 
  assignment, 
  onClose, 
  onSubmit 
}: { 
  title: string
  assignment?: Assignment
  onClose: () => void
  onSubmit: (data: Partial<Assignment>) => void
}) {
  const [formData, setFormData] = useState({
    title: assignment?.title || '',
    description: assignment?.description || '',
    subject: assignment?.subject || '',
    course: assignment?.course || '',
    semester: assignment?.semester || '',
    dueDate: assignment?.dueDate || '',
    maxMarks: assignment?.maxMarks || 100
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
            <label className="block text-sm font-normal text-gray-700 mb-1">Assignment Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Enter assignment title"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={4}
              placeholder="Enter assignment description and requirements"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Subject</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select Subject</option>
                <option value="Data Structures">Data Structures</option>
                <option value="Database Systems">Database Systems</option>
                <option value="Computer Networks">Computer Networks</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Operating Systems">Operating Systems</option>
              </select>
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
                <option value="Information Technology">Information Technology</option>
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
              <label className="block text-sm font-normal text-gray-700 mb-1">Maximum Marks</label>
              <input
                type="number"
                value={formData.maxMarks}
                onChange={(e) => setFormData({ ...formData, maxMarks: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                min="1"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Due Date</label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              min={new Date().toISOString().split('T')[0]}
              required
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
              {assignment ? 'Update' : 'Create'} Assignment
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
