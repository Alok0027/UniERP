'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { Shield, Users, Lock, Key, Eye, AlertTriangle, CheckCircle, Settings, UserCheck, Ban } from 'lucide-react'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'faculty' | 'student' | 'parent' | 'staff'
  status: 'active' | 'inactive' | 'suspended' | 'locked'
  lastLogin: string
  loginAttempts: number
  permissions: string[]
  department?: string
}

interface SecurityLog {
  id: string
  timestamp: string
  event: string
  user: string
  ipAddress: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  description: string
}

interface Permission {
  id: string
  name: string
  description: string
  module: string
  level: 'read' | 'write' | 'admin'
}

export default function SecurityManagementPage() {
  const [users, setUsers] = useState<User[]>([])
  const [securityLogs, setSecurityLogs] = useState<SecurityLog[]>([])
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'permissions' | 'logs' | 'settings'>('overview')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockUsers: User[] = [
      {
        id: '1',
        name: 'Admin User',
        email: 'admin@college.edu',
        role: 'admin',
        status: 'active',
        lastLogin: '2024-03-10T10:30:00Z',
        loginAttempts: 0,
        permissions: ['all_access'],
        department: 'Administration'
      },
      {
        id: '2',
        name: 'Dr. Rajesh Kumar',
        email: 'rajesh.kumar@college.edu',
        role: 'faculty',
        status: 'active',
        lastLogin: '2024-03-10T09:15:00Z',
        loginAttempts: 0,
        permissions: ['view_students', 'manage_grades', 'view_attendance'],
        department: 'Computer Science'
      },
      {
        id: '3',
        name: 'Rahul Sharma',
        email: 'rahul.sharma@student.edu',
        role: 'student',
        status: 'active',
        lastLogin: '2024-03-10T08:45:00Z',
        loginAttempts: 1,
        permissions: ['view_grades', 'view_attendance', 'pay_fees']
      }
    ]

    const mockSecurityLogs: SecurityLog[] = [
      {
        id: '1',
        timestamp: '2024-03-10T10:30:00Z',
        event: 'Login Success',
        user: 'admin@college.edu',
        ipAddress: '192.168.1.100',
        severity: 'low',
        description: 'Successful admin login'
      },
      {
        id: '2',
        timestamp: '2024-03-10T10:25:00Z',
        event: 'Failed Login',
        user: 'unknown@test.com',
        ipAddress: '203.0.113.1',
        severity: 'high',
        description: 'Multiple failed login attempts'
      },
      {
        id: '3',
        timestamp: '2024-03-10T10:20:00Z',
        event: 'Permission Change',
        user: 'admin@college.edu',
        ipAddress: '192.168.1.100',
        severity: 'medium',
        description: 'Updated user permissions for faculty member'
      }
    ]

    const mockPermissions: Permission[] = [
      { id: '1', name: 'View Students', description: 'View student information', module: 'Student Management', level: 'read' },
      { id: '2', name: 'Manage Grades', description: 'Add and modify grades', module: 'Academic', level: 'write' },
      { id: '3', name: 'Financial Reports', description: 'Access financial data', module: 'Finance', level: 'admin' },
      { id: '4', name: 'System Settings', description: 'Modify system configuration', module: 'System', level: 'admin' }
    ]

    setTimeout(() => {
      setUsers(mockUsers)
      setSecurityLogs(mockSecurityLogs)
      setPermissions(mockPermissions)
      setLoading(false)
    }, 1000)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100'
      case 'inactive': return 'text-gray-600 bg-gray-100'
      case 'suspended': return 'text-red-600 bg-red-100'
      case 'locked': return 'text-orange-600 bg-orange-100'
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
              Security Management
            </h1>
            <p className="text-gray-600 mt-1">Access control, permissions, and security monitoring</p>
          </div>
          <div className="flex space-x-2">
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Security Alert
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Settings className="h-4 w-4 mr-2" />
              Security Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex space-x-4">
          {[
            { id: 'overview', label: 'Security Overview' },
            { id: 'users', label: 'User Management' },
            { id: 'permissions', label: 'Permissions' },
            { id: 'logs', label: 'Security Logs' },
            { id: 'settings', label: 'Security Settings' }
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
            {/* Security Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Users</p>
                      <p className="text-2xl font-medium text-green-600">{users.filter(u => u.status === 'active').length}</p>
                    </div>
                    <UserCheck className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Security Alerts</p>
                      <p className="text-2xl font-medium text-red-600">{securityLogs.filter(l => l.severity === 'high' || l.severity === 'critical').length}</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Failed Logins</p>
                      <p className="text-2xl font-medium text-orange-600">{securityLogs.filter(l => l.event === 'Failed Login').length}</p>
                    </div>
                    <Ban className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Security Score</p>
                      <p className="text-2xl font-medium text-blue-600">85%</p>
                    </div>
                    <Shield className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Security Events */}
            <Card className="border-gray-200 mb-8">
              <CardHeader>
                <CardTitle className="text-gray-900">Recent Security Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {securityLogs.slice(0, 5).map((log) => (
                    <div key={log.id} className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg">
                      <div className={`w-3 h-3 rounded-full ${
                        log.severity === 'critical' ? 'bg-red-500' :
                        log.severity === 'high' ? 'bg-orange-500' :
                        log.severity === 'medium' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}></div>
                      <div className="flex-1">
                        <div className="font-normal text-gray-900">{log.event}</div>
                        <div className="text-sm text-gray-600">{log.description}</div>
                        <div className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleString()}</div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-normal ${getSeverityColor(log.severity)}`}>
                        {log.severity.toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Security Recommendations */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Security Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 border border-yellow-200 bg-yellow-50 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    <span className="text-yellow-800">Enable two-factor authentication for admin accounts</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 border border-green-200 bg-green-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-green-800">Password policy is properly configured</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 border border-yellow-200 bg-yellow-50 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    <span className="text-yellow-800">Review user permissions quarterly</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === 'users' && (
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">User Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-normal text-gray-900">User</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Role</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Last Login</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Login Attempts</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div>
                            <div className="font-normal text-gray-900">{user.name}</div>
                            <div className="text-sm text-gray-600">{user.email}</div>
                            {user.department && <div className="text-xs text-gray-500">{user.department}</div>}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="px-2 py-1 rounded-full text-xs font-normal bg-blue-100 text-blue-800">
                            {user.role.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-normal ${getStatusColor(user.status)}`}>
                            {user.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{new Date(user.lastLogin).toLocaleString()}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className={`font-normal ${user.loginAttempts > 3 ? 'text-red-600' : 'text-gray-900'}`}>
                            {user.loginAttempts}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </Button>
                            <Button size="sm" variant="outline">
                              <Lock className="h-3 w-3 mr-1" />
                              Permissions
                            </Button>
                            {user.status === 'active' && (
                              <Button size="sm" variant="outline" className="border-red-300 text-red-700 hover:bg-red-50">
                                <Ban className="h-3 w-3 mr-1" />
                                Suspend
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'permissions' && (
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Permission Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {permissions.map((permission) => (
                  <div key={permission.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{permission.name}</h3>
                        <p className="text-sm text-gray-600">{permission.description}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-normal ${
                        permission.level === 'admin' ? 'text-red-600 bg-red-100' :
                        permission.level === 'write' ? 'text-yellow-600 bg-yellow-100' :
                        'text-green-600 bg-green-100'
                      }`}>
                        {permission.level.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Module: {permission.module}</span>
                      <Button size="sm" variant="outline">
                        <Settings className="h-3 w-3 mr-1" />
                        Configure
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'logs' && (
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Security Audit Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Timestamp</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Event</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">User</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">IP Address</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Severity</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {securityLogs.map((log) => (
                      <tr key={log.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{new Date(log.timestamp).toLocaleString()}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-normal text-gray-900">{log.event}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{log.user}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-gray-900 font-mono text-sm">{log.ipAddress}</div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-normal ${getSeverityColor(log.severity)}`}>
                            {log.severity.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{log.description}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Authentication Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-normal text-gray-900">Two-Factor Authentication</div>
                      <div className="text-sm text-gray-600">Require 2FA for admin accounts</div>
                    </div>
                    <Button variant="outline">Enable</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-normal text-gray-900">Password Policy</div>
                      <div className="text-sm text-gray-600">Minimum 8 characters, special characters required</div>
                    </div>
                    <Button variant="outline">Configure</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-normal text-gray-900">Session Timeout</div>
                      <div className="text-sm text-gray-600">Auto-logout after 30 minutes of inactivity</div>
                    </div>
                    <Button variant="outline">Modify</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Access Control</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-normal text-gray-900">IP Whitelist</div>
                      <div className="text-sm text-gray-600">Restrict access to specific IP addresses</div>
                    </div>
                    <Button variant="outline">Manage</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-normal text-gray-900">Role-Based Access</div>
                      <div className="text-sm text-gray-600">Configure permissions by user role</div>
                    </div>
                    <Button variant="outline">Configure</Button>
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
