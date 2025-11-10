'use client'

import { useState } from 'react'
import { 
  Shield, 
  Eye, 
  EyeOff, 
  Download, 
  Trash2, 
  Edit, 
  Lock, 
  Unlock, 
  UserCheck, 
  UserX, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Search, 
  Filter,
  Settings,
  Database,
  Key,
  Globe,
  Mail,
  Phone,
  Calendar,
  MapPin,
  CreditCard
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Badge } from '../../ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/table'
import { Switch } from '../../ui/switch'
import { Progress } from '../../ui/progress'
import { Alert, AlertDescription, AlertTitle } from '../../ui/alert'
import { Checkbox } from '../../ui/checkbox'

interface DataSubject {
  id: string
  name: string
  email: string
  phone: string
  role: 'student' | 'faculty' | 'staff' | 'parent' | 'alumni'
  registrationDate: string
  lastActivity: string
  consentStatus: 'granted' | 'withdrawn' | 'pending'
  dataCategories: string[]
  retentionPeriod: string
  location: string
}

interface ConsentRecord {
  id: string
  subjectId: string
  subjectName: string
  purpose: string
  dataTypes: string[]
  consentDate: string
  expiryDate: string
  status: 'active' | 'expired' | 'withdrawn'
  legalBasis: string
  withdrawnDate?: string
}

interface DataRequest {
  id: string
  type: 'access' | 'rectification' | 'erasure' | 'portability' | 'restriction'
  subjectId: string
  subjectName: string
  subjectEmail: string
  requestDate: string
  dueDate: string
  status: 'pending' | 'in-progress' | 'completed' | 'rejected'
  description: string
  assignedTo?: string
  completedDate?: string
  rejectionReason?: string
}

interface DataCategory {
  id: string
  name: string
  description: string
  sensitivity: 'low' | 'medium' | 'high' | 'critical'
  retentionPeriod: string
  legalBasis: string
  dataFields: string[]
  accessLevel: 'public' | 'internal' | 'restricted' | 'confidential'
}

