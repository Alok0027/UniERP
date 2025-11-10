'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { UserCheck, Plus, Search, Edit, Trash2, Mail, Phone, Calendar, BookOpen } from 'lucide-react'

interface Faculty {
  id: string
  facultyId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  department: string
  designation: string
  joiningDate: string
  qualification: string
  experience: number
  status: 'active' | 'inactive' | 'on-leave'
  subjects: string[]
  salary: number
}

export default function FacultyManagementPage() {
  const [faculty, setFaculty] = useState<Faculty[]>([])
  const [filteredFaculty, setFilteredFaculty] = useState<Faculty[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null)
  const [loading, setLoading] = useState(true)

  // Mock data
  useEffect(() => {
    const mockFaculty: Faculty[] = [
      {
        id: '1',
        facultyId: 'FAC001',
        firstName: 'Dr. Rajesh',
        lastName: 'Kumar',
        email: 'rajesh.kumar@college.edu',
        phone: '+91 9876543210',
        department: 'Computer Science',
        designation: 'Professor',
        joiningDate: '2015-08-15',
        qualification: 'Ph.D. Computer Science',
        experience: 12,
        status: 'active',
        subjects: ['Data Structures', 'Algorithms', 'Database Systems'],
        salary: 85000
      },
      {
        id: '2',
        facultyId: 'FAC002',
        firstName: 'Dr. Priya',
        lastName: 'Sharma',
        email: 'priya.sharma@college.edu',
        phone: '+91 9876543211',
        department: 'Computer Science',
        designation: 'Associate Professor',
        joiningDate: '2018-07-20',
        qualification: 'Ph.D. Software Engineering',
        experience: 8,
        status: 'active',
        subjects: ['Software Engineering', 'Web Development', 'Mobile App Development'],
        salary: 75000
      },
      {
        id: '3',
        facultyId: 'FAC003',
        firstName: 'Prof. Amit',
        lastName: 'Patel',
        email: 'amit.patel@college.edu',
        phone: '+91 9876543212',
        department: 'Mechanical Engineering',
        designation: 'Assistant Professor',
        joiningDate: '2020-01-10',
        qualification: 'M.Tech Mechanical Engineering',
        experience: 5,
        status: 'active',
        subjects: ['Thermodynamics', 'Fluid Mechanics', 'Heat Transfer'],
        salary: 65000
      },
      {
        id: '4',
        facultyId: 'FAC004',
        firstName: 'Dr. Sneha',
        lastName: 'Gupta',
        email: 'sneha.gupta@college.edu',
        phone: '+91 9876543213',
        department: 'Electronics Engineering',
        designation: 'Professor',
        joiningDate: '2012-03-25',
        qualification: 'Ph.D. Electronics & Communication',
        experience: 15,
        status: 'on-leave',
        subjects: ['Digital Electronics', 'Microprocessors', 'VLSI Design'],
        salary: 90000
      }
    ]

    setTimeout(() => {
      setFaculty(mockFaculty)
      setFilteredFaculty(mockFaculty)
      setLoading(false)
    }, 1000)
  }, [])

  // Filter faculty
  useEffect(() => {
    let filtered = faculty.filter(member => {
      const matchesSearch = 
        member.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.facultyId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesDepartment = selectedDepartment === 'all' || member.department === selectedDepartment

      return matchesSearch && matchesDepartment
    })

    setFilteredFaculty(filtered)
  }, [searchTerm, selectedDepartment, faculty])

  const handleAddFaculty = (facultyData: Partial<Faculty>) => {
    const newFaculty: Faculty = {
      id: Date.now().toString(),
      facultyId: `FAC${String(faculty.length + 1).padStart(3, '0')}`,
      firstName: facultyData.firstName || '',
      lastName: facultyData.lastName || '',
      email: facultyData.email || '',
      phone: facultyData.phone || '',
      department: facultyData.department || '',
      designation: facultyData.designation || '',
      joiningDate: new Date().toISOString().split('T')[0],
      qualification: facultyData.qualification || '',
      experience: facultyData.experience || 0,
      status: 'active',
      subjects: facultyData.subjects || [],
      salary: facultyData.salary || 50000
    }

    setFaculty([...faculty, newFaculty])
    setShowAddModal(false)
  }

  const handleEditFaculty = (facultyData: Partial<Faculty>) => {
    if (!selectedFaculty) return

    const updatedFaculty = faculty.map(member =>
      member.id === selectedFaculty.id
        ? { ...member, ...facultyData }
        : member
    )

    setFaculty(updatedFaculty)
    setShowEditModal(false)
    setSelectedFaculty(null)
  }

  const handleDeleteFaculty = (facultyId: string) => {
    if (confirm('Are you sure you want to delete this faculty member?')) {
      setFaculty(faculty.filter(member => member.id !== facultyId))
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100'
      case 'inactive': return 'text-red-600 bg-red-100'
      case 'on-leave': return 'text-yellow-600 bg-yellow-100'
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
              <UserCheck className="h-6 w-6 mr-2 text-blue-600" />
              Faculty Management
            </h1>
            <p className="text-gray-600 mt-1">Manage faculty members and their information</p>
          </div>
          <Button 
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Faculty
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
                placeholder="Search faculty by name, ID, or email..."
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
            <option value="Civil Engineering">Civil Engineering</option>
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
                  <p className="text-sm text-gray-600">Total Faculty</p>
                  <p className="text-2xl font-medium text-gray-900">{faculty.length}</p>
                </div>
                <UserCheck className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Faculty</p>
                  <p className="text-2xl font-medium text-green-600">{faculty.filter(f => f.status === 'active').length}</p>
                </div>
                <BookOpen className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg Experience</p>
                  <p className="text-2xl font-medium text-purple-600">
                    {Math.round(faculty.reduce((sum, f) => sum + f.experience, 0) / faculty.length)} years
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">On Leave</p>
                  <p className="text-2xl font-medium text-orange-600">{faculty.filter(f => f.status === 'on-leave').length}</p>
                </div>
                <UserCheck className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Faculty Table */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="text-gray-900">
              Faculty List ({filteredFaculty.length} of {faculty.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Faculty</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Contact</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Department</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Experience</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Status</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFaculty.map((member) => (
                    <tr key={member.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div>
                          <div className="font-normal text-gray-900">
                            {member.firstName} {member.lastName}
                          </div>
                          <div className="text-sm text-gray-600">{member.facultyId}</div>
                          <div className="text-sm text-gray-600">{member.designation}</div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div>
                          <div className="text-sm text-gray-900 flex items-center">
                            <Mail className="h-3 w-3 mr-1" />
                            {member.email}
                          </div>
                          <div className="text-sm text-gray-600 flex items-center">
                            <Phone className="h-3 w-3 mr-1" />
                            {member.phone}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div>
                          <div className="font-normal text-gray-900">{member.department}</div>
                          <div className="text-sm text-gray-600">{member.qualification}</div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div>
                          <div className="text-sm text-gray-900">{member.experience} years</div>
                          <div className="text-sm text-gray-600">Since {new Date(member.joiningDate).getFullYear()}</div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-normal ${getStatusColor(member.status)}`}>
                          {member.status.charAt(0).toUpperCase() + member.status.slice(1).replace('-', ' ')}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedFaculty(member)
                              setShowEditModal(true)
                            }}
                            className="border-gray-300 text-gray-700 hover:bg-gray-50"
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteFaculty(member.id)}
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

      {/* Add Faculty Modal */}
      {showAddModal && (
        <FacultyModal
          title="Add New Faculty"
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddFaculty}
        />
      )}

      {/* Edit Faculty Modal */}
      {showEditModal && selectedFaculty && (
        <FacultyModal
          title="Edit Faculty"
          faculty={selectedFaculty}
          onClose={() => {
            setShowEditModal(false)
            setSelectedFaculty(null)
          }}
          onSubmit={handleEditFaculty}
        />
      )}
    </div>
  )
}

// Faculty Modal Component
function FacultyModal({ 
  title, 
  faculty, 
  onClose, 
  onSubmit 
}: { 
  title: string
  faculty?: Faculty
  onClose: () => void
  onSubmit: (data: Partial<Faculty>) => void
}) {
  const [formData, setFormData] = useState({
    firstName: faculty?.firstName || '',
    lastName: faculty?.lastName || '',
    email: faculty?.email || '',
    phone: faculty?.phone || '',
    department: faculty?.department || '',
    designation: faculty?.designation || '',
    qualification: faculty?.qualification || '',
    experience: faculty?.experience || 0,
    salary: faculty?.salary || 50000,
    status: faculty?.status || 'active'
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
              <label className="block text-sm font-normal text-gray-700 mb-1">First Name</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Last Name</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Phone</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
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
              <label className="block text-sm font-normal text-gray-700 mb-1">Designation</label>
              <select
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select Designation</option>
                <option value="Professor">Professor</option>
                <option value="Associate Professor">Associate Professor</option>
                <option value="Assistant Professor">Assistant Professor</option>
                <option value="Lecturer">Lecturer</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Qualification</label>
            <input
              type="text"
              value={formData.qualification}
              onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Ph.D. Computer Science"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Experience (years)</label>
              <input
                type="number"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                min="0"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Salary (₹)</label>
              <input
                type="number"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                min="0"
                required
              />
            </div>
          </div>
          {faculty && (
            <div>
              <label className="block text-sm font-normal text-gray-700 mb-1">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="on-leave">On Leave</option>
              </select>
            </div>
          )}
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
              {faculty ? 'Update' : 'Add'} Faculty
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
