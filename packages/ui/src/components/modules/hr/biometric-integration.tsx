'use client'

import React, { useState, useEffect } from 'react'
import { Fingerprint, Clock, Users, CheckCircle, XCircle, Wifi, WifiOff, Settings } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Progress } from '../../ui/progress'
import { cn } from '../../../lib/utils'

interface BiometricDevice {
  id: string
  name: string
  location: string
  ipAddress: string
  status: 'online' | 'offline' | 'maintenance'
  lastSync: Date
  totalUsers: number
  batteryLevel?: number
}

interface AttendanceRecord {
  id: string
  employeeId: string
  employeeName: string
  deviceId: string
  deviceName: string
  timestamp: Date
  type: 'check_in' | 'check_out' | 'break_in' | 'break_out'
  verificationMethod: 'fingerprint' | 'face' | 'card' | 'pin'
  confidence: number
}

interface Employee {
  id: string
  employeeId: string
  name: string
  department: string
  fingerprintEnrolled: boolean
  faceEnrolled: boolean
  cardAssigned: boolean
  lastAttendance?: Date
  status: 'present' | 'absent' | 'late' | 'on_break'
}

interface BiometricIntegrationProps {
  devices?: BiometricDevice[]
  attendanceRecords?: AttendanceRecord[]
  employees?: Employee[]
  onSyncDevice?: (deviceId: string) => void
  onEnrollBiometric?: (employeeId: string, type: 'fingerprint' | 'face') => void
  className?: string
}

