'use client'

import { useState } from 'react'
import { 
  Shield, 
  Eye, 
  Search, 
  Filter, 
  Download, 
  AlertTriangle, 
  Clock, 
  User, 
  Activity,
  Database,
  Lock,
  Unlock,
  FileText,
  Calendar,
  MapPin,
  Smartphone,
  Monitor,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Badge } from '../../ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/table'
import { Alert, AlertDescription, AlertTitle } from '../../ui/alert'

interface AuditLog {
  id: string
  timestamp: string
  userId: string
  userName: string
  action: string
  resource: string
  resourceId: string
  ipAddress: string
  userAgent: string
  location: string
  status: 'success' | 'failure' | 'warning'
  details: string
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  category: 'authentication' | 'data-access' | 'data-modification' | 'system' | 'security'
}

interface SecurityAlert {
  id: string
  type: 'suspicious-login' | 'data-breach' | 'unauthorized-access' | 'policy-violation'
  severity: 'low' | 'medium' | 'high' | 'critical'
  timestamp: string
  description: string
  userId?: string
  userName?: string
  ipAddress: string
  status: 'open' | 'investigating' | 'resolved' | 'false-positive'
  assignedTo?: string
}

interface ComplianceReport {
  id: string
  name: string
  period: string
  generatedDate: string
  status: 'generating' | 'completed' | 'failed'
  recordsCount: number
  fileSize: string
}

