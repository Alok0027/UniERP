'use client'

import { useState } from 'react'
import { 
  Fingerprint, 
  Eye, 
  Scan, 
  Wifi, 
  WifiOff, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Settings,
  Download,
  Upload,
  RefreshCw,
  Users,
  Clock,
  Shield,
  Activity,
  HardDrive,
  Cpu,
  Monitor,
  Camera,
  Timer,
  Database,
  Zap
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

interface BiometricDevice {
  id: string
  name: string
  type: 'fingerprint' | 'face' | 'iris' | 'palm'
  model: string
  location: string
  ipAddress: string
  status: 'online' | 'offline' | 'maintenance' | 'error'
  lastSeen: string
  enrolledUsers: number
  maxCapacity: number
  firmwareVersion: string
  batteryLevel?: number
  temperature?: number
}

interface BiometricRecord {
  id: string
  userId: string
  userName: string
  deviceId: string
  deviceName: string
  biometricType: 'fingerprint' | 'face' | 'iris' | 'palm'
  action: 'enrollment' | 'verification' | 'deletion'
  status: 'success' | 'failed' | 'partial'
  timestamp: string
  confidence: number
  attempts: number
}

interface AttendanceLog {
  id: string
  userId: string
  userName: string
  userType: 'student' | 'faculty' | 'staff'
  deviceId: string
  location: string
  checkType: 'in' | 'out'
  timestamp: string
  biometricType: 'fingerprint' | 'face' | 'iris' | 'palm'
  confidence: number
  image?: string
}

interface DeviceHealth {
  deviceId: string
  cpuUsage: number
  memoryUsage: number
  storageUsage: number
  networkLatency: number
  uptime: number
  errorCount: number
  lastMaintenance: string
}

export function BiometricIntegration() {
  const [selectedDevice, setSelectedDevice] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const biometricDevices: BiometricDevice[] = [
    {
      id: '1',
      name: 'Main Gate Scanner',
      type: 'fingerprint',
      model: 'SecuGen Hamster Pro 20',
      location: 'Main Entrance',
      ipAddress: '192.168.1.101',
      status: 'online',
      lastSeen: '2024-01-20T12:00:00Z',
      enrolledUsers: 1250,
      maxCapacity: 3000,
      firmwareVersion: '2.1.5',
      batteryLevel: 85,
      temperature: 32
    },
    {
      id: '2',
      name: 'Library Face Scanner',
      type: 'face',
      model: 'Hikvision DS-K1T341AMF',
      location: 'Library Entrance',
      ipAddress: '192.168.1.102',
      status: 'online',
      lastSeen: '2024-01-20T11:58:00Z',
      enrolledUsers: 890,
      maxCapacity: 2000,
      firmwareVersion: '1.4.2',
      temperature: 28
    },
    {
      id: '3',
      name: 'Admin Block Scanner',
      type: 'fingerprint',
      model: 'Mantra MFS100',
      location: 'Admin Block',
      ipAddress: '192.168.1.103',
      status: 'maintenance',
      lastSeen: '2024-01-19T16:30:00Z',
      enrolledUsers: 450,
      maxCapacity: 1000,
      firmwareVersion: '3.2.1',
      batteryLevel: 45,
      temperature: 35
    },
    {
      id: '4',
      name: 'Hostel Iris Scanner',
      type: 'iris',
      model: 'IrisID iCAM 7S',
      location: 'Hostel Block A',
      ipAddress: '192.168.1.104',
      status: 'error',
      lastSeen: '2024-01-20T08:15:00Z',
      enrolledUsers: 320,
      maxCapacity: 500,
      firmwareVersion: '4.1.0',
      temperature: 40
    }
  ]

  const biometricRecords: BiometricRecord[] = [
    {
      id: '1',
      userId: 'STU001',
      userName: 'Rahul Sharma',
      deviceId: '1',
      deviceName: 'Main Gate Scanner',
      biometricType: 'fingerprint',
      action: 'verification',
      status: 'success',
      timestamp: '2024-01-20T09:15:00Z',
      confidence: 98.5,
      attempts: 1
    },
    {
      id: '2',
      userId: 'FAC001',
      userName: 'Dr. Priya Patel',
      deviceId: '2',
      deviceName: 'Library Face Scanner',
      biometricType: 'face',
      action: 'verification',
      status: 'success',
      timestamp: '2024-01-20T10:30:00Z',
      confidence: 95.2,
      attempts: 1
    },
    {
      id: '3',
      userId: 'STU002',
      userName: 'Amit Kumar',
      deviceId: '1',
      deviceName: 'Main Gate Scanner',
      biometricType: 'fingerprint',
      action: 'verification',
      status: 'failed',
      timestamp: '2024-01-20T11:45:00Z',
      confidence: 65.8,
      attempts: 3
    }
  ]

  const attendanceLogs: AttendanceLog[] = [
    {
      id: '1',
      userId: 'STU001',
      userName: 'Rahul Sharma',
      userType: 'student',
      deviceId: '1',
      location: 'Main Entrance',
      checkType: 'in',
      timestamp: '2024-01-20T09:15:00Z',
      biometricType: 'fingerprint',
      confidence: 98.5
    },
    {
      id: '2',
      userId: 'FAC001',
      userName: 'Dr. Priya Patel',
      userType: 'faculty',
      deviceId: '2',
      location: 'Library Entrance',
      checkType: 'in',
      timestamp: '2024-01-20T10:30:00Z',
      biometricType: 'face',
      confidence: 95.2
    }
  ]

  const deviceHealth: DeviceHealth[] = [
    {
      deviceId: '1',
      cpuUsage: 45,
      memoryUsage: 62,
      storageUsage: 78,
      networkLatency: 12,
      uptime: 99.8,
      errorCount: 2,
      lastMaintenance: '2024-01-15'
    },
    {
      deviceId: '2',
      cpuUsage: 38,
      memoryUsage: 55,
      storageUsage: 65,
      networkLatency: 8,
      uptime: 99.9,
      errorCount: 0,
      lastMaintenance: '2024-01-10'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': case 'success': return 'bg-green-100 text-green-800'
      case 'offline': case 'failed': case 'error': return 'bg-red-100 text-red-800'
      case 'maintenance': case 'partial': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getBiometricIcon = (type: string) => {
    switch (type) {
      case 'fingerprint': return Fingerprint
      case 'face': return Scan
      case 'iris': return Eye
      case 'palm': return Fingerprint
      default: return Fingerprint
    }
  }

  const getDeviceStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return CheckCircle
      case 'offline': return XCircle
      case 'maintenance': return Settings
      case 'error': return AlertTriangle
      default: return XCircle
    }
  }

  const onlineDevices = biometricDevices.filter(d => d.status === 'online').length
  const totalEnrolled = biometricDevices.reduce((sum, device) => sum + device.enrolledUsers, 0)
  const todayVerifications = biometricRecords.filter(r => 
    new Date(r.timestamp).toDateString() === new Date().toDateString()
  ).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-medium tracking-tight">Biometric Integration</h2>
          <p className="text-muted-foreground">
            Hardware interface components for biometric devices and attendance systems
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Device Settings
          </Button>
          <Button>
            <RefreshCw className="mr-2 h-4 w-4" />
            Sync Devices
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Online Devices</CardTitle>
            <Wifi className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{onlineDevices}</div>
            <p className="text-xs text-muted-foreground">
              Out of {biometricDevices.length} total devices
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Enrolled Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{totalEnrolled.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Across all devices
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Today's Verifications</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{todayVerifications}</div>
            <p className="text-xs text-muted-foreground">
              Successful authentications
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">System Health</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">98.5%</div>
            <p className="text-xs text-muted-foreground">
              Average uptime
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="devices" className="space-y-4">
        <TabsList>
          <TabsTrigger value="devices">Devices</TabsTrigger>
          <TabsTrigger value="records">Biometric Records</TabsTrigger>
          <TabsTrigger value="attendance">Attendance Logs</TabsTrigger>
          <TabsTrigger value="health">Device Health</TabsTrigger>
        </TabsList>

        <TabsContent value="devices" className="space-y-4">
          {/* Biometric Devices */}
          <div className="grid gap-4">
            {biometricDevices.map((device) => {
              const BiometricIcon = getBiometricIcon(device.type)
              const StatusIcon = getDeviceStatusIcon(device.status)
              const enrollmentPercentage = (device.enrolledUsers / device.maxCapacity) * 100
              
              return (
                <Card key={device.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <BiometricIcon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle>{device.name}</CardTitle>
                          <CardDescription>
                            {device.model} • {device.location}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(device.status)}>
                          <StatusIcon className="mr-1 h-3 w-3" />
                          {device.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <span className="text-sm font-normal">IP Address:</span>
                        <p className="text-sm font-mono">{device.ipAddress}</p>
                      </div>
                      <div>
                        <span className="text-sm font-normal">Firmware:</span>
                        <p className="text-sm">{device.firmwareVersion}</p>
                      </div>
                      <div>
                        <span className="text-sm font-normal">Last Seen:</span>
                        <p className="text-sm">{new Date(device.lastSeen).toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-sm font-normal">Temperature:</span>
                        <p className="text-sm">{device.temperature}°C</p>
                      </div>
                    </div>

                    {device.batteryLevel && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Battery Level</span>
                          <span>{device.batteryLevel}%</span>
                        </div>
                        <Progress value={device.batteryLevel} className="h-2" />
                      </div>
                    )}

                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Enrolled Users</span>
                        <span>{device.enrolledUsers}/{device.maxCapacity}</span>
                      </div>
                      <Progress value={enrollmentPercentage} className="h-2" />
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Settings className="mr-1 h-4 w-4" />
                        Configure
                      </Button>
                      <Button size="sm" variant="outline">
                        <RefreshCw className="mr-1 h-4 w-4" />
                        Sync
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="mr-1 h-4 w-4" />
                        Export Data
                      </Button>
                      <Button size="sm" variant="outline">
                        <Activity className="mr-1 h-4 w-4" />
                        Health Check
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="records" className="space-y-4">
          {/* Biometric Records */}
          <Card>
            <CardHeader>
              <CardTitle>Biometric Authentication Records</CardTitle>
              <CardDescription>
                Recent biometric enrollment and verification activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Device</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Confidence</TableHead>
                      <TableHead>Attempts</TableHead>
                      <TableHead>Timestamp</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {biometricRecords.map((record) => {
                      const BiometricIcon = getBiometricIcon(record.biometricType)
                      return (
                        <TableRow key={record.id}>
                          <TableCell>
                            <div>
                              <div className="font-normal">{record.userName}</div>
                              <div className="text-sm text-muted-foreground">{record.userId}</div>
                            </div>
                          </TableCell>
                          <TableCell>{record.deviceName}</TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <BiometricIcon className="mr-2 h-4 w-4" />
                              {record.biometricType}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{record.action}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(record.status)}>
                              {record.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{record.confidence}%</TableCell>
                          <TableCell>{record.attempts}</TableCell>
                          <TableCell className="text-sm">
                            {new Date(record.timestamp).toLocaleString()}
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-4">
          {/* Attendance Logs */}
          <Card>
            <CardHeader>
              <CardTitle>Attendance Logs</CardTitle>
              <CardDescription>
                Real-time attendance tracking via biometric verification
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Check Type</TableHead>
                      <TableHead>Biometric</TableHead>
                      <TableHead>Confidence</TableHead>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendanceLogs.map((log) => {
                      const BiometricIcon = getBiometricIcon(log.biometricType)
                      return (
                        <TableRow key={log.id}>
                          <TableCell>
                            <div>
                              <div className="font-normal">{log.userName}</div>
                              <div className="text-sm text-muted-foreground">
                                {log.userId} • {log.userType}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="capitalize">
                              {log.userType}
                            </Badge>
                          </TableCell>
                          <TableCell>{log.location}</TableCell>
                          <TableCell>
                            <Badge className={log.checkType === 'in' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                              {log.checkType.toUpperCase()}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <BiometricIcon className="mr-2 h-4 w-4" />
                              {log.biometricType}
                            </div>
                          </TableCell>
                          <TableCell>{log.confidence}%</TableCell>
                          <TableCell className="text-sm">
                            {new Date(log.timestamp).toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button size="sm" variant="ghost">
                                <Eye className="h-4 w-4" />
                              </Button>
                              {log.image && (
                                <Button size="sm" variant="ghost">
                                  <Camera className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="health" className="space-y-4">
          {/* Device Health Monitoring */}
          <div className="grid gap-6 md:grid-cols-2">
            {deviceHealth.map((health) => {
              const device = biometricDevices.find(d => d.id === health.deviceId)
              if (!device) return null

              return (
                <Card key={health.deviceId}>
                  <CardHeader>
                    <CardTitle>{device.name}</CardTitle>
                    <CardDescription>System Health Metrics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center">
                              <Cpu className="mr-2 h-4 w-4" />
                              CPU Usage
                            </div>
                            <span>{health.cpuUsage}%</span>
                          </div>
                          <Progress value={health.cpuUsage} className="h-2" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center">
                              <Monitor className="mr-2 h-4 w-4" />
                              Memory
                            </div>
                            <span>{health.memoryUsage}%</span>
                          </div>
                          <Progress value={health.memoryUsage} className="h-2" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center">
                              <HardDrive className="mr-2 h-4 w-4" />
                              Storage
                            </div>
                            <span>{health.storageUsage}%</span>
                          </div>
                          <Progress value={health.storageUsage} className="h-2" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center">
                              <Zap className="mr-2 h-4 w-4" />
                              Uptime
                            </div>
                            <span>{health.uptime}%</span>
                          </div>
                          <Progress value={health.uptime} className="h-2" />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                        <div className="text-center">
                          <div className="text-2xl font-medium text-blue-600">{health.networkLatency}ms</div>
                          <div className="text-xs text-muted-foreground">Network Latency</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-medium text-red-600">{health.errorCount}</div>
                          <div className="text-xs text-muted-foreground">Errors Today</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-normal">{health.lastMaintenance}</div>
                          <div className="text-xs text-muted-foreground">Last Maintenance</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
