'use client'

import React, { useState } from 'react'
import { Users, Search, Filter, MapPin, Briefcase, GraduationCap, Phone, Mail, Plus, Edit } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Textarea } from '../../ui/textarea'
import { cn } from '../../../lib/utils'

interface Alumni {
  id: string
  studentId: string
  name: string
  email: string
  phone: string
  graduationYear: number
  degree: string
  department: string
  currentCompany?: string
  currentPosition?: string
  industry?: string
  location: string
  linkedinProfile?: string
  achievements: string[]
  isActive: boolean
  lastUpdated: Date
  profileImage?: string
}

interface AlumniStats {
  totalAlumni: number
  activeAlumni: number
  byIndustry: { [key: string]: number }
  byLocation: { [key: string]: number }
  byGraduationYear: { [key: number]: number }
}

interface AlumniDatabaseProps {
  alumni?: Alumni[]
  onAddAlumni?: (alumni: Omit<Alumni, 'id' | 'lastUpdated'>) => void
  onUpdateAlumni?: (alumniId: string, updates: Partial<Alumni>) => void
  onDeleteAlumni?: (alumniId: string) => void
  className?: string
}

export function AlumniDatabase({ 
  alumni = [],
  onAddAlumni,
  onUpdateAlumni,
  onDeleteAlumni,
  className 
}: AlumniDatabaseProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDepartment, setFilterDepartment] = useState('all')
  const [filterYear, setFilterYear] = useState('all')
  const [filterIndustry, setFilterIndustry] = useState('all')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedAlumni, setSelectedAlumni] = useState<Alumni | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Mock data if none provided
  const mockAlumni: Alumni[] = [
    {
      id: '1',
      studentId: 'CS2018001',
      name: 'Rahul Sharma',
      email: 'rahul.sharma@email.com',
      phone: '+91 9876543210',
      graduationYear: 2022,
      degree: 'B.Tech Computer Science',
      department: 'Computer Science',
      currentCompany: 'Google',
      currentPosition: 'Software Engineer',
      industry: 'Technology',
      location: 'Bangalore, India',
      linkedinProfile: 'linkedin.com/in/rahulsharma',
      achievements: ['Best Student Award 2022', 'Published 2 research papers'],
      isActive: true,
      lastUpdated: new Date('2024-10-15')
    },
    {
      id: '2',
      studentId: 'ME2017045',
      name: 'Priya Patel',
      email: 'priya.patel@email.com',
      phone: '+91 9876543211',
      graduationYear: 2021,
      degree: 'B.Tech Mechanical Engineering',
      department: 'Mechanical Engineering',
      currentCompany: 'Tesla',
      currentPosition: 'Design Engineer',
      industry: 'Automotive',
      location: 'California, USA',
      linkedinProfile: 'linkedin.com/in/priyapatel',
      achievements: ['Dean\'s List 2020-21', 'Innovation Award'],
      isActive: true,
      lastUpdated: new Date('2024-09-20')
    },
    {
      id: '3',
      studentId: 'EC2019023',
      name: 'Amit Kumar',
      email: 'amit.kumar@email.com',
      phone: '+91 9876543212',
      graduationYear: 2023,
      degree: 'B.Tech Electronics',
      department: 'Electronics',
      currentCompany: 'Startup Founder',
      currentPosition: 'CEO',
      industry: 'Technology',
      location: 'Mumbai, India',
      achievements: ['Entrepreneurship Award', 'Patent holder'],
      isActive: true,
      lastUpdated: new Date('2024-10-01')
    }
  ]

  const alumniData = alumni.length > 0 ? alumni : mockAlumni

  const filteredAlumni = alumniData.filter(alumni => {
    const matchesSearch = alumni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alumni.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alumni.currentCompany?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alumni.currentPosition?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = filterDepartment === 'all' || alumni.department === filterDepartment
    const matchesYear = filterYear === 'all' || alumni.graduationYear.toString() === filterYear
    const matchesIndustry = filterIndustry === 'all' || alumni.industry === filterIndustry
    
    return matchesSearch && matchesDepartment && matchesYear && matchesIndustry
  })

  const departments = [...new Set(alumniData.map(a => a.department))]
  const graduationYears = [...new Set(alumniData.map(a => a.graduationYear))].sort((a, b) => b - a)
  const industries = [...new Set(alumniData.map(a => a.industry).filter(Boolean))] as string[]

  const statistics: AlumniStats = {
    totalAlumni: alumniData.length,
    activeAlumni: alumniData.filter(a => a.isActive).length,
    byIndustry: alumniData.reduce((acc, a) => {
      if (a.industry) {
        acc[a.industry] = (acc[a.industry] || 0) + 1
      }
      return acc
    }, {} as { [key: string]: number }),
    byLocation: alumniData.reduce((acc, a) => {
      const location = a.location.split(',')[0] // Get city
      acc[location] = (acc[location] || 0) + 1
      return acc
    }, {} as { [key: string]: number }),
    byGraduationYear: alumniData.reduce((acc, a) => {
      acc[a.graduationYear] = (acc[a.graduationYear] || 0) + 1
      return acc
    }, {} as { [key: number]: number })
  }

  const getIndustryColor = (industry: string) => {
    const colors: { [key: string]: string } = {
      'Technology': 'bg-blue-100 text-blue-800',
      'Automotive': 'bg-green-100 text-green-800',
      'Finance': 'bg-yellow-100 text-yellow-800',
      'Healthcare': 'bg-red-100 text-red-800',
      'Education': 'bg-purple-100 text-purple-800'
    }
    return colors[industry] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Alumni Database</h2>
          <p className="text-gray-600">Manage and connect with college alumni</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}>
            {viewMode === 'grid' ? 'List View' : 'Grid View'}
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Alumni
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add Alumni Record</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-normal">Student ID *</label>
                    <Input placeholder="e.g., CS2020001" />
                  </div>
                  <div>
                    <label className="text-sm font-normal">Full Name *</label>
                    <Input placeholder="Enter full name" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-normal">Email *</label>
                    <Input type="email" placeholder="alumni@email.com" />
                  </div>
                  <div>
                    <label className="text-sm font-normal">Phone</label>
                    <Input placeholder="+91 9876543210" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-normal">Graduation Year *</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Year" />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 20 }, (_, i) => new Date().getFullYear() - i).map(year => (
                          <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-normal">Department *</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Computer Science">Computer Science</SelectItem>
                        <SelectItem value="Mechanical Engineering">Mechanical Engineering</SelectItem>
                        <SelectItem value="Electronics">Electronics</SelectItem>
                        <SelectItem value="Civil Engineering">Civil Engineering</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-normal">Degree *</label>
                    <Input placeholder="e.g., B.Tech" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-normal">Current Company</label>
                    <Input placeholder="Company name" />
                  </div>
                  <div>
                    <label className="text-sm font-normal">Current Position</label>
                    <Input placeholder="Job title" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-normal">Industry</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Technology">Technology</SelectItem>
                        <SelectItem value="Finance">Finance</SelectItem>
                        <SelectItem value="Healthcare">Healthcare</SelectItem>
                        <SelectItem value="Education">Education</SelectItem>
                        <SelectItem value="Automotive">Automotive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-normal">Location</label>
                    <Input placeholder="City, Country" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-normal">LinkedIn Profile</label>
                  <Input placeholder="linkedin.com/in/username" />
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => setIsAddDialogOpen(false)}>
                    Add Alumni
                  </Button>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Alumni</p>
                <p className="text-2xl font-medium">{statistics.totalAlumni}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Active Alumni</p>
                <p className="text-2xl font-medium text-green-600">{statistics.activeAlumni}</p>
              </div>
              <GraduationCap className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Top Industry</p>
                <p className="text-2xl font-medium">
                  {Object.entries(statistics.byIndustry).sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A'}
                </p>
              </div>
              <Briefcase className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Top Location</p>
                <p className="text-2xl font-medium">
                  {Object.entries(statistics.byLocation).sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A'}
                </p>
              </div>
              <MapPin className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search alumni..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterDepartment} onValueChange={setFilterDepartment}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map(dept => (
                  <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterYear} onValueChange={setFilterYear}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {graduationYears.map(year => (
                  <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterIndustry} onValueChange={setFilterIndustry}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Industries</SelectItem>
                {industries.map(industry => (
                  <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Alumni Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAlumni.map((alumni) => (
            <Card key={alumni.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{alumni.name}</h3>
                      <p className="text-sm text-gray-600">{alumni.studentId}</p>
                      <p className="text-sm text-gray-600">{alumni.degree}</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">
                      {alumni.graduationYear}
                    </Badge>
                  </div>

                  {alumni.currentCompany && (
                    <div className="space-y-1">
                      <p className="font-normal text-sm">{alumni.currentPosition}</p>
                      <p className="text-sm text-gray-600">{alumni.currentCompany}</p>
                      {alumni.industry && (
                        <Badge className={getIndustryColor(alumni.industry)} variant="outline">
                          {alumni.industry}
                        </Badge>
                      )}
                    </div>
                  )}

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">{alumni.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">{alumni.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">{alumni.phone}</span>
                    </div>
                  </div>

                  {alumni.achievements.length > 0 && (
                    <div>
                      <p className="font-normal text-sm mb-1">Achievements</p>
                      <div className="space-y-1">
                        {alumni.achievements.slice(0, 2).map((achievement, index) => (
                          <p key={index} className="text-xs text-gray-600 bg-gray-50 p-1 rounded">
                            {achievement}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Mail className="h-3 w-3 mr-1" />
                      Contact
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setSelectedAlumni(alumni)}>
                      <Edit className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAlumni.map((alumni) => (
            <Card key={alumni.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <div>
                        <h3 className="font-semibold text-lg">{alumni.name}</h3>
                        <p className="text-sm text-gray-600">{alumni.studentId} • {alumni.degree}</p>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">
                        {alumni.graduationYear}
                      </Badge>
                      {alumni.industry && (
                        <Badge className={getIndustryColor(alumni.industry)}>
                          {alumni.industry}
                        </Badge>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Current Role</p>
                        <p className="font-normal">{alumni.currentPosition || 'Not specified'}</p>
                        <p className="text-gray-600">{alumni.currentCompany || 'Not specified'}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Location</p>
                        <p className="font-normal">{alumni.location}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Contact</p>
                        <p className="font-normal">{alumni.email}</p>
                        <p className="text-gray-600">{alumni.phone}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Last Updated</p>
                        <p className="font-normal">{alumni.lastUpdated.toLocaleDateString()}</p>
                      </div>
                    </div>

                    {alumni.achievements.length > 0 && (
                      <div className="mt-3">
                        <p className="font-normal text-sm mb-1">Key Achievements</p>
                        <div className="flex flex-wrap gap-1">
                          {alumni.achievements.slice(0, 3).map((achievement, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {achievement}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <Button size="sm" variant="outline">
                      <Mail className="h-3 w-3 mr-1" />
                      Contact
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setSelectedAlumni(alumni)}>
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {filteredAlumni.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">No alumni found</h3>
            <p className="text-gray-500">Try adjusting your search or filters.</p>
          </CardContent>
        </Card>
      )}

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Alumni by Industry</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(statistics.byIndustry)
                .sort(([,a], [,b]) => b - a)
                .slice(0, 5)
                .map(([industry, count]) => (
                <div key={industry} className="flex items-center justify-between">
                  <span className="text-sm">{industry}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(count / statistics.totalAlumni) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-normal w-8">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alumni by Location</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(statistics.byLocation)
                .sort(([,a], [,b]) => b - a)
                .slice(0, 5)
                .map(([location, count]) => (
                <div key={location} className="flex items-center justify-between">
                  <span className="text-sm">{location}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${(count / statistics.totalAlumni) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-normal w-8">{count}</span>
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
