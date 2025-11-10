'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { Users, Plus, Search, Mail, Phone, MapPin, Briefcase, Calendar, DollarSign, Award } from 'lucide-react'

interface Alumni {
  id: string
  studentId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  graduationYear: number
  course: string
  currentCompany: string
  designation: string
  location: string
  industry: string
  experience: number
  salary?: number
  linkedinUrl?: string
  achievements: string[]
  donations: {
    amount: number
    date: string
    purpose: string
  }[]
  mentorshipAvailable: boolean
  status: 'active' | 'inactive' | 'lost_contact'
}

export default function AlumniManagementPage() {
  const [alumni, setAlumni] = useState<Alumni[]>([])
  const [filteredAlumni, setFilteredAlumni] = useState<Alumni[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedYear, setSelectedYear] = useState('all')
  const [selectedIndustry, setSelectedIndustry] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockAlumni: Alumni[] = [
      {
        id: '1',
        studentId: 'STU2020001',
        firstName: 'Rajesh',
        lastName: 'Kumar',
        email: 'rajesh.kumar@techcorp.com',
        phone: '+91 9876543210',
        graduationYear: 2020,
        course: 'Computer Science Engineering',
        currentCompany: 'TechCorp Solutions',
        designation: 'Senior Software Engineer',
        location: 'Bangalore, India',
        industry: 'Information Technology',
        experience: 4,
        salary: 1200000,
        linkedinUrl: 'https://linkedin.com/in/rajeshkumar',
        achievements: ['Best Employee 2023', 'Tech Innovation Award'],
        donations: [
          { amount: 50000, date: '2023-12-15', purpose: 'Infrastructure Development' },
          { amount: 25000, date: '2022-11-20', purpose: 'Scholarship Fund' }
        ],
        mentorshipAvailable: true,
        status: 'active'
      },
      {
        id: '2',
        studentId: 'STU2019002',
        firstName: 'Priya',
        lastName: 'Sharma',
        email: 'priya.sharma@startupx.com',
        phone: '+91 9876543211',
        graduationYear: 2019,
        course: 'Electronics Engineering',
        currentCompany: 'StartupX',
        designation: 'Co-Founder & CTO',
        location: 'Mumbai, India',
        industry: 'Technology Startup',
        experience: 5,
        linkedinUrl: 'https://linkedin.com/in/priyasharma',
        achievements: ['Forbes 30 Under 30', 'Startup of the Year 2023'],
        donations: [
          { amount: 100000, date: '2024-01-10', purpose: 'Innovation Lab' }
        ],
        mentorshipAvailable: true,
        status: 'active'
      },
      {
        id: '3',
        studentId: 'STU2018003',
        firstName: 'Amit',
        lastName: 'Patel',
        email: 'amit.patel@globalbank.com',
        phone: '+91 9876543212',
        graduationYear: 2018,
        course: 'Mechanical Engineering',
        currentCompany: 'Global Bank Ltd',
        designation: 'Assistant Manager',
        location: 'Delhi, India',
        industry: 'Banking & Finance',
        experience: 6,
        salary: 800000,
        achievements: ['Employee of the Month'],
        donations: [],
        mentorshipAvailable: false,
        status: 'active'
      }
    ]

    setTimeout(() => {
      setAlumni(mockAlumni)
      setFilteredAlumni(mockAlumni)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = alumni.filter(alum => {
      const matchesSearch = 
        alum.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alum.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alum.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alum.currentCompany.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesYear = selectedYear === 'all' || alum.graduationYear.toString() === selectedYear
      const matchesIndustry = selectedIndustry === 'all' || alum.industry === selectedIndustry

      return matchesSearch && matchesYear && matchesIndustry
    })

    setFilteredAlumni(filtered)
  }, [searchTerm, selectedYear, selectedIndustry, alumni])

  const totalDonations = alumni.reduce((sum, alum) => 
    sum + alum.donations.reduce((donSum, don) => donSum + don.amount, 0), 0
  )

  const mentorsAvailable = alumni.filter(alum => alum.mentorshipAvailable).length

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
              <Users className="h-6 w-6 mr-2 text-blue-600" />
              Alumni Management
            </h1>
            <p className="text-gray-600 mt-1">Connect with graduates and manage alumni relations</p>
          </div>
          <div className="flex space-x-2">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Mail className="h-4 w-4 mr-2" />
              Send Newsletter
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Alumni
            </Button>
          </div>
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
                placeholder="Search alumni by name, email, or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Years</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
            <option value="2021">2021</option>
            <option value="2020">2020</option>
            <option value="2019">2019</option>
            <option value="2018">2018</option>
          </select>
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Industries</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Technology Startup">Technology Startup</option>
            <option value="Banking & Finance">Banking & Finance</option>
            <option value="Consulting">Consulting</option>
            <option value="Manufacturing">Manufacturing</option>
          </select>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Alumni</p>
                  <p className="text-2xl font-medium text-gray-900">{alumni.length}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Alumni</p>
                  <p className="text-2xl font-medium text-green-600">{alumni.filter(a => a.status === 'active').length}</p>
                </div>
                <Award className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Donations</p>
                  <p className="text-2xl font-medium text-purple-600">₹{(totalDonations / 100000).toFixed(1)}L</p>
                </div>
                <DollarSign className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Mentors Available</p>
                  <p className="text-2xl font-medium text-orange-600">{mentorsAvailable}</p>
                </div>
                <Briefcase className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alumni Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredAlumni.map((alum) => (
            <Card key={alum.id} className="border-gray-200 hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg text-gray-900 mb-1">
                      {alum.firstName} {alum.lastName}
                    </CardTitle>
                    <p className="text-sm text-gray-600">{alum.course} • Class of {alum.graduationYear}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-normal ${
                    alum.status === 'active' ? 'text-green-600 bg-green-100' :
                    alum.status === 'inactive' ? 'text-gray-600 bg-gray-100' :
                    'text-red-600 bg-red-100'
                  }`}>
                    {alum.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm">
                    <Briefcase className="h-4 w-4 text-gray-400 mr-2" />
                    <div>
                      <div className="font-normal text-gray-900">{alum.designation}</div>
                      <div className="text-gray-600">{alum.currentCompany}</div>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                    {alum.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="h-4 w-4 text-gray-400 mr-2" />
                    {alum.email}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                    {alum.experience} years experience
                  </div>
                </div>

                {/* Achievements */}
                {alum.achievements.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-normal text-gray-700 mb-2">Achievements:</p>
                    <div className="space-y-1">
                      {alum.achievements.slice(0, 2).map((achievement, index) => (
                        <div key={index} className="text-xs bg-yellow-50 text-yellow-800 px-2 py-1 rounded">
                          🏆 {achievement}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Donations */}
                {alum.donations.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-normal text-gray-700 mb-2">Recent Donations:</p>
                    <div className="text-xs text-gray-600">
                      Total: ₹{alum.donations.reduce((sum, don) => sum + don.amount, 0).toLocaleString()}
                    </div>
                  </div>
                )}

                {/* Mentorship */}
                {alum.mentorshipAvailable && (
                  <div className="mb-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-normal bg-blue-100 text-blue-800">
                      <Users className="h-3 w-3 mr-1" />
                      Available for Mentorship
                    </span>
                  </div>
                )}

                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    <Mail className="h-3 w-3 mr-1" />
                    Contact
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    View Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAlumni.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">No alumni found</h3>
            <p className="text-gray-600">Try adjusting your search filters.</p>
          </div>
        )}

        {/* Recent Donations Section */}
        <Card className="border-gray-200 mt-8">
          <CardHeader>
            <CardTitle className="text-gray-900">Recent Donations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alumni
                .flatMap(alum => 
                  alum.donations.map(donation => ({
                    ...donation,
                    donorName: `${alum.firstName} ${alum.lastName}`,
                    donorClass: alum.graduationYear
                  }))
                )
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .slice(0, 5)
                .map((donation, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-normal text-gray-900">{donation.donorName}</div>
                      <div className="text-sm text-gray-600">Class of {donation.donorClass} • {donation.purpose}</div>
                      <div className="text-xs text-gray-500">{new Date(donation.date).toLocaleDateString()}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-medium text-green-600">₹{donation.amount.toLocaleString()}</div>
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
