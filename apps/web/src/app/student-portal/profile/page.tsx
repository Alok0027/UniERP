'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { User, Edit, Save, X, Calendar, Mail, Phone, MapPin, BookOpen, Award, TrendingUp } from 'lucide-react'

interface StudentProfile {
  id: string
  studentId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  address: {
    street: string
    city: string
    state: string
    pincode: string
  }
  course: string
  semester: string
  admissionDate: string
  currentCGPA: number
  totalCredits: number
  attendance: number
  emergencyContact: {
    name: string
    relationship: string
    phone: string
  }
  academicInfo: {
    previousEducation: string
    entranceExam: string
    rank: number
  }
}

interface AcademicRecord {
  semester: string
  subjects: {
    name: string
    credits: number
    grade: string
    marks: number
  }[]
  sgpa: number
  status: string
}

export default function StudentProfilePage() {
  const [profile, setProfile] = useState<StudentProfile | null>(null)
  const [academicRecords, setAcademicRecords] = useState<AcademicRecord[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [editedProfile, setEditedProfile] = useState<StudentProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockProfile: StudentProfile = {
      id: '1',
      studentId: 'STU001',
      firstName: 'Rahul',
      lastName: 'Sharma',
      email: 'rahul.sharma@student.edu',
      phone: '+91 9876543210',
      dateOfBirth: '2002-05-15',
      address: {
        street: '123 Main Street, Sector 15',
        city: 'Gurgaon',
        state: 'Haryana',
        pincode: '122001'
      },
      course: 'Computer Science Engineering',
      semester: '6th',
      admissionDate: '2021-07-15',
      currentCGPA: 8.4,
      totalCredits: 120,
      attendance: 92,
      emergencyContact: {
        name: 'Mr. Suresh Sharma',
        relationship: 'Father',
        phone: '+91 9876543211'
      },
      academicInfo: {
        previousEducation: '12th - CBSE Board (95.2%)',
        entranceExam: 'JEE Main',
        rank: 2547
      }
    }

    const mockAcademicRecords: AcademicRecord[] = [
      {
        semester: '5th',
        subjects: [
          { name: 'Data Structures', credits: 4, grade: 'A', marks: 85 },
          { name: 'Database Systems', credits: 4, grade: 'B+', marks: 78 },
          { name: 'Computer Networks', credits: 4, grade: 'A', marks: 89 },
          { name: 'Software Engineering', credits: 4, grade: 'A+', marks: 92 }
        ],
        sgpa: 8.6,
        status: 'Completed'
      },
      {
        semester: '4th',
        subjects: [
          { name: 'Operating Systems', credits: 4, grade: 'A', marks: 87 },
          { name: 'Computer Graphics', credits: 3, grade: 'B+', marks: 81 },
          { name: 'Web Development', credits: 3, grade: 'A+', marks: 94 },
          { name: 'Mathematics IV', credits: 4, grade: 'B+', marks: 79 }
        ],
        sgpa: 8.3,
        status: 'Completed'
      }
    ]

    setTimeout(() => {
      setProfile(mockProfile)
      setEditedProfile(mockProfile)
      setAcademicRecords(mockAcademicRecords)
      setLoading(false)
    }, 1000)
  }, [])

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleSave = () => {
    if (editedProfile) {
      setProfile(editedProfile)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditedProfile(profile)
    setIsEditing(false)
  }

  const updateEditedProfile = (field: string, value: any) => {
    if (!editedProfile) return
    
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setEditedProfile({
        ...editedProfile,
        [parent]: {
          ...editedProfile[parent as keyof StudentProfile],
          [child]: value
        }
      })
    } else {
      setEditedProfile({
        ...editedProfile,
        [field]: value
      })
    }
  }

  if (loading || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const currentProfile = isEditing ? editedProfile! : profile

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium text-gray-900 flex items-center">
              <User className="h-6 w-6 mr-2 text-blue-600" />
              Student Profile
            </h1>
            <p className="text-gray-600 mt-1">Manage your personal and academic information</p>
          </div>
          <div className="flex space-x-2">
            {isEditing ? (
              <>
                <Button 
                  onClick={handleCancel}
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button 
                  onClick={handleSave}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </>
            ) : (
              <Button 
                onClick={handleEdit}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Profile Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Profile Card */}
          <Card className="border-gray-200 lg:col-span-1">
            <CardContent className="p-6 text-center">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-12 w-12 text-blue-600" />
              </div>
              <h2 className="text-xl font-medium text-gray-900 mb-1">
                {currentProfile.firstName} {currentProfile.lastName}
              </h2>
              <p className="text-gray-600 mb-2">{currentProfile.studentId}</p>
              <p className="text-sm text-gray-500">{currentProfile.course}</p>
              <p className="text-sm text-gray-500">{currentProfile.semester} Semester</p>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Current CGPA</p>
                    <p className="text-2xl font-medium text-blue-600">{currentProfile.currentCGPA}</p>
                  </div>
                  <Award className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Attendance</p>
                    <p className="text-2xl font-medium text-green-600">{currentProfile.attendance}%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Credits Earned</p>
                    <p className="text-2xl font-medium text-purple-600">{currentProfile.totalCredits}</p>
                  </div>
                  <BookOpen className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Personal Information */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-normal text-gray-700 mb-1">First Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={currentProfile.firstName}
                      onChange={(e) => updateEditedProfile('firstName', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="text-gray-900">{currentProfile.firstName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-normal text-gray-700 mb-1">Last Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={currentProfile.lastName}
                      onChange={(e) => updateEditedProfile('lastName', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="text-gray-900">{currentProfile.lastName}</p>
                  )}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-normal text-gray-700 mb-1">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={currentProfile.email}
                    onChange={(e) => updateEditedProfile('email', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900 flex items-center">
                    <Mail className="h-4 w-4 mr-2 text-gray-400" />
                    {currentProfile.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-normal text-gray-700 mb-1">Phone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={currentProfile.phone}
                    onChange={(e) => updateEditedProfile('phone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900 flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-gray-400" />
                    {currentProfile.phone}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-normal text-gray-700 mb-1">Date of Birth</label>
                {isEditing ? (
                  <input
                    type="date"
                    value={currentProfile.dateOfBirth}
                    onChange={(e) => updateEditedProfile('dateOfBirth', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900 flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                    {new Date(currentProfile.dateOfBirth).toLocaleDateString()}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Address Information */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Address Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-normal text-gray-700 mb-1">Street Address</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={currentProfile.address.street}
                    onChange={(e) => updateEditedProfile('address.street', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{currentProfile.address.street}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-normal text-gray-700 mb-1">City</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={currentProfile.address.city}
                      onChange={(e) => updateEditedProfile('address.city', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="text-gray-900">{currentProfile.address.city}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-normal text-gray-700 mb-1">State</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={currentProfile.address.state}
                      onChange={(e) => updateEditedProfile('address.state', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <p className="text-gray-900">{currentProfile.address.state}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-normal text-gray-700 mb-1">Pincode</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={currentProfile.address.pincode}
                    onChange={(e) => updateEditedProfile('address.pincode', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900 flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                    {currentProfile.address.pincode}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Academic Information */}
        <Card className="border-gray-200 mb-8">
          <CardHeader>
            <CardTitle className="text-gray-900">Academic Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-normal text-gray-700 mb-1">Course</label>
                <p className="text-gray-900">{currentProfile.course}</p>
              </div>
              <div>
                <label className="block text-sm font-normal text-gray-700 mb-1">Current Semester</label>
                <p className="text-gray-900">{currentProfile.semester}</p>
              </div>
              <div>
                <label className="block text-sm font-normal text-gray-700 mb-1">Admission Date</label>
                <p className="text-gray-900">{new Date(currentProfile.admissionDate).toLocaleDateString()}</p>
              </div>
              <div>
                <label className="block text-sm font-normal text-gray-700 mb-1">Student ID</label>
                <p className="text-gray-900 font-mono">{currentProfile.studentId}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <Card className="border-gray-200 mb-8">
          <CardHeader>
            <CardTitle className="text-gray-900">Emergency Contact</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-normal text-gray-700 mb-1">Contact Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={currentProfile.emergencyContact.name}
                    onChange={(e) => updateEditedProfile('emergencyContact.name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{currentProfile.emergencyContact.name}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-normal text-gray-700 mb-1">Relationship</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={currentProfile.emergencyContact.relationship}
                    onChange={(e) => updateEditedProfile('emergencyContact.relationship', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{currentProfile.emergencyContact.relationship}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-normal text-gray-700 mb-1">Phone Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={currentProfile.emergencyContact.phone}
                    onChange={(e) => updateEditedProfile('emergencyContact.phone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{currentProfile.emergencyContact.phone}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Academic Records */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="text-gray-900">Academic Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {academicRecords.map((record, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{record.semester} Semester</h3>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">SGPA: <span className="font-medium text-blue-600">{record.sgpa}</span></span>
                      <span className={`px-2 py-1 rounded-full text-xs font-normal ${
                        record.status === 'Completed' ? 'text-green-600 bg-green-100' : 'text-yellow-600 bg-yellow-100'
                      }`}>
                        {record.status}
                      </span>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-2 font-normal text-gray-900">Subject</th>
                          <th className="text-left py-2 font-normal text-gray-900">Credits</th>
                          <th className="text-left py-2 font-normal text-gray-900">Marks</th>
                          <th className="text-left py-2 font-normal text-gray-900">Grade</th>
                        </tr>
                      </thead>
                      <tbody>
                        {record.subjects.map((subject, subIndex) => (
                          <tr key={subIndex} className="border-b border-gray-100">
                            <td className="py-2 text-gray-900">{subject.name}</td>
                            <td className="py-2 text-gray-600">{subject.credits}</td>
                            <td className="py-2 text-gray-600">{subject.marks}/100</td>
                            <td className="py-2">
                              <span className="font-normal text-blue-600">{subject.grade}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
