'use client'

import React, { useState } from 'react'
import { UserCheck, Clock, Shield, Phone, Camera, CheckCircle, XCircle, AlertTriangle } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Textarea } from '../../ui/textarea'
import { cn } from '../../../lib/utils'

interface Visitor {
  id: string
  name: string
  phone: string
  idType: 'aadhar' | 'pan' | 'driving_license' | 'passport'
  idNumber: string
  purpose: string
  studentToMeet: string
  studentRoom: string
  entryTime: Date
  exitTime?: Date
  status: 'pending' | 'approved' | 'inside' | 'exited' | 'rejected'
  approvedBy?: string
  photo?: string
  vehicleNumber?: string
  emergencyContact?: string
}

interface VisitorRequest {
  id: string
  visitorName: string
  visitorPhone: string
  studentName: string
  studentRoom: string
  requestedBy: string
  visitDate: Date
  visitTime: string
  purpose: string
  duration: number
  status: 'pending' | 'approved' | 'rejected'
  requestedAt: Date
  approvedBy?: string
  approvedAt?: Date
  rejectionReason?: string
}

interface VisitorManagementProps {
  visitors?: Visitor[]
  requests?: VisitorRequest[]
  onCheckIn?: (visitorId: string) => void
  onCheckOut?: (visitorId: string) => void
  onApproveRequest?: (requestId: string) => void
  onRejectRequest?: (requestId: string, reason: string) => void
  className?: string
}

