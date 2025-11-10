'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable } from '@college-erp/ui'
import { Shield, AlertTriangle, Eye, Lock, Activity, FileText, Users, Clock } from 'lucide-react'

interface SecurityIncident {
  id: string
  type: string
  severity: string
  description: string
  reportedBy: string
  assignedTo: string
  status: string
  createdAt: string
  resolvedAt: string
}

interface AuditLog {
  id: string
  userId: string
  action: string
  resource: string
  resourceId: string
  ipAddress: string
  userAgent: string
  timestamp: string
}

export default function SecurityManagementPage() {
  const [incidents, setIncidents] = useState<SecurityIncident[]>([])
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    fetchSecurityData()
  }, [])

  const fetchSecurityData = async () => {
    try {
      const [incidentsRes, auditRes] = await Promise.all([
        fetch('/api/security?type=incidents'),
        fetch('/api/security?type=audit_logs')
      ])
      
      const incidentsData = await incidentsRes.json()
      const auditData = await auditRes.json()
      
      setIncidents(incidentsData)
      setAuditLogs(auditData)
    } catch (error) {
      console.error('Error fetching security data:', error)
    } finally {
      setLoading(false)
    }
  }

  const securityStats = [
    {
      title: 'Active Incidents',
      value: incidents.filter(i => i.status === 'OPEN' || i.status === 'IN_PROGRESS').length.toString(),
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'Resolved Today',
      value: incidents.filter(i => 
        i.status === 'RESOLVED' && 
        new Date(i.resolvedAt).toDateString() === new Date().toDateString()
      ).length.toString(),
      icon: Shield,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Critical Alerts',
      value: incidents.filter(i => i.severity === 'CRITICAL' && i.status !== 'RESOLVED').length.toString(),
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'Audit Entries',
      value: auditLogs.filter(log => 
        new Date(log.timestamp).toDateString() === new Date().toDateString()
      ).length.toString(),
      icon: Activity,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
  ]

  const incidentColumns = [
    {
      key: 'type' as keyof SecurityIncident,
      title: 'Type',
      render: (value: string) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value === 'SECURITY_BREACH' ? 'bg-red-100 text-red-800' :
          value === 'DATA_LEAK' ? 'bg-orange-100 text-orange-800' :
          value === 'UNAUTHORIZED_ACCESS' ? 'bg-yellow-100 text-yellow-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value.replace('_', ' ')}
        </span>
      ),
    },
    {
      key: 'severity' as keyof SecurityIncident,
      title: 'Severity',
      render: (value: string) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value === 'CRITICAL' ? 'bg-red-100 text-red-800' :
          value === 'HIGH' ? 'bg-orange-100 text-orange-800' :
          value === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800' :
          'bg-green-100 text-green-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'description' as keyof SecurityIncident,
      title: 'Description',
    },
    {
      key: 'status' as keyof SecurityIncident,
      title: 'Status',
      render: (value: string) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value === 'OPEN' ? 'bg-red-100 text-red-800' :
          value === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-800' :
          value === 'RESOLVED' ? 'bg-green-100 text-green-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value.replace('_', ' ')}
        </span>
      ),
    },
    {
      key: 'createdAt' as keyof SecurityIncident,
      title: 'Reported',
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
  ]

  const auditColumns = [
    {
      key: 'userId' as keyof AuditLog,
      title: 'User ID',
    },
    {
      key: 'action' as keyof AuditLog,
      title: 'Action',
    },
    {
      key: 'resource' as keyof AuditLog,
      title: 'Resource',
    },
    {
      key: 'ipAddress' as keyof AuditLog,
      title: 'IP Address',
    },
    {
      key: 'timestamp' as keyof AuditLog,
      title: 'Timestamp',
      render: (value: string) => new Date(value).toLocaleString(),
    },
  ]

  const recentIncidents = incidents
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  const recentAuditLogs = auditLogs
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 5)

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading security data...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">Security Management</h1>
          <p className="text-muted-foreground">
            Monitor security incidents, audit logs, and system access
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Security Report
          </Button>
          <Button>
            <AlertTriangle className="w-4 h-4 mr-2" />
            Report Incident
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {securityStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-normal text-gray-500">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-medium">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Security Alerts */}
      {incidents.filter(i => i.severity === 'CRITICAL' && i.status !== 'RESOLVED').length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-600 mr-3" />
              <div>
                <h3 className="font-normal text-red-800">Critical Security Alert</h3>
                <p className="text-sm text-red-700">
                  {incidents.filter(i => i.severity === 'CRITICAL' && i.status !== 'RESOLVED').length} critical security incident(s) require immediate attention.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Security Incidents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Recent Security Incidents
            </CardTitle>
            <CardDescription>
              Latest security incidents and their status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentIncidents.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No recent incidents</p>
              ) : (
                recentIncidents.map((incident, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        incident.severity === 'CRITICAL' ? 'bg-red-500' :
                        incident.severity === 'HIGH' ? 'bg-orange-500' :
                        incident.severity === 'MEDIUM' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}></div>
                      <div>
                        <h4 className="font-normal text-sm">{incident.type.replace('_', ' ')}</h4>
                        <p className="text-xs text-gray-500">{incident.description}</p>
                        <p className="text-xs text-gray-400">
                          {new Date(incident.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        incident.status === 'OPEN' ? 'bg-red-100 text-red-800' :
                        incident.status === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {incident.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Audit Logs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="w-5 h-5 mr-2" />
              Recent Audit Logs
            </CardTitle>
            <CardDescription>
              Latest system access and activity logs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentAuditLogs.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No recent audit logs</p>
              ) : (
                recentAuditLogs.map((log, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Activity className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-normal text-sm">{log.action}</h4>
                        <p className="text-xs text-gray-500">
                          {log.resource} • User: {log.userId}
                        </p>
                        <p className="text-xs text-gray-400">
                          {log.ipAddress} • {new Date(log.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Metrics */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Security Score
            </CardTitle>
            <CardDescription>
              Overall system security rating
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-medium text-green-600 mb-2">87%</div>
              <p className="text-sm text-gray-500 mb-4">Security Score</p>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-green-500 h-3 rounded-full" style={{ width: '87%' }}></div>
              </div>
              <div className="mt-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span>Access Control</span>
                  <span className="text-green-600">95%</span>
                </div>
                <div className="flex justify-between">
                  <span>Data Protection</span>
                  <span className="text-green-600">90%</span>
                </div>
                <div className="flex justify-between">
                  <span>Network Security</span>
                  <span className="text-yellow-600">75%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Active Sessions
            </CardTitle>
            <CardDescription>
              Current user sessions and access
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-2 border-b">
                <span className="text-sm">Admin Users</span>
                <span className="font-normal">12</span>
              </div>
              <div className="flex justify-between items-center p-2 border-b">
                <span className="text-sm">Faculty</span>
                <span className="font-normal">45</span>
              </div>
              <div className="flex justify-between items-center p-2 border-b">
                <span className="text-sm">Students</span>
                <span className="font-normal">234</span>
              </div>
              <div className="flex justify-between items-center p-2 border-b">
                <span className="text-sm">Parents</span>
                <span className="font-normal">67</span>
              </div>
              <div className="flex justify-between items-center p-2 font-normal">
                <span className="text-sm">Total Active</span>
                <span>358</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Lock className="w-5 h-5 mr-2" />
              Security Policies
            </CardTitle>
            <CardDescription>
              Current security policy status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { policy: 'Password Policy', status: 'Active', compliance: 95 },
                { policy: 'Two-Factor Auth', status: 'Active', compliance: 78 },
                { policy: 'Session Timeout', status: 'Active', compliance: 100 },
                { policy: 'IP Restrictions', status: 'Partial', compliance: 60 },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-2">
                  <div>
                    <span className="text-sm font-normal">{item.policy}</span>
                    <p className="text-xs text-gray-500">{item.compliance}% compliance</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    item.status === 'Active' ? 'bg-green-100 text-green-800' :
                    item.status === 'Partial' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'incidents', label: 'Security Incidents' },
            { id: 'audit', label: 'Audit Logs' },
            { id: 'policies', label: 'Security Policies' },
            { id: 'monitoring', label: 'Real-time Monitoring' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-normal text-sm ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'incidents' && (
        <Card>
          <CardHeader>
            <CardTitle>Security Incidents</CardTitle>
            <CardDescription>
              All security incidents and their management
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              data={incidents}
              columns={incidentColumns}
              searchable={true}
              pagination={true}
              onRowClick={(incident) => {
                console.log('Selected incident:', incident)
              }}
            />
          </CardContent>
        </Card>
      )}

      {activeTab === 'audit' && (
        <Card>
          <CardHeader>
            <CardTitle>Audit Logs</CardTitle>
            <CardDescription>
              System access and activity audit trail
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              data={auditLogs}
              columns={auditColumns}
              searchable={true}
              pagination={true}
              onRowClick={(log) => {
                console.log('Selected audit log:', log)
              }}
            />
          </CardContent>
        </Card>
      )}

      {activeTab === 'monitoring' && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Real-time Threats</CardTitle>
              <CardDescription>
                Live security threat monitoring
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm">System Status</span>
                  </div>
                  <span className="text-sm font-normal text-green-600">Secure</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                    <span className="text-sm">Failed Login Attempts</span>
                  </div>
                  <span className="text-sm font-normal text-yellow-600">3 in last hour</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <span className="text-sm">Active Monitoring</span>
                  </div>
                  <span className="text-sm font-normal text-blue-600">24/7</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Security Actions</CardTitle>
              <CardDescription>
                Quick security management actions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button className="w-full justify-start">
                  <Lock className="w-4 h-4 mr-2" />
                  Lock All Sessions
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Eye className="w-4 h-4 mr-2" />
                  View Active Sessions
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Emergency Lockdown
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Security Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