export function DataPrivacyControls() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState<string>('all')
  const [filterConsent, setFilterConsent] = useState<string>('all')
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([])

  const dataSubjects: DataSubject[] = [
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@university.edu',
      phone: '+91-9876543210',
      role: 'student',
      registrationDate: '2023-08-15',
      lastActivity: '2024-01-20',
      consentStatus: 'granted',
      dataCategories: ['Academic Records', 'Personal Information', 'Financial Data'],
      retentionPeriod: '7 years',
      location: 'Mumbai, India'
    },
    {
      id: '2',
      name: 'Dr. Sarah Wilson',
      email: 'sarah.wilson@university.edu',
      phone: '+91-9876543211',
      role: 'faculty',
      registrationDate: '2020-06-01',
      lastActivity: '2024-01-19',
      consentStatus: 'granted',
      dataCategories: ['Employment Records', 'Personal Information', 'Research Data'],
      retentionPeriod: '10 years',
      location: 'Delhi, India'
    },
    {
      id: '3',
      name: 'Alice Johnson',
      email: 'alice.johnson@gmail.com',
      phone: '+91-9876543212',
      role: 'parent',
      registrationDate: '2023-09-10',
      lastActivity: '2024-01-18',
      consentStatus: 'pending',
      dataCategories: ['Contact Information', 'Emergency Contacts'],
      retentionPeriod: '5 years',
      location: 'Bangalore, India'
    }
  ]

  const consentRecords: ConsentRecord[] = [
    {
      id: '1',
      subjectId: '1',
      subjectName: 'John Smith',
      purpose: 'Academic Record Management',
      dataTypes: ['Name', 'Email', 'Academic Performance', 'Attendance'],
      consentDate: '2023-08-15',
      expiryDate: '2025-08-15',
      status: 'active',
      legalBasis: 'Legitimate Interest'
    },
    {
      id: '2',
      subjectId: '1',
      subjectName: 'John Smith',
      purpose: 'Marketing Communications',
      dataTypes: ['Name', 'Email', 'Phone'],
      consentDate: '2023-08-15',
      expiryDate: '2024-08-15',
      status: 'withdrawn',
      legalBasis: 'Consent',
      withdrawnDate: '2024-01-10'
    },
    {
      id: '3',
      subjectId: '2',
      subjectName: 'Dr. Sarah Wilson',
      purpose: 'Employment Management',
      dataTypes: ['Name', 'Email', 'Employment History', 'Salary Information'],
      consentDate: '2020-06-01',
      expiryDate: '2030-06-01',
      status: 'active',
      legalBasis: 'Contract'
    }
  ]

  const dataRequests: DataRequest[] = [
    {
      id: '1',
      type: 'access',
      subjectId: '1',
      subjectName: 'John Smith',
      subjectEmail: 'john.smith@university.edu',
      requestDate: '2024-01-15',
      dueDate: '2024-02-14',
      status: 'in-progress',
      description: 'Request for all personal data held by the university',
      assignedTo: 'Privacy Officer'
    },
    {
      id: '2',
      type: 'erasure',
      subjectId: '3',
      subjectName: 'Alice Johnson',
      subjectEmail: 'alice.johnson@gmail.com',
      requestDate: '2024-01-18',
      dueDate: '2024-02-17',
      status: 'pending',
      description: 'Request to delete all personal data as child has graduated'
    },
    {
      id: '3',
      type: 'rectification',
      subjectId: '2',
      subjectName: 'Dr. Sarah Wilson',
      subjectEmail: 'sarah.wilson@university.edu',
      requestDate: '2024-01-10',
      dueDate: '2024-02-09',
      status: 'completed',
      description: 'Update contact information and emergency contacts',
      assignedTo: 'HR Department',
      completedDate: '2024-01-12'
    }
  ]

  const dataCategories: DataCategory[] = [
    {
      id: '1',
      name: 'Personal Information',
      description: 'Basic personal identifiers and contact information',
      sensitivity: 'medium',
      retentionPeriod: '5 years after graduation/employment end',
      legalBasis: 'Legitimate Interest',
      dataFields: ['Name', 'Email', 'Phone', 'Address', 'Date of Birth'],
      accessLevel: 'internal'
    },
    {
      id: '2',
      name: 'Academic Records',
      description: 'Educational performance and academic history',
      sensitivity: 'high',
      retentionPeriod: '7 years after graduation',
      legalBasis: 'Legitimate Interest',
      dataFields: ['Grades', 'Transcripts', 'Attendance', 'Disciplinary Records'],
      accessLevel: 'restricted'
    },
    {
      id: '3',
      name: 'Financial Data',
      description: 'Fee payments, scholarships, and financial aid information',
      sensitivity: 'critical',
      retentionPeriod: '10 years for audit purposes',
      legalBasis: 'Legal Obligation',
      dataFields: ['Fee Records', 'Payment History', 'Bank Details', 'Scholarship Info'],
      accessLevel: 'confidential'
    },
    {
      id: '4',
      name: 'Health Information',
      description: 'Medical records and health-related data',
      sensitivity: 'critical',
      retentionPeriod: '8 years after last treatment',
      legalBasis: 'Vital Interests',
      dataFields: ['Medical History', 'Vaccination Records', 'Disability Information'],
      accessLevel: 'confidential'
    }
  ]

  const filteredSubjects = dataSubjects.filter(subject => {
    const matchesSearch = subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         subject.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'all' || subject.role === filterRole
    const matchesConsent = filterConsent === 'all' || subject.consentStatus === filterConsent
    return matchesSearch && matchesRole && matchesConsent
  })

  const getConsentColor = (status: string) => {
    switch (status) {
      case 'granted': return 'bg-green-100 text-green-800'
      case 'withdrawn': return 'bg-red-100 text-red-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getSensitivityColor = (sensitivity: string) => {
    switch (sensitivity) {
      case 'critical': return 'bg-red-100 text-red-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getRequestStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'in-progress': return 'bg-blue-100 text-blue-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleSubjectSelection = (subjectId: string, checked: boolean) => {
    if (checked) {
      setSelectedSubjects([...selectedSubjects, subjectId])
    } else {
      setSelectedSubjects(selectedSubjects.filter(id => id !== subjectId))
    }
  }

  const exportDataSubject = (subjectId: string) => {
    console.log(`Exporting data for subject ${subjectId}`)
  }

  const anonymizeDataSubject = (subjectId: string) => {
    console.log(`Anonymizing data for subject ${subjectId}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-medium tracking-tight">Data Privacy Controls</h2>
          <p className="text-muted-foreground">
            GDPR-compliant data protection and privacy management
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Privacy Settings
          </Button>
          <Button>
            <FileText className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Privacy Overview */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Data Subjects</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{dataSubjects.length}</div>
            <p className="text-xs text-muted-foreground">
              Active records in system
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Pending Requests</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">
              {dataRequests.filter(r => r.status === 'pending').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Awaiting processing
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Consent Rate</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">
              {Math.round((dataSubjects.filter(s => s.consentStatus === 'granted').length / dataSubjects.length) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Active consent granted
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Data Categories</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{dataCategories.length}</div>
            <p className="text-xs text-muted-foreground">
              Classified data types
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="subjects" className="space-y-4">
        <TabsList>
          <TabsTrigger value="subjects">Data Subjects</TabsTrigger>
          <TabsTrigger value="consent">Consent Management</TabsTrigger>
          <TabsTrigger value="requests">Privacy Requests</TabsTrigger>
          <TabsTrigger value="categories">Data Categories</TabsTrigger>
        </TabsList>

        <TabsContent value="subjects" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Filter Data Subjects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={filterRole} onValueChange={setFilterRole}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Filter by role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="faculty">Faculty</SelectItem>
                    <SelectItem value="staff">Staff</SelectItem>
                    <SelectItem value="parent">Parent</SelectItem>
                    <SelectItem value="alumni">Alumni</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterConsent} onValueChange={setFilterConsent}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Filter by consent" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Consent Status</SelectItem>
                    <SelectItem value="granted">Granted</SelectItem>
                    <SelectItem value="withdrawn">Withdrawn</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Bulk Actions */}
          {selectedSubjects.length > 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {selectedSubjects.length} subject(s) selected
                  </span>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Download className="mr-1 h-4 w-4" />
                      Export Selected
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="mr-1 h-4 w-4" />
                      Anonymize Selected
                    </Button>
                    <Button size="sm" variant="destructive">
                      <Trash2 className="mr-1 h-4 w-4" />
                      Delete Selected
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Data Subjects Table */}
          <Card>
            <CardHeader>
              <CardTitle>Data Subjects ({filteredSubjects.length} records)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">
                        <Checkbox
                          checked={selectedSubjects.length === filteredSubjects.length}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedSubjects(filteredSubjects.map(s => s.id))
                            } else {
                              setSelectedSubjects([])
                            }
                          }}
                        />
                      </TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Consent Status</TableHead>
                      <TableHead>Data Categories</TableHead>
                      <TableHead>Last Activity</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSubjects.map((subject) => (
                      <TableRow key={subject.id}>
                        <TableCell>
                          <Checkbox
                            checked={selectedSubjects.includes(subject.id)}
                            onCheckedChange={(checked) => 
                              handleSubjectSelection(subject.id, checked as boolean)
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-normal">{subject.name}</div>
                            <div className="text-sm text-muted-foreground">{subject.email}</div>
                            <div className="text-xs text-muted-foreground">{subject.phone}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">
                            {subject.role}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getConsentColor(subject.consentStatus)}>
                            {subject.consentStatus}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            {subject.dataCategories.slice(0, 2).map((category) => (
                              <Badge key={category} variant="outline" className="text-xs">
                                {category}
                              </Badge>
                            ))}
                            {subject.dataCategories.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{subject.dataCategories.length - 2} more
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">
                          {new Date(subject.lastActivity).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button size="sm" variant="ghost" onClick={() => exportDataSubject(subject.id)}>
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => anonymizeDataSubject(subject.id)}>
                              <EyeOff className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="consent" className="space-y-4">
          {/* Consent Records */}
          <Card>
            <CardHeader>
              <CardTitle>Consent Records</CardTitle>
              <CardDescription>
                Manage and track consent for data processing activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead>Purpose</TableHead>
                      <TableHead>Data Types</TableHead>
                      <TableHead>Legal Basis</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Expiry Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {consentRecords.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell>
                          <div className="font-normal">{record.subjectName}</div>
                        </TableCell>
                        <TableCell>{record.purpose}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            {record.dataTypes.slice(0, 2).map((type) => (
                              <Badge key={type} variant="outline" className="text-xs">
                                {type}
                              </Badge>
                            ))}
                            {record.dataTypes.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{record.dataTypes.length - 2} more
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{record.legalBasis}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getConsentColor(record.status)}>
                            {record.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">
                          {new Date(record.expiryDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                            {record.status === 'active' && (
                              <Button size="sm" variant="ghost">
                                <UserX className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requests" className="space-y-4">
          {/* Privacy Requests */}
          <Card>
            <CardHeader>
              <CardTitle>Privacy Requests</CardTitle>
              <CardDescription>
                Handle data subject requests under privacy regulations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request Type</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Request Date</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Assigned To</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dataRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">
                            {request.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-normal">{request.subjectName}</div>
                            <div className="text-sm text-muted-foreground">{request.subjectEmail}</div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">
                          {new Date(request.requestDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-sm">
                          {new Date(request.dueDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Badge className={getRequestStatusColor(request.status)}>
                            {request.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">
                          {request.assignedTo || 'Unassigned'}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button size="sm" variant="ghost">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Edit className="h-4 w-4" />
                            </Button>
                            {request.status === 'completed' && (
                              <Button size="sm" variant="ghost">
                                <Download className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          {/* Data Categories */}
          <div className="grid gap-4">
            {dataCategories.map((category) => (
              <Card key={category.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <Database className="mr-2 h-5 w-5" />
                      {category.name}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge className={getSensitivityColor(category.sensitivity)}>
                        {category.sensitivity.toUpperCase()}
                      </Badge>
                      <Badge variant="outline">
                        {category.accessLevel}
                      </Badge>
                    </div>
                  </div>
                  <CardDescription>
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-sm font-normal">Retention Period:</span>
                      <p className="text-sm text-muted-foreground">{category.retentionPeriod}</p>
                    </div>
                    <div>
                      <span className="text-sm font-normal">Legal Basis:</span>
                      <p className="text-sm text-muted-foreground">{category.legalBasis}</p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <span className="text-sm font-normal">Data Fields:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {category.dataFields.map((field) => (
                        <Badge key={field} variant="outline" className="text-xs">
                          {field}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Edit className="mr-1 h-4 w-4" />
                      Edit Category
                    </Button>
                    <Button size="sm" variant="outline">
                      <Shield className="mr-1 h-4 w-4" />
                      View Access Log
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