export function VisitorManagement({ 
  visitors = [],
  requests = [],
  onCheckIn,
  onCheckOut,
  onApproveRequest,
  onRejectRequest,
  className 
}: VisitorManagementProps) {
  const [activeTab, setActiveTab] = useState('current')
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [isCheckInDialogOpen, setIsCheckInDialogOpen] = useState(false)
  const [newVisitor, setNewVisitor] = useState({
    name: '',
    phone: '',
    idType: 'aadhar' as const,
    idNumber: '',
    purpose: '',
    studentToMeet: '',
    studentRoom: '',
    vehicleNumber: '',
    emergencyContact: ''
  })

  // Mock data if none provided
  const mockVisitors: Visitor[] = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      phone: '+91 9876543210',
      idType: 'aadhar',
      idNumber: '1234-5678-9012',
      purpose: 'Parent Visit',
      studentToMeet: 'John Doe',
      studentRoom: 'A-101',
      entryTime: new Date('2024-10-24T10:30:00'),
      status: 'inside',
      approvedBy: 'Warden',
      vehicleNumber: 'KA01AB1234'
    },
    {
      id: '2',
      name: 'Priya Sharma',
      phone: '+91 9876543211',
      idType: 'driving_license',
      idNumber: 'DL1420110012345',
      purpose: 'Friend Visit',
      studentToMeet: 'Jane Smith',
      studentRoom: 'B-201',
      entryTime: new Date('2024-10-24T14:15:00'),
      exitTime: new Date('2024-10-24T16:30:00'),
      status: 'exited',
      approvedBy: 'Security'
    }
  ]

  const mockRequests: VisitorRequest[] = [
    {
      id: '1',
      visitorName: 'Amit Patel',
      visitorPhone: '+91 9876543212',
      studentName: 'Rahul Verma',
      studentRoom: 'C-301',
      requestedBy: 'Rahul Verma',
      visitDate: new Date('2024-10-25'),
      visitTime: '15:00',
      purpose: 'Project Discussion',
      duration: 2,
      status: 'pending',
      requestedAt: new Date('2024-10-24T09:00:00')
    }
  ]

  const visitorData = visitors.length > 0 ? visitors : mockVisitors
  const requestData = requests.length > 0 ? requests : mockRequests

  const filteredVisitors = visitorData.filter(visitor => {
    const matchesStatus = filterStatus === 'all' || visitor.status === filterStatus
    const matchesSearch = visitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         visitor.phone.includes(searchTerm) ||
                         visitor.studentToMeet.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const currentVisitors = visitorData.filter(v => v.status === 'inside')
  const todayVisitors = visitorData.filter(v => {
    const today = new Date().toDateString()
    return v.entryTime.toDateString() === today
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800'
      case 'inside': return 'bg-blue-100 text-blue-800'
      case 'exited': return 'bg-gray-100 text-gray-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />
      case 'inside': return <UserCheck className="h-4 w-4" />
      case 'exited': return <CheckCircle className="h-4 w-4" />
      case 'pending': return <Clock className="h-4 w-4" />
      case 'rejected': return <XCircle className="h-4 w-4" />
      default: return <AlertTriangle className="h-4 w-4" />
    }
  }

  const handleCheckIn = () => {
    if (newVisitor.name && newVisitor.phone && newVisitor.idNumber) {
      const visitor: Omit<Visitor, 'id'> = {
        ...newVisitor,
        entryTime: new Date(),
        status: 'inside',
        approvedBy: 'Security'
      }
      // onCheckIn would handle the actual check-in logic
      setIsCheckInDialogOpen(false)
      setNewVisitor({
        name: '',
        phone: '',
        idType: 'aadhar',
        idNumber: '',
        purpose: '',
        studentToMeet: '',
        studentRoom: '',
        vehicleNumber: '',
        emergencyContact: ''
      })
    }
  }

  const statistics = {
    currentVisitors: currentVisitors.length,
    todayVisitors: todayVisitors.length,
    pendingRequests: requestData.filter(r => r.status === 'pending').length,
    totalVisitors: visitorData.length
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Visitor Management</h2>
          <p className="text-gray-600">Track and manage hostel visitors and entry requests</p>
        </div>
        <Dialog open={isCheckInDialogOpen} onOpenChange={setIsCheckInDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <UserCheck className="h-4 w-4 mr-2" />
              Check In Visitor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Visitor Check-In</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-normal">Visitor Name *</label>
                  <Input
                    value={newVisitor.name}
                    onChange={(e) => setNewVisitor(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter visitor name"
                  />
                </div>
                <div>
                  <label className="text-sm font-normal">Phone Number *</label>
                  <Input
                    value={newVisitor.phone}
                    onChange={(e) => setNewVisitor(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-normal">ID Type *</label>
                  <Select value={newVisitor.idType} onValueChange={(value: any) => 
                    setNewVisitor(prev => ({ ...prev, idType: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aadhar">Aadhar Card</SelectItem>
                      <SelectItem value="pan">PAN Card</SelectItem>
                      <SelectItem value="driving_license">Driving License</SelectItem>
                      <SelectItem value="passport">Passport</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-normal">ID Number *</label>
                  <Input
                    value={newVisitor.idNumber}
                    onChange={(e) => setNewVisitor(prev => ({ ...prev, idNumber: e.target.value }))}
                    placeholder="Enter ID number"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-normal">Student to Meet</label>
                  <Input
                    value={newVisitor.studentToMeet}
                    onChange={(e) => setNewVisitor(prev => ({ ...prev, studentToMeet: e.target.value }))}
                    placeholder="Enter student name"
                  />
                </div>
                <div>
                  <label className="text-sm font-normal">Room Number</label>
                  <Input
                    value={newVisitor.studentRoom}
                    onChange={(e) => setNewVisitor(prev => ({ ...prev, studentRoom: e.target.value }))}
                    placeholder="Enter room number"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-normal">Purpose of Visit</label>
                <Textarea
                  value={newVisitor.purpose}
                  onChange={(e) => setNewVisitor(prev => ({ ...prev, purpose: e.target.value }))}
                  placeholder="Enter purpose of visit"
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-normal">Vehicle Number (Optional)</label>
                  <Input
                    value={newVisitor.vehicleNumber}
                    onChange={(e) => setNewVisitor(prev => ({ ...prev, vehicleNumber: e.target.value }))}
                    placeholder="Enter vehicle number"
                  />
                </div>
                <div>
                  <label className="text-sm font-normal">Emergency Contact (Optional)</label>
                  <Input
                    value={newVisitor.emergencyContact}
                    onChange={(e) => setNewVisitor(prev => ({ ...prev, emergencyContact: e.target.value }))}
                    placeholder="Enter emergency contact"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={handleCheckIn}>
                  Check In
                </Button>
                <Button variant="outline" onClick={() => setIsCheckInDialogOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Current Visitors</p>
                <p className="text-2xl font-medium text-blue-600">{statistics.currentVisitors}</p>
              </div>
              <UserCheck className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Today's Visitors</p>
                <p className="text-2xl font-medium">{statistics.todayVisitors}</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Pending Requests</p>
                <p className="text-2xl font-medium text-yellow-600">{statistics.pendingRequests}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Visitors</p>
                <p className="text-2xl font-medium">{statistics.totalVisitors}</p>
              </div>
              <Shield className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search visitors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="inside">Inside</SelectItem>
                <SelectItem value="exited">Exited</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Visitors List */}
      <div className="space-y-4">
        {filteredVisitors.map((visitor) => (
          <Card key={visitor.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="font-semibold">{visitor.name}</h3>
                    <Badge className={getStatusColor(visitor.status)}>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(visitor.status)}
                        {visitor.status}
                      </div>
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                    <div>
                      <p className="font-normal">Contact</p>
                      <p>{visitor.phone}</p>
                    </div>
                    <div>
                      <p className="font-normal">ID</p>
                      <p>{visitor.idType.toUpperCase()}: {visitor.idNumber}</p>
                    </div>
                    <div>
                      <p className="font-normal">Meeting</p>
                      <p>{visitor.studentToMeet} ({visitor.studentRoom})</p>
                    </div>
                    <div>
                      <p className="font-normal">Entry Time</p>
                      <p>{visitor.entryTime.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="font-normal text-gray-700">Purpose</p>
                      <p className="text-gray-600">{visitor.purpose}</p>
                    </div>
                    {visitor.vehicleNumber && (
                      <div>
                        <p className="font-normal text-gray-700">Vehicle</p>
                        <p className="text-gray-600">{visitor.vehicleNumber}</p>
                      </div>
                    )}
                    {visitor.exitTime && (
                      <div>
                        <p className="font-normal text-gray-700">Exit Time</p>
                        <p className="text-gray-600">{visitor.exitTime.toLocaleString()}</p>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex gap-2 ml-4">
                  {visitor.status === 'inside' && (
                    <Button size="sm" onClick={() => onCheckOut?.(visitor.id)}>
                      Check Out
                    </Button>
                  )}
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredVisitors.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <UserCheck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">No visitors found</h3>
            <p className="text-gray-500">No visitors match your current filters.</p>
          </CardContent>
        </Card>
      )}

      {/* Pending Requests */}
      {requestData.filter(r => r.status === 'pending').length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Pending Visit Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {requestData.filter(r => r.status === 'pending').map((request) => (
                <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-normal">{request.visitorName}</h4>
                    <p className="text-sm text-gray-600">
                      Wants to visit {request.studentName} ({request.studentRoom})
                    </p>
                    <p className="text-sm text-gray-600">
                      {request.visitDate.toLocaleDateString()} at {request.visitTime} for {request.duration} hours
                    </p>
                    <p className="text-sm text-gray-600">Purpose: {request.purpose}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => onApproveRequest?.(request.id)}>
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => onRejectRequest?.(request.id, 'Rejected by security')}>
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
