'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { BookOpen, Plus, Search, Edit, Trash2, Calendar, Users, Award, Clock } from 'lucide-react'

interface Course {
  id: string
  name: string
  code: string
  credits: number
  semester: string
  department: string
  description: string
  prerequisites: string[]
  faculty: string
  maxStudents: number
  enrolledStudents: number
  status: 'active' | 'inactive' | 'completed'
}

interface Semester {
  id: string
  name: string
  startDate: string
  endDate: string
  status: 'upcoming' | 'current' | 'completed'
  courses: number
  students: number
}

export default function AcademicManagementPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [semesters, setSemesters] = useState<Semester[]>([])
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [selectedSemester, setSelectedSemester] = useState('all')
  const [activeTab, setActiveTab] = useState<'courses' | 'semesters'>('courses')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockCourses: Course[] = [
      {
        id: '1',
        name: 'Data Structures and Algorithms',
        code: 'CS301',
        credits: 4,
        semester: '3rd',
        department: 'Computer Science',
        description: 'Introduction to fundamental data structures and algorithms',
        prerequisites: ['Programming Fundamentals', 'Mathematics II'],
        faculty: 'Dr. Rajesh Kumar',
        maxStudents: 60,
        enrolledStudents: 45,
        status: 'active'
      },
      {
        id: '2',
        name: 'Database Management Systems',
        code: 'CS401',
        credits: 4,
        semester: '4th',
        department: 'Computer Science',
        description: 'Comprehensive study of database design and management',
        prerequisites: ['Data Structures and Algorithms'],
        faculty: 'Dr. Priya Sharma',
        maxStudents: 50,
        enrolledStudents: 42,
        status: 'active'
      },
      {
        id: '3',
        name: 'Computer Networks',
        code: 'CS501',
        credits: 4,
        semester: '5th',
        department: 'Computer Science',
        description: 'Study of network protocols and communication systems',
        prerequisites: ['Operating Systems'],
        faculty: 'Prof. Amit Patel',
        maxStudents: 45,
        enrolledStudents: 38,
        status: 'active'
      },
      {
        id: '4',
        name: 'Software Engineering',
        code: 'CS601',
        credits: 4,
        semester: '6th',
        department: 'Computer Science',
        description: 'Software development lifecycle and project management',
        prerequisites: ['Database Management Systems'],
        faculty: 'Dr. Sneha Gupta',
        maxStudents: 40,
        enrolledStudents: 35,
        status: 'active'
      }
    ]

    const mockSemesters: Semester[] = [
      {
        id: '1',
        name: 'Spring 2024',
        startDate: '2024-01-15',
        endDate: '2024-05-15',
        status: 'current',
        courses: 25,
        students: 450
      },
      {
        id: '2',
        name: 'Fall 2024',
        startDate: '2024-07-15',
        endDate: '2024-11-15',
        status: 'upcoming',
        courses: 28,
        students: 480
      },
      {
        id: '3',
        name: 'Fall 2023',
        startDate: '2023-07-15',
        endDate: '2023-11-15',
        status: 'completed',
        courses: 24,
        students: 420
      }
    ]

    setTimeout(() => {
      setCourses(mockCourses)
      setSemesters(mockSemesters)
      setFilteredCourses(mockCourses)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = courses.filter(course => {
      const matchesSearch = 
        course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.faculty.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesDepartment = selectedDepartment === 'all' || course.department === selectedDepartment
      const matchesSemester = selectedSemester === 'all' || course.semester === selectedSemester

      return matchesSearch && matchesDepartment && matchesSemester
    })

    setFilteredCourses(filtered)
  }, [searchTerm, selectedDepartment, selectedSemester, courses])

  const handleAddCourse = (courseData: Partial<Course>) => {
    const newCourse: Course = {
      id: Date.now().toString(),
      name: courseData.name || '',
      code: courseData.code || '',
      credits: courseData.credits || 4,
      semester: courseData.semester || '',
      department: courseData.department || '',
      description: courseData.description || '',
      prerequisites: courseData.prerequisites || [],
      faculty: courseData.faculty || '',
      maxStudents: courseData.maxStudents || 50,
      enrolledStudents: 0,
      status: 'active'
    }

    setCourses([...courses, newCourse])
    setShowAddModal(false)
  }

  const handleEditCourse = (courseData: Partial<Course>) => {
    if (!selectedCourse) return

    const updatedCourses = courses.map(course =>
      course.id === selectedCourse.id
        ? { ...course, ...courseData }
        : course
    )

    setCourses(updatedCourses)
    setShowEditModal(false)
    setSelectedCourse(null)
  }

  const handleDeleteCourse = (courseId: string) => {
    if (confirm('Are you sure you want to delete this course?')) {
      setCourses(courses.filter(course => course.id !== courseId))
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100'
      case 'inactive': return 'text-gray-600 bg-gray-100'
      case 'completed': return 'text-blue-600 bg-blue-100'
      case 'current': return 'text-green-600 bg-green-100'
      case 'upcoming': return 'text-blue-600 bg-blue-100'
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
              <BookOpen className="h-6 w-6 mr-2 text-blue-600" />
              Academic Management
            </h1>
            <p className="text-gray-600 mt-1">Manage courses, semesters, and academic programs</p>
          </div>
          {activeTab === 'courses' && (
            <Button 
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Course
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex space-x-4">
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-4 py-2 rounded-lg font-normal transition-colors ${
              activeTab === 'courses'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            Courses
          </button>
          <button
            onClick={() => setActiveTab('semesters')}
            className={`px-4 py-2 rounded-lg font-normal transition-colors ${
              activeTab === 'semesters'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            Semesters
          </button>
        </div>
      </div>

      {activeTab === 'courses' && (
        <>
          {/* Filters */}
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search courses by name, code, or faculty..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Electronics Engineering">Electronics Engineering</option>
              </select>
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Semesters</option>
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
          </div>

          <div className="px-6 py-6">
            {/* Course Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card className="border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Courses</p>
                      <p className="text-2xl font-medium text-gray-900">{courses.length}</p>
                    </div>
                    <BookOpen className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Courses</p>
                      <p className="text-2xl font-medium text-green-600">{courses.filter(c => c.status === 'active').length}</p>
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
                      <p className="text-2xl font-medium text-purple-600">{courses.reduce((sum, c) => sum + c.enrolledStudents, 0)}</p>
                    </div>
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Credits</p>
                      <p className="text-2xl font-medium text-orange-600">{courses.reduce((sum, c) => sum + c.credits, 0)}</p>
                    </div>
                    <Calendar className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Courses Table */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">
                  Courses ({filteredCourses.length} of {courses.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-normal text-gray-900">Course</th>
                        <th className="text-left py-3 px-4 font-normal text-gray-900">Faculty</th>
                        <th className="text-left py-3 px-4 font-normal text-gray-900">Department</th>
                        <th className="text-left py-3 px-4 font-normal text-gray-900">Enrollment</th>
                        <th className="text-left py-3 px-4 font-normal text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-normal text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCourses.map((course) => (
                        <tr key={course.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4">
                            <div>
                              <div className="font-normal text-gray-900">{course.name}</div>
                              <div className="text-sm text-gray-600">{course.code} • {course.credits} Credits • {course.semester} Semester</div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="text-gray-900">{course.faculty}</div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="text-gray-900">{course.department}</div>
                          </td>
                          <td className="py-4 px-4">
                            <div>
                              <div className="text-gray-900">{course.enrolledStudents}/{course.maxStudents}</div>
                              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                                <div 
                                  className="bg-blue-600 h-2 rounded-full"
                                  style={{ width: `${(course.enrolledStudents / course.maxStudents) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-normal ${getStatusColor(course.status)}`}>
                              {course.status.charAt(0).toUpperCase() + course.status.slice(1)}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedCourse(course)
                                  setShowEditModal(true)
                                }}
                                className="border-gray-300 text-gray-700 hover:bg-gray-50"
                              >
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDeleteCourse(course.id)}
                                className="border-red-300 text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {activeTab === 'semesters' && (
        <div className="px-6 py-6">
          {/* Semester Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Semesters</p>
                    <p className="text-2xl font-medium text-gray-900">{semesters.length}</p>
                  </div>
                  <Calendar className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Current Semester</p>
                    <p className="text-lg font-medium text-green-600">
                      {semesters.find(s => s.status === 'current')?.name || 'None'}
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Upcoming</p>
                    <p className="text-2xl font-medium text-blue-600">{semesters.filter(s => s.status === 'upcoming').length}</p>
                  </div>
                  <Award className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Semesters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {semesters.map((semester) => (
              <Card key={semester.id} className="border-gray-200 hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg text-gray-900 mb-1">{semester.name}</CardTitle>
                      <p className="text-sm text-gray-600">
                        {new Date(semester.startDate).toLocaleDateString()} - {new Date(semester.endDate).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-normal ${getStatusColor(semester.status)}`}>
                      {semester.status.charAt(0).toUpperCase() + semester.status.slice(1)}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Courses:</span>
                      <span className="font-normal text-gray-900">{semester.courses}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Students:</span>
                      <span className="font-normal text-gray-900">{semester.students}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Add Course Modal */}
      {showAddModal && (
        <CourseModal
          title="Add New Course"
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddCourse}
        />
      )}

      {/* Edit Course Modal */}
      {showEditModal && selectedCourse && (
        <CourseModal
          title="Edit Course"
          course={selectedCourse}
          onClose={() => {
            setShowEditModal(false)
            setSelectedCourse(null)
          }}
          onSubmit={handleEditCourse}
        />
      )}
    </div>
  )
}

// Course Modal Component
function CourseModal({ 
  title, 
  course, 
  onClose, 
  onSubmit 
}: { 
  title: string
  course?: Course
  onClose: () => void
  onSubmit: (data: Partial<Course>) => void
}) {
  const [formData, setFormData] = useState({
    name: course?.name || '',
    code: course?.code || '',
    credits: course?.credits || 4,
    semester: course?.semester || '',
    department: course?.department || '',
    description: course?.description || '',
    faculty: course?.faculty || '',
    maxStudents: course?.maxStudents || 50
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
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Course Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Course Code</label>
              <input
                type="text"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Credits</label>
              <input
                type="number"
                value={formData.credits}
                onChange={(e) => setFormData({ ...formData, credits: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                min="1"
                max="6"
                required
              />
            </div>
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
              <label className="block text-sm font-normal text-gray-700 mb-1">Max Students</label>
              <input
                type="number"
                value={formData.maxStudents}
                onChange={(e) => setFormData({ ...formData, maxStudents: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                min="1"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Department</label>
            <select
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Department</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
              <option value="Electronics Engineering">Electronics Engineering</option>
              <option value="Civil Engineering">Civil Engineering</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Faculty</label>
            <input
              type="text"
              value={formData.faculty}
              onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={3}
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
              {course ? 'Update' : 'Add'} Course
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
