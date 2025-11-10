'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { Shield, FileText, Award, Database, Eye, Settings, Download, CheckCircle, AlertTriangle, Clock, Calendar, Upload } from 'lucide-react'

interface ComplianceReport {
  id: string
  title: string
  type: 'NAAC' | 'UGC' | 'AICTE' | 'NBA' | 'Internal'
  status: 'draft' | 'submitted' | 'approved' | 'rejected' | 'pending_review'
  dueDate: string
  submissionDate?: string
  approvalDate?: string
  assignedTo: string
  description: string
  documents: string[]
  score?: number
  feedback?: string
}

interface Accreditation {
  id: string
  body: 'NAAC' | 'NBA' | 'UGC' | 'AICTE'
  grade: string
  validFrom: string
  validUntil: string
  status: 'active' | 'expired' | 'under_review' | 'suspended'
  nextReview: string
  criteria: {
    name: string
    score: number
    maxScore: number
    status: 'excellent' | 'good' | 'satisfactory' | 'needs_improvement'
  }[]
}

interface AuditLog {
  id: string
  timestamp: string
  user: string
  action: string
  module: string
  details: string
  ipAddress: string
  userAgent: string
  severity: 'low' | 'medium' | 'high' | 'critical'
}

export default function ComplianceManagementPage() {
  const [reports, setReports] = useState<ComplianceReport[]>([])
  const [accreditations, setAccreditations] = useState<Accreditation[]>([])
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([])
  const [activeTab, setActiveTab] = useState<'overview' | 'reports' | 'accreditation' | 'audit' | 'privacy'>('overview')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockReports: ComplianceReport[] = [
      {
        id: '1',
        title: 'NAAC Self Study Report 2024',
        type: 'NAAC',
        status: 'pending_review',
        dueDate: '2024-06-30',
        submissionDate: '2024-03-15',
        assignedTo: 'Dr. Rajesh Kumar',
        description: 'Comprehensive self-study report for NAAC accreditation renewal',
        documents: ['SSR_2024.pdf', 'Supporting_Documents.zip', 'Financial_Statements.pdf'],
        score: 3.2
      },
      {
        id: '2',
        title: 'UGC Annual Report 2023-24',
        type: 'UGC',
        status: 'approved',
        dueDate: '2024-04-30',
        submissionDate: '2024-04-25',
        approvalDate: '2024-05-10',
        assignedTo: 'Prof. Priya Sharma',
        description: 'Annual compliance report for UGC guidelines',
        documents: ['UGC_Annual_Report_2024.pdf'],
        score: 95
      },
      {
        id: '3',
        title: 'AICTE Mandatory Disclosure',
        type: 'AICTE',
        status: 'draft',
        dueDate: '2024-07-15',
        assignedTo: 'Dr. Amit Patel',
        description: 'Mandatory disclosure requirements for AICTE approval',
        documents: []
      }
    ]

    const mockAccreditations: Accreditation[] = [
      {
        id: '1',
        body: 'NAAC',
        grade: 'A+',
        validFrom: '2019-06-15',
        validUntil: '2024-06-15',
        status: 'under_review',
        nextReview: '2024-06-30',
        criteria: [
          { name: 'Curricular Aspects', score: 3.4, maxScore: 4.0, status: 'excellent' },
          { name: 'Teaching-Learning', score: 3.2, maxScore: 4.0, status: 'good' },
          { name: 'Research & Innovation', score: 2.8, maxScore: 4.0, status: 'satisfactory' },
          { name: 'Infrastructure', score: 3.6, maxScore: 4.0, status: 'excellent' },
          { name: 'Student Support', score: 3.1, maxScore: 4.0, status: 'good' },
          { name: 'Governance', score: 3.3, maxScore: 4.0, status: 'good' },
          { name: 'Institutional Values', score: 3.5, maxScore: 4.0, status: 'excellent' }
        ]
      },
      {
        id: '2',
        body: 'NBA',
        grade: 'Tier-I',
        validFrom: '2022-01-01',
        validUntil: '2025-12-31',
        status: 'active',
        nextReview: '2025-06-01',
        criteria: [
          { name: 'Program Outcomes', score: 85, maxScore: 100, status: 'excellent' },
          { name: 'Curriculum Design', score: 78, maxScore: 100, status: 'good' },
          { name: 'Faculty Qualifications', score: 82, maxScore: 100, status: 'good' },
          { name: 'Infrastructure', score: 88, maxScore: 100, status: 'excellent' }
        ]
      }
    ]

    const mockAuditLogs: AuditLog[] = [
      {
        id: '1',
        timestamp: '2024-03-10T10:30:00Z',
        user: 'admin@college.edu',
        action: 'Student Record Modified',
        module: 'Student Management',
        details: 'Updated student STU001 grade information',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        severity: 'medium'
      },
      {
        id: '2',
        timestamp: '2024-03-10T09:15:00Z',
        user: 'faculty@college.edu',
        action: 'Grade Submission',
        module: 'Academic Management',
        details: 'Submitted grades for CS301 - Data Structures',
        ipAddress: '192.168.1.105',
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
        severity: 'low'
      },
      {
        id: '3',
        timestamp: '2024-03-10T08:45:00Z',
        user: 'system',
        action: 'Failed Login Attempt',
        module: 'Authentication',
        details: 'Multiple failed login attempts from IP 203.0.113.1',
        ipAddress: '203.0.113.1',
        userAgent: 'Unknown',
        severity: 'high'
      }
    ]

    setTimeout(() => {
      setReports(mockReports)
      setAccreditations(mockAccreditations)
      setAuditLogs(mockAuditLogs)
      setLoading(false)
    }, 1000)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': case 'active': return 'text-green-600 bg-green-100'
      case 'submitted': case 'pending_review': case 'under_review': return 'text-yellow-600 bg-yellow-100'
      case 'draft': return 'text-gray-600 bg-gray-100'
      case 'rejected': case 'expired': case 'suspended': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-600 bg-green-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'high': return 'text-orange-600 bg-orange-100'
      case 'critical': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getCriteriaColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-green-600 bg-green-100'
      case 'good': return 'text-blue-600 bg-blue-100'
      case 'satisfactory': return 'text-yellow-600 bg-yellow-100'
      case 'needs_improvement': return 'text-red-600 bg-red-100'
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
              <Shield className="h-6 w-6 mr-2 text-blue-600" />
              Compliance & Accreditation
            </h1>
            <p className="text-gray-600 mt-1">UGC/AICTE/NAAC compliance tracking and regulatory management</p>
          </div>
          <div className="flex space-x-2">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Download className="h-4 w-4 mr-2" />
              Export Reports
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Upload className="h-4 w-4 mr-2" />
              Submit Report
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex space-x-4">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'reports', label: 'Compliance Reports' },
            { id: 'accreditation', label: 'Accreditation Status' },
            { id: 'audit', label: 'Audit Trail' },
            { id: 'privacy', label: 'Data Privacy' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg font-normal transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6">
        {activeTab === 'overview' && (
          <>
            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Reports</p>
                      <p className="text-2xl font-medium text-blue-600">{reports.length}</p>
                    </div>
                    <FileText className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Accreditations</p>
                      <p className="text-2xl font-medium text-green-600">{accreditations.filter(a => a.status === 'active').length}</p>
                    </div>
                    <Award className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Audit Logs Today</p>
                      <p className="text-2xl font-medium text-purple-600">{auditLogs.length}</p>
                    </div>
                    <Eye className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Compliance Score</p>
                      <p className="text-2xl font-medium text-orange-600">92%</p>
                    </div>
                    <Shield className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="border-gray-200 mb-8">
              <CardHeader>
                <CardTitle className="text-gray-900">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col">
                    <FileText className="h-6 w-6 mb-2" />
                    Generate NAAC Report
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Award className="h-6 w-6 mb-2" />
                    Check Accreditation
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Eye className="h-6 w-6 mb-2" />
                    View Audit Logs
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Shield className="h-6 w-6 mb-2" />
                    Privacy Assessment
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Recent Compliance Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <div className="font-normal text-gray-900">UGC Annual Report Approved</div>
                      <div className="text-sm text-gray-600">Submitted on April 25, 2024 • Approved on May 10, 2024</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg">
                    <Clock className="h-5 w-5 text-yellow-600" />
                    <div>
                      <div className="font-normal text-gray-900">NAAC Self Study Report Under Review</div>
                      <div className="text-sm text-gray-600">Submitted on March 15, 2024 • Awaiting peer team visit</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-orange-600" />
                    <div>
                      <div className="font-normal text-gray-900">AICTE Disclosure Due Soon</div>
                      <div className="text-sm text-gray-600">Due date: July 15, 2024 • Status: Draft</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === 'reports' && (
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Compliance Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reports.map((report) => (
                  <div key={report.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{report.title}</h3>
                        <p className="text-gray-600">{report.description}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-1 rounded-full text-xs font-normal bg-blue-100 text-blue-800">
                          {report.type}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-normal ${getStatusColor(report.status)}`}>
                          {report.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <label className="text-sm font-normal text-gray-600">Assigned To</label>
                        <p className="text-gray-900">{report.assignedTo}</p>
                      </div>
                      <div>
                        <label className="text-sm font-normal text-gray-600">Due Date</label>
                        <p className="text-gray-900">{new Date(report.dueDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <label className="text-sm font-normal text-gray-600">Submission Date</label>
                        <p className="text-gray-900">
                          {report.submissionDate ? new Date(report.submissionDate).toLocaleDateString() : 'Not submitted'}
                        </p>
                      </div>
                    </div>

                    {report.documents.length > 0 && (
                      <div className="mb-4">
                        <label className="text-sm font-normal text-gray-600 block mb-2">Documents</label>
                        <div className="flex flex-wrap gap-2">
                          {report.documents.map((doc, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">
                              {doc}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                      {report.status === 'draft' && (
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                          Submit Report
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'accreditation' && (
          <div className="space-y-6">
            {accreditations.map((accreditation) => (
              <Card key={accreditation.id} className="border-gray-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-gray-900">{accreditation.body} Accreditation</CardTitle>
                      <p className="text-gray-600">Grade: {accreditation.grade}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-normal ${getStatusColor(accreditation.status)}`}>
                      {accreditation.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div>
                      <label className="text-sm font-normal text-gray-600">Valid From</label>
                      <p className="text-gray-900">{new Date(accreditation.validFrom).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <label className="text-sm font-normal text-gray-600">Valid Until</label>
                      <p className="text-gray-900">{new Date(accreditation.validUntil).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <label className="text-sm font-normal text-gray-600">Next Review</label>
                      <p className="text-gray-900">{new Date(accreditation.nextReview).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Assessment Criteria</h4>
                    <div className="space-y-3">
                      {accreditation.criteria.map((criterion, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div className="flex-1">
                            <div className="font-normal text-gray-900">{criterion.name}</div>
                            <div className="text-sm text-gray-600">
                              Score: {criterion.score}/{criterion.maxScore}
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="w-32 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${(criterion.score / criterion.maxScore) * 100}%` }}
                              ></div>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-normal ${getCriteriaColor(criterion.status)}`}>
                              {criterion.status.replace('_', ' ').toUpperCase()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'audit' && (
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Audit Trail</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Timestamp</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">User</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Action</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Module</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Severity</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{new Date(log.timestamp).toLocaleString()}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{log.user}</div>
                          <div className="text-sm text-gray-600">{log.ipAddress}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-normal text-gray-900">{log.action}</div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="px-2 py-1 rounded-full text-xs font-normal bg-gray-100 text-gray-800">
                            {log.module}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-normal ${getSeverityColor(log.severity)}`}>
                            {log.severity.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{log.details}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Data Privacy & Protection</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Privacy Compliance Status</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <span className="text-gray-900">GDPR Compliance</span>
                        <span className="px-2 py-1 rounded-full text-xs font-normal text-green-600 bg-green-100">COMPLIANT</span>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <span className="text-gray-900">Data Encryption</span>
                        <span className="px-2 py-1 rounded-full text-xs font-normal text-green-600 bg-green-100">ACTIVE</span>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <span className="text-gray-900">Access Controls</span>
                        <span className="px-2 py-1 rounded-full text-xs font-normal text-green-600 bg-green-100">ENABLED</span>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <span className="text-gray-900">Data Backup</span>
                        <span className="px-2 py-1 rounded-full text-xs font-normal text-green-600 bg-green-100">AUTOMATED</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Data Subject Rights</h3>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <Database className="h-4 w-4 mr-2" />
                        Process Data Subject Request
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Shield className="h-4 w-4 mr-2" />
                        Generate Privacy Impact Assessment
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <FileText className="h-4 w-4 mr-2" />
                        Export Data Processing Records
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Settings className="h-4 w-4 mr-2" />
                        Configure Privacy Settings
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