export function BiometricIntegration({ 
  devices = [],
  attendanceRecords = [],
  employees = [],
  onSyncDevice,
  onEnrollBiometric,
  className 
}: BiometricIntegrationProps) {
  const [selectedDevice, setSelectedDevice] = useState<BiometricDevice | null>(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [syncProgress, setSyncProgress] = useState<{ [key: string]: number }>({})
  const [isEnrollDialogOpen, setIsEnrollDialogOpen] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)

  // Mock data if none provided
  const mockDevices: BiometricDevice[] = [
    {
      id: '1',
      name: 'Main Entrance',
      location: 'Building A - Main Gate',
      ipAddress: '192.168.1.100',
      status: 'online',
      lastSync: new Date(Date.now() - 5 * 60000),
      totalUsers: 150,
      batteryLevel: 85
    },
    {
      id: '2',
      name: 'Faculty Block',
      location: 'Building B - Faculty Entrance',
      ipAddress: '192.168.1.101',
      status: 'online',
      lastSync: new Date(Date.now() - 10 * 60000),
      totalUsers: 75
    },
    {
      id: '3',
      name: 'Admin Block',
      location: 'Building C - Admin Office',
      ipAddress: '192.168.1.102',
      status: 'offline',
      lastSync: new Date(Date.now() - 2 * 60 * 60000),
      totalUsers: 45
    }
  ]

  const mockAttendanceRecords: AttendanceRecord[] = [
    {
      id: '1',
      employeeId: 'EMP001',
      employeeName: 'Dr. Rajesh Kumar',
      deviceId: '1',
      deviceName: 'Main Entrance',
      timestamp: new Date(Date.now() - 2 * 60 * 60000),
      type: 'check_in',
      verificationMethod: 'fingerprint',
      confidence: 95
    },
    {
      id: '2',
      employeeId: 'EMP002',
      employeeName: 'Ms. Priya Sharma',
      deviceId: '2',
      deviceName: 'Faculty Block',
      timestamp: new Date(Date.now() - 1.5 * 60 * 60000),
      type: 'check_in',
      verificationMethod: 'face',
      confidence: 88
    },
    {
      id: '3',
      employeeId: 'EMP001',
      employeeName: 'Dr. Rajesh Kumar',
      deviceId: '1',
      deviceName: 'Main Entrance',
      timestamp: new Date(Date.now() - 30 * 60000),
      type: 'break_out',
      verificationMethod: 'fingerprint',
      confidence: 97
    }
  ]

  const mockEmployees: Employee[] = [
    {
      id: '1',
      employeeId: 'EMP001',
      name: 'Dr. Rajesh Kumar',
      department: 'Computer Science',
      fingerprintEnrolled: true,
      faceEnrolled: true,
      cardAssigned: true,
      lastAttendance: new Date(Date.now() - 30 * 60000),
      status: 'on_break'
    },
    {
      id: '2',
      employeeId: 'EMP002',
      name: 'Ms. Priya Sharma',
      department: 'Mathematics',
      fingerprintEnrolled: true,
      faceEnrolled: false,
      cardAssigned: true,
      lastAttendance: new Date(Date.now() - 1.5 * 60 * 60000),
      status: 'present'
    },
    {
      id: '3',
      employeeId: 'EMP003',
      name: 'Mr. Amit Patel',
      department: 'Physics',
      fingerprintEnrolled: false,
      faceEnrolled: false,
      cardAssigned: false,
      status: 'absent'
    }
  ]

  const deviceData = devices.length > 0 ? devices : mockDevices
  const recordData = attendanceRecords.length > 0 ? attendanceRecords : mockAttendanceRecords
  const employeeData = employees.length > 0 ? employees : mockEmployees

  const filteredEmployees = employeeData.filter(employee => {
    if (filterStatus === 'all') return true
    return employee.status === filterStatus
  })

  const handleSyncDevice = async (deviceId: string) => {
    setSyncProgress(prev => ({ ...prev, [deviceId]: 0 }))
    
    // Simulate sync progress
    const interval = setInterval(() => {
      setSyncProgress(prev => {
        const currentProgress = prev[deviceId] || 0
        if (currentProgress >= 100) {
          clearInterval(interval)
          onSyncDevice?.(deviceId)
          return { ...prev, [deviceId]: 100 }
        }
        return { ...prev, [deviceId]: currentProgress + 10 }
      })
    }, 200)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-100 text-green-800'
      case 'offline': return 'bg-red-100 text-red-800'
      case 'maintenance': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getEmployeeStatusColor = (status: string) => {
    switch (status) {
      case 'present': return 'bg-green-100 text-green-800'
      case 'absent': return 'bg-red-100 text-red-800'
      case 'late': return 'bg-yellow-100 text-yellow-800'
      case 'on_break': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getVerificationIcon = (method: string) => {
    switch (method) {
      case 'fingerprint': return <Fingerprint className="h-4 w-4" />
      case 'face': return '👤'
      case 'card': return '💳'
      case 'pin': return '🔢'
      default: return <Fingerprint className="h-4 w-4" />
    }
  }

  const statistics = {
    onlineDevices: deviceData.filter(d => d.status === 'online').length,
    totalEmployees: employeeData.length,
    presentEmployees: employeeData.filter(e => e.status === 'present' || e.status === 'on_break').length,
    enrollmentRate: employeeData.filter(e => e.fingerprintEnrolled || e.faceEnrolled).length / employeeData.length * 100
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Biometric Integration</h2>
          <p className="text-gray-600">Manage biometric devices and attendance tracking</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isEnrollDialogOpen} onOpenChange={setIsEnrollDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Fingerprint className="h-4 w-4 mr-2" />
                Enroll Biometric
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Enroll Biometric Data</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-normal">Employee</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {employeeData.map(emp => (
                        <SelectItem key={emp.id} value={emp.id}>{emp.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-normal">Biometric Type</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fingerprint">Fingerprint</SelectItem>
                      <SelectItem value="face">Face Recognition</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => setIsEnrollDialogOpen(false)}>
                    Start Enrollment
                  </Button>
                  <Button variant="outline" onClick={() => setIsEnrollDialogOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button>
            <Settings className="h-4 w-4 mr-2" />
            Device Settings
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Online Devices</p>
                <p className="text-2xl font-medium text-green-600">{statistics.onlineDevices}</p>
              </div>
              <Wifi className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Present Today</p>
                <p className="text-2xl font-medium">{statistics.presentEmployees}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Enrollment Rate</p>
                <p className="text-2xl font-medium">{statistics.enrollmentRate.toFixed(0)}%</p>
              </div>
              <Fingerprint className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Today's Records</p>
                <p className="text-2xl font-medium">{recordData.length}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Devices Status */}
      <Card>
        <CardHeader>
          <CardTitle>Biometric Devices</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {deviceData.map((device) => (
              <div key={device.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-normal">{device.name}</h4>
                  <Badge className={getStatusColor(device.status)}>
                    <div className="flex items-center gap-1">
                      {device.status === 'online' ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
                      {device.status}
                    </div>
                  </Badge>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <p>Location: {device.location}</p>
                  <p>IP: {device.ipAddress}</p>
                  <p>Users: {device.totalUsers}</p>
                  <p>Last Sync: {device.lastSync.toLocaleTimeString()}</p>
                  {device.batteryLevel && (
                    <div className="flex items-center gap-2">
                      <span>Battery:</span>
                      <Progress value={device.batteryLevel} className="w-16 h-2" />
                      <span>{device.batteryLevel}%</span>
                    </div>
                  )}
                </div>

                {syncProgress[device.id] !== undefined && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Syncing...</span>
                      <span>{syncProgress[device.id]}%</span>
                    </div>
                    <Progress value={syncProgress[device.id]} className="w-full" />
                  </div>
                )}

                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => handleSyncDevice(device.id)}
                    disabled={syncProgress[device.id] !== undefined && syncProgress[device.id] < 100}
                  >
                    Sync Data
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setSelectedDevice(device)}>
                    Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Attendance Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recordData.slice(0, 10).map((record) => (
              <div key={record.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {getVerificationIcon(record.verificationMethod)}
                  </div>
                  <div>
                    <p className="font-normal text-sm">{record.employeeName}</p>
                    <p className="text-xs text-gray-600">{record.deviceName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <Badge className={record.type.includes('in') ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}>
                      {record.type.replace('_', ' ')}
                    </Badge>
                    <span className="text-sm text-gray-600">
                      {record.confidence}%
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {record.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Employee Enrollment Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Employee Enrollment Status</CardTitle>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="present">Present</SelectItem>
                <SelectItem value="absent">Absent</SelectItem>
                <SelectItem value="late">Late</SelectItem>
                <SelectItem value="on_break">On Break</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredEmployees.map((employee) => (
              <div key={employee.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div>
                    <p className="font-normal">{employee.name}</p>
                    <p className="text-sm text-gray-600">{employee.employeeId} • {employee.department}</p>
                  </div>
                  <Badge className={getEmployeeStatusColor(employee.status)}>
                    {employee.status.replace('_', ' ')}
                  </Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <Fingerprint className="h-4 w-4" />
                      {employee.fingerprintEnrolled ? 
                        <CheckCircle className="h-4 w-4 text-green-600" /> : 
                        <XCircle className="h-4 w-4 text-red-600" />
                      }
                    </div>
                    <div className="flex items-center gap-1">
                      <span>👤</span>
                      {employee.faceEnrolled ? 
                        <CheckCircle className="h-4 w-4 text-green-600" /> : 
                        <XCircle className="h-4 w-4 text-red-600" />
                      }
                    </div>
                    <div className="flex items-center gap-1">
                      <span>💳</span>
                      {employee.cardAssigned ? 
                        <CheckCircle className="h-4 w-4 text-green-600" /> : 
                        <XCircle className="h-4 w-4 text-red-600" />
                      }
                    </div>
                  </div>
                  {employee.lastAttendance && (
                    <div className="text-right text-sm text-gray-600">
                      <p>Last seen:</p>
                      <p>{employee.lastAttendance.toLocaleTimeString()}</p>
                    </div>
                  )}
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => setSelectedEmployee(employee)}
                  >
                    Manage
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