export function AuditTrailSystem() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState<string>('all')
  const [filterRisk, setFilterRisk] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [dateRange, setDateRange] = useState<string>('7d')

  const auditLogs: AuditLog[] = [
    {
      id: '1',
      timestamp: '2024-01-20T14:30:00Z',
      userId: 'admin001',
      userName: 'John Smith',
      action: 'Login Attempt',
      resource: 'Authentication System',
      resourceId: 'auth-001',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      location: 'Mumbai, India',
      status: 'success',
      details: 'Successful login with 2FA',
      riskLevel: 'low',
      category: 'authentication'
    },
    {
      id: '2',
      timestamp: '2024-01-20T14:25:00Z',
      userId: 'faculty123',
      userName: 'Dr. Sarah Wilson',
      action: 'Student Grade Update',
      resource: 'Academic Records',
      resourceId: 'grade-456',
      ipAddress: '10.0.0.45',
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      location: 'Delhi, India',
      status: 'success',
      details: 'Updated final grade for student ID: STU789',
      riskLevel: 'medium',
      category: 'data-modification'
    },
    {
      id: '3',
      timestamp: '2024-01-20T14:20:00Z',
      userId: 'unknown',
      userName: 'Unknown User',
      action: 'Failed Login',
      resource: 'Authentication System',
      resourceId: 'auth-001',
      ipAddress: '203.0.113.195',
      userAgent: 'curl/7.68.0',
      location: 'Unknown',
      status: 'failure',
      details: 'Multiple failed login attempts detected',
      riskLevel: 'high',
      category: 'security'
    },
    {
      id: '4',
      timestamp: '2024-01-20T14:15:00Z',
      userId: 'student456',
      userName: 'Alice Johnson',
      action: 'Document Download',
      resource: 'Document Repository',
      resourceId: 'doc-789',
      ipAddress: '192.168.1.150',
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',
      location: 'Bangalore, India',
      status: 'success',
      details: 'Downloaded transcript PDF',
      riskLevel: 'low',
      category: 'data-access'
    },
    {
      id: '5',
      timestamp: '2024-01-20T14:10:00Z',
      userId: 'admin001',
      userName: 'John Smith',
      action: 'User Account Creation',
      resource: 'User Management',
      resourceId: 'user-new-001',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      location: 'Mumbai, India',
      status: 'success',
      details: 'Created new faculty account for Dr. Michael Brown',
      riskLevel: 'medium',
      category: 'system'
    }
  ]

  const securityAlerts: SecurityAlert[] = [
    {
      id: '1',
      type: 'suspicious-login',
      severity: 'high',
      timestamp: '2024-01-20T14:20:00Z',
      description: 'Multiple failed login attempts from suspicious IP address',
      ipAddress: '203.0.113.195',
      status: 'investigating',
      assignedTo: 'Security Team'
    },
    {
      id: '2',
      type: 'unauthorized-access',
      severity: 'medium',
      timestamp: '2024-01-20T13:45:00Z',
      description: 'Access attempt to restricted student records',
      userId: 'faculty789',
      userName: 'Dr. Robert Davis',
      ipAddress: '10.0.0.78',
      status: 'resolved',
      assignedTo: 'Compliance Officer'
    },
    {
      id: '3',
      type: 'policy-violation',
      severity: 'low',
      timestamp: '2024-01-20T12:30:00Z',
      description: 'Password policy violation detected',
      userId: 'student123',
      userName: 'Bob Wilson',
      ipAddress: '192.168.1.200',
      status: 'open'
    }
  ]

  const complianceReports: ComplianceReport[] = [
    {
      id: '1',
      name: 'Monthly Audit Report - January 2024',
      period: '2024-01-01 to 2024-01-31',
      generatedDate: '2024-01-20T10:00:00Z',
      status: 'completed',
      recordsCount: 15420,
      fileSize: '2.3 MB'
    },
    {
      id: '2',
      name: 'Security Incident Report - Q4 2023',
      period: '2023-10-01 to 2023-12-31',
      generatedDate: '2024-01-15T09:30:00Z',
      status: 'completed',
      recordsCount: 8965,
      fileSize: '1.8 MB'
    },
    {
      id: '3',
      name: 'Data Access Report - Weekly',
      period: '2024-01-14 to 2024-01-20',
      generatedDate: '2024-01-20T08:00:00Z',
      status: 'generating',
      recordsCount: 0,
      fileSize: '-'
    }
  ]

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.resource.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || log.category === filterCategory
    const matchesRisk = filterRisk === 'all' || log.riskLevel === filterRisk
    const matchesStatus = filterStatus === 'all' || log.status === filterStatus
    return matchesSearch && matchesCategory && matchesRisk && matchesStatus
  })

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'critical': return 'bg-red-100 text-red-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800'
      case 'failure': return 'bg-red-100 text-red-800'
      case 'warning': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const exportAuditLog = () => {
    // Simulate export functionality
    console.log('Exporting audit log...')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-medium tracking-tight">Audit Trail System</h2>
          <p className="text-muted-foreground">
            Comprehensive logging and security monitoring
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportAuditLog}>
            <Download className="mr-2 h-4 w-4" />
            Export Logs
          </Button>
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Security Alerts */}
      <div className="grid gap-4">
        {securityAlerts.filter(alert => alert.status === 'open' || alert.status === 'investigating').map((alert) => (
          <Alert key={alert.id} className="border-l-4 border-l-red-500">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle className="flex items-center justify-between">
              <span>Security Alert: {alert.type.replace('-', ' ').toUpperCase()}</span>
              <Badge className={getSeverityColor(alert.severity)}>
                {alert.severity.toUpperCase()}
              </Badge>
            </AlertTitle>
            <AlertDescription>
              {alert.description}
              {alert.userName && ` - User: ${alert.userName}`}
              <br />
              <span className="text-xs text-muted-foreground">
                IP: {alert.ipAddress} | {new Date(alert.timestamp).toLocaleString()}
              </span>
            </AlertDescription>
          </Alert>
        ))}
      </div>

      <Tabs defaultValue="logs" className="space-y-4">
        <TabsList>
          <TabsTrigger value="logs">Audit Logs</TabsTrigger>
          <TabsTrigger value="alerts">Security Alerts</TabsTrigger>
          <TabsTrigger value="reports">Compliance Reports</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="logs" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Filter Audit Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <Input
                    placeholder="Search logs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="authentication">Authentication</SelectItem>
                    <SelectItem value="data-access">Data Access</SelectItem>
                    <SelectItem value="data-modification">Data Modification</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                    <SelectItem value="security">Security</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterRisk} onValueChange={setFilterRisk}>
                  <SelectTrigger>
                    <SelectValue placeholder="Risk Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Risk Levels</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="failure">Failure</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Date Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1d">Last 24 Hours</SelectItem>
                    <SelectItem value="7d">Last 7 Days</SelectItem>
                    <SelectItem value="30d">Last 30 Days</SelectItem>
                    <SelectItem value="90d">Last 90 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Audit Logs Table */}
          <Card>
            <CardHeader>
              <CardTitle>Audit Logs ({filteredLogs.length} records)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Resource</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Risk</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLogs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="font-mono text-xs">
                          {new Date(log.timestamp).toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <User className="mr-2 h-4 w-4" />
                            <div>
                              <div className="font-normal">{log.userName}</div>
                              <div className="text-xs text-muted-foreground">{log.userId}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <Activity className="mr-2 h-4 w-4" />
                            {log.action}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <Database className="mr-2 h-4 w-4" />
                            <div>
                              <div className="font-normal">{log.resource}</div>
                              <div className="text-xs text-muted-foreground">{log.resourceId}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(log.status)}>
                            {log.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getRiskColor(log.riskLevel)}>
                            {log.riskLevel}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <MapPin className="mr-1 h-3 w-3" />
                            <div className="text-xs">
                              <div>{log.location}</div>
                              <div className="text-muted-foreground">{log.ipAddress}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs">
                          <div className="text-xs truncate" title={log.details}>
                            {log.details}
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

        <TabsContent value="alerts" className="space-y-4">
          {/* Security Alerts */}
          <div className="grid gap-4">
            {securityAlerts.map((alert) => (
              <Card key={alert.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <Shield className="mr-2 h-5 w-5" />
                      {alert.type.replace('-', ' ').toUpperCase()}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge className={getSeverityColor(alert.severity)}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                      <Badge variant="outline">
                        {alert.status.replace('-', ' ')}
                      </Badge>
                    </div>
                  </div>
                  <CardDescription>
                    {new Date(alert.timestamp).toLocaleString()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">{alert.description}</p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {alert.userName && (
                      <div>
                        <span className="font-normal">User:</span> {alert.userName}
                      </div>
                    )}
                    <div>
                      <span className="font-normal">IP Address:</span> {alert.ipAddress}
                    </div>
                    {alert.assignedTo && (
                      <div>
                        <span className="font-normal">Assigned To:</span> {alert.assignedTo}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm">Investigate</Button>
                    <Button size="sm" variant="outline">Mark Resolved</Button>
                    <Button size="sm" variant="ghost">False Positive</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          {/* Compliance Reports */}
          <div className="grid gap-4">
            {complianceReports.map((report) => (
              <Card key={report.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <FileText className="mr-2 h-5 w-5" />
                      {report.name}
                    </CardTitle>
                    <Badge className={
                      report.status === 'completed' ? 'bg-green-100 text-green-800' :
                      report.status === 'generating' ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'
                    }>
                      {report.status}
                    </Badge>
                  </div>
                  <CardDescription>
                    Period: {report.period}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-normal">Generated:</span><br />
                      {new Date(report.generatedDate).toLocaleString()}
                    </div>
                    <div>
                      <span className="font-normal">Records:</span><br />
                      {report.recordsCount.toLocaleString()}
                    </div>
                    <div>
                      <span className="font-normal">File Size:</span><br />
                      {report.fileSize}
                    </div>
                  </div>
                  {report.status === 'completed' && (
                    <div className="flex gap-2 mt-4">
                      <Button size="sm">
                        <Download className="mr-1 h-4 w-4" />
                        Download
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="mr-1 h-4 w-4" />
                        Preview
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          {/* Analytics Dashboard */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-normal">Total Logs Today</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-medium">1,234</div>
                <p className="text-xs text-muted-foreground">
                  +15% from yesterday
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-normal">Security Alerts</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-medium">23</div>
                <p className="text-xs text-muted-foreground">
                  3 critical, 8 high priority
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-normal">Failed Logins</CardTitle>
                <Lock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-medium">45</div>
                <p className="text-xs text-muted-foreground">
                  -12% from last week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-normal">Data Access Events</CardTitle>
                <Database className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-medium">892</div>
                <p className="text-xs text-muted-foreground">
                  Normal activity levels
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
