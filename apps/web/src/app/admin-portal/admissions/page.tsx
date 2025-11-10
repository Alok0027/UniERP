'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { UserPlus, Search, Filter, Eye, CheckCircle, XCircle, Clock, FileText, Download, Upload } from 'lucide-react'

interface Application {
  id: string
  applicationNumber: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  course: string
  category: 'General' | 'OBC' | 'SC' | 'ST' | 'EWS'
  entranceExam: string
  rank: number
  marks: number
  status: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'waitlisted' | 'admitted'
  submissionDate: string
  documents: {
    name: string
    status: 'pending' | 'verified' | 'rejected'
  }[]
  feesPaid: boolean
  interviewScheduled?: string
}

export default function AdmissionManagementPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [filteredApplications, setFilteredApplications] = useState<Application[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockApplications: Application[] = [
      {
        id: '1',
        applicationNumber: 'ADM2024001',
        firstName: 'Arjun',
        lastName: 'Patel',
        email: 'arjun.patel@email.com',
        phone: '+91 9876543210',
        dateOfBirth: '2005-03-15',
        course: 'Computer Science Engineering',
        category: 'General',
        entranceExam: 'JEE Main',
        rank: 2547,
        marks: 285,
        status: 'under_review',
        submissionDate: '2024-03-01',
        documents: [
          { name: '10th Marksheet', status: 'verified' },
          { name: '12th Marksheet', status: 'verified' },
          { name: 'JEE Scorecard', status: 'verified' },
          { name: 'Caste Certificate', status: 'pending' }
        ],
        feesPaid: false
      },
      {
        id: '2',
        applicationNumber: 'ADM2024002',
        firstName: 'Priya',
        lastName: 'Sharma',
        email: 'priya.sharma@email.com',
        phone: '+91 9876543211',
        dateOfBirth: '2005-07-22',
        course: 'Electronics Engineering',
        category: 'OBC',
        entranceExam: 'JEE Main',
        rank: 1823,
        marks: 312,
        status: 'approved',
        submissionDate: '2024-02-28',
        documents: [
          { name: '10th Marksheet', status: 'verified' },
          { name: '12th Marksheet', status: 'verified' },
          { name: 'JEE Scorecard', status: 'verified' },
          { name: 'OBC Certificate', status: 'verified' }
        ],
        feesPaid: true,
        interviewScheduled: '2024-03-15T10:00'
      },
      {
        id: '3',
        applicationNumber: 'ADM2024003',
        firstName: 'Rahul',
        lastName: 'Kumar',
        email: 'rahul.kumar@email.com',
        phone: '+91 9876543212',
        dateOfBirth: '2005-01-10',
        course: 'Mechanical Engineering',
        category: 'SC',
        entranceExam: 'JEE Main',
        rank: 3456,
        marks: 267,
        status: 'waitlisted',
        submissionDate: '2024-03-02',
        documents: [
          { name: '10th Marksheet', status: 'verified' },
          { name: '12th Marksheet', status: 'verified' },
          { name: 'JEE Scorecard', status: 'verified' },
          { name: 'SC Certificate', status: 'verified' }
        ],
        feesPaid: false
      },
      {
        id: '4',
        applicationNumber: 'ADM2024004',
        firstName: 'Sneha',
        lastName: 'Gupta',
        email: 'sneha.gupta@email.com',
        phone: '+91 9876543213',
        dateOfBirth: '2005-09-18',
        course: 'Computer Science Engineering',
        category: 'General',
        entranceExam: 'JEE Main',
        rank: 1245,
        marks: 334,
        status: 'admitted',
        submissionDate: '2024-02-25',
        documents: [
          { name: '10th Marksheet', status: 'verified' },
          { name: '12th Marksheet', status: 'verified' },
          { name: 'JEE Scorecard', status: 'verified' }
        ],
        feesPaid: true
      }
    ]

    setTimeout(() => {
      setApplications(mockApplications)
      setFilteredApplications(mockApplications)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = applications.filter(app => {
      const matchesSearch = 
        app.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.applicationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.email.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesCourse = selectedCourse === 'all' || app.course === selectedCourse
      const matchesStatus = selectedStatus === 'all' || app.status === selectedStatus
      const matchesCategory = selectedCategory === 'all' || app.category === selectedCategory

      return matchesSearch && matchesCourse && matchesStatus && matchesCategory
    })

    setFilteredApplications(filtered)
  }, [searchTerm, selectedCourse, selectedStatus, selectedCategory, applications])

  const updateApplicationStatus = (applicationId: string, newStatus: Application['status']) => {
    const updatedApplications = applications.map(app =>
      app.id === applicationId ? { ...app, status: newStatus } : app
    )
    setApplications(updatedApplications)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted': return 'text-blue-600 bg-blue-100'
      case 'under_review': return 'text-yellow-600 bg-yellow-100'
      case 'approved': return 'text-green-600 bg-green-100'
      case 'rejected': return 'text-red-600 bg-red-100'
      case 'waitlisted': return 'text-orange-600 bg-orange-100'
      case 'admitted': return 'text-purple-600 bg-purple-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return CheckCircle
      case 'rejected': return XCircle
      case 'admitted': return CheckCircle
      default: return Clock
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
              <UserPlus className="h-6 w-6 mr-2 text-blue-600" />
              Admission Management
            </h1>
            <p className="text-gray-600 mt-1">Manage student applications and admission process</p>
          </div>
          <div className="flex space-x-2">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Upload className="h-4 w-4 mr-2" />
              Bulk Import
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, application number, or email..."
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
            <option value="Computer Science Engineering">Computer Science Engineering</option>
            <option value="Electronics Engineering">Electronics Engineering</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
            <option value="Civil Engineering">Civil Engineering</option>
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="submitted">Submitted</option>
            <option value="under_review">Under Review</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="waitlisted">Waitlisted</option>
            <option value="admitted">Admitted</option>
          </select>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="General">General</option>
            <option value="OBC">OBC</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
            <option value="EWS">EWS</option>
          </select>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-medium text-gray-900">{applications.length}</p>
                <p className="text-sm text-gray-600">Total Applications</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-medium text-blue-600">{applications.filter(a => a.status === 'submitted').length}</p>
                <p className="text-sm text-gray-600">Submitted</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-medium text-yellow-600">{applications.filter(a => a.status === 'under_review').length}</p>
                <p className="text-sm text-gray-600">Under Review</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-medium text-green-600">{applications.filter(a => a.status === 'approved').length}</p>
                <p className="text-sm text-gray-600">Approved</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-medium text-orange-600">{applications.filter(a => a.status === 'waitlisted').length}</p>
                <p className="text-sm text-gray-600">Waitlisted</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="text-center">
                <p className="text-2xl font-medium text-purple-600">{applications.filter(a => a.status === 'admitted').length}</p>
                <p className="text-sm text-gray-600">Admitted</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Applications Table */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="text-gray-900">
              Applications ({filteredApplications.length} of {applications.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Applicant</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Course</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Exam Details</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Category</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Status</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((application) => {
                    const StatusIcon = getStatusIcon(application.status)
                    return (
                      <tr key={application.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div>
                            <div className="font-normal text-gray-900">
                              {application.firstName} {application.lastName}
                            </div>
                            <div className="text-sm text-gray-600">{application.applicationNumber}</div>
                            <div className="text-sm text-gray-600">{application.email}</div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{application.course}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div>
                            <div className="text-sm text-gray-900">{application.entranceExam}</div>
                            <div className="text-sm text-gray-600">Rank: {application.rank}</div>
                            <div className="text-sm text-gray-600">Marks: {application.marks}</div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="px-2 py-1 rounded-full text-xs font-normal bg-gray-100 text-gray-800">
                            {application.category}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-2">
                            <StatusIcon className="h-4 w-4 text-gray-400" />
                            <span className={`px-2 py-1 rounded-full text-xs font-normal ${getStatusColor(application.status)}`}>
                              {application.status.replace('_', ' ').toUpperCase()}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedApplication(application)
                                setShowDetailsModal(true)
                              }}
                              className="border-gray-300 text-gray-700 hover:bg-gray-50"
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </Button>
                            {application.status === 'under_review' && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() => updateApplicationStatus(application.id, 'approved')}
                                  className="bg-green-600 hover:bg-green-700 text-white"
                                >
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateApplicationStatus(application.id, 'rejected')}
                                  className="border-red-300 text-red-700 hover:bg-red-50"
                                >
                                  <XCircle className="h-3 w-3 mr-1" />
                                  Reject
                                </Button>
                              </>
                            )}
                            {application.status === 'approved' && (
                              <Button
                                size="sm"
                                onClick={() => updateApplicationStatus(application.id, 'admitted')}
                                className="bg-purple-600 hover:bg-purple-700 text-white"
                              >
                                Admit
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Application Details Modal */}
      {showDetailsModal && selectedApplication && (
        <ApplicationDetailsModal
          application={selectedApplication}
          onClose={() => {
            setShowDetailsModal(false)
            setSelectedApplication(null)
          }}
          onStatusUpdate={updateApplicationStatus}
        />
      )}
    </div>
  )
}

// Application Details Modal Component
function ApplicationDetailsModal({ 
  application, 
  onClose, 
  onStatusUpdate 
}: { 
  application: Application
  onClose: () => void
  onStatusUpdate: (id: string, status: Application['status']) => void
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-medium text-gray-900">Application Details</h2>
          <Button variant="outline" onClick={onClose}>
            <XCircle className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="text-sm font-normal text-gray-600">Application Number</label>
                <p className="text-gray-900 font-mono">{application.applicationNumber}</p>
              </div>
              <div>
                <label className="text-sm font-normal text-gray-600">Full Name</label>
                <p className="text-gray-900">{application.firstName} {application.lastName}</p>
              </div>
              <div>
                <label className="text-sm font-normal text-gray-600">Email</label>
                <p className="text-gray-900">{application.email}</p>
              </div>
              <div>
                <label className="text-sm font-normal text-gray-600">Phone</label>
                <p className="text-gray-900">{application.phone}</p>
              </div>
              <div>
                <label className="text-sm font-normal text-gray-600">Date of Birth</label>
                <p className="text-gray-900">{new Date(application.dateOfBirth).toLocaleDateString()}</p>
              </div>
              <div>
                <label className="text-sm font-normal text-gray-600">Category</label>
                <p className="text-gray-900">{application.category}</p>
              </div>
            </CardContent>
          </Card>

          {/* Academic Information */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Academic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="text-sm font-normal text-gray-600">Course Applied</label>
                <p className="text-gray-900">{application.course}</p>
              </div>
              <div>
                <label className="text-sm font-normal text-gray-600">Entrance Exam</label>
                <p className="text-gray-900">{application.entranceExam}</p>
              </div>
              <div>
                <label className="text-sm font-normal text-gray-600">Rank</label>
                <p className="text-gray-900">{application.rank}</p>
              </div>
              <div>
                <label className="text-sm font-normal text-gray-600">Marks</label>
                <p className="text-gray-900">{application.marks}</p>
              </div>
              <div>
                <label className="text-sm font-normal text-gray-600">Submission Date</label>
                <p className="text-gray-900">{new Date(application.submissionDate).toLocaleDateString()}</p>
              </div>
              <div>
                <label className="text-sm font-normal text-gray-600">Fees Paid</label>
                <p className={`font-normal ${application.feesPaid ? 'text-green-600' : 'text-red-600'}`}>
                  {application.feesPaid ? 'Yes' : 'No'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Documents */}
        <Card className="border-gray-200 mt-6">
          <CardHeader>
            <CardTitle className="text-gray-900">Document Verification</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {application.documents.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-900">{doc.name}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-normal ${
                    doc.status === 'verified' ? 'text-green-600 bg-green-100' :
                    doc.status === 'rejected' ? 'text-red-600 bg-red-100' :
                    'text-yellow-600 bg-yellow-100'
                  }`}>
                    {doc.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Status Update Actions */}
        <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          {application.status === 'under_review' && (
            <>
              <Button
                onClick={() => {
                  onStatusUpdate(application.id, 'approved')
                  onClose()
                }}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Approve Application
              </Button>
              <Button
                onClick={() => {
                  onStatusUpdate(application.id, 'rejected')
                  onClose()
                }}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <XCircle className="h-4 w-4 mr-2" />
                Reject Application
              </Button>
            </>
          )}
          {application.status === 'approved' && (
            <Button
              onClick={() => {
                onStatusUpdate(application.id, 'admitted')
                onClose()
              }}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Admit Student
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
