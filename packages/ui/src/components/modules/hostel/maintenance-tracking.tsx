'use client'

import React, { useState } from 'react'
import { Wrench, AlertTriangle, CheckCircle, Clock, Plus, Filter, Calendar, User } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Textarea } from '../../ui/textarea'
import { Progress } from '../../ui/progress'
import { cn } from '../../../lib/utils'

interface MaintenanceRequest {
  id: string
  title: string
  description: string
  category: 'electrical' | 'plumbing' | 'furniture' | 'cleaning' | 'hvac' | 'security' | 'other'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'open' | 'assigned' | 'in_progress' | 'completed' | 'closed' | 'cancelled'
  location: string
  roomNumber?: string
  block?: string
  reportedBy: string
  reportedDate: Date
  assignedTo?: string
  assignedDate?: Date
  completedDate?: Date
  estimatedCost?: number
  actualCost?: number
  images?: string[]
  notes?: string[]
}

interface MaintenanceStaff {
  id: string
  name: string
  role: string
  specialization: string[]
  phone: string
  isAvailable: boolean
  currentTasks: number
}

interface MaintenanceTrackingProps {
  requests?: MaintenanceRequest[]
  staff?: MaintenanceStaff[]
  onCreateRequest?: (request: Omit<MaintenanceRequest, 'id' | 'reportedDate'>) => void
  onUpdateRequest?: (requestId: string, updates: Partial<MaintenanceRequest>) => void
  onAssignRequest?: (requestId: string, staffId: string) => void
  className?: string
}

export function MaintenanceTracking({ 
  requests = [],
  staff = [],
  onCreateRequest,
  onUpdateRequest,
  onAssignRequest,
  className 
}: MaintenanceTrackingProps) {
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null)

  // New request form state
  const [newRequest, setNewRequest] = useState({
    title: '',
    description: '',
    category: 'other' as MaintenanceRequest['category'],
    priority: 'medium' as MaintenanceRequest['priority'],
    location: '',
    roomNumber: '',
    block: '',
    reportedBy: 'Current User',
    estimatedCost: 0
  })

  // Mock data if none provided
  const mockRequests: MaintenanceRequest[] = [
    {
      id: '1',
      title: 'AC Not Working',
      description: 'Air conditioner in room A-101 is not cooling properly. Makes strange noise.',
      category: 'hvac',
      priority: 'high',
      status: 'assigned',
      location: 'Block A, Room 101',
      roomNumber: '101',
      block: 'A',
      reportedBy: 'John Doe',
      reportedDate: new Date('2024-10-20'),
      assignedTo: 'Ravi Kumar',
      assignedDate: new Date('2024-10-21'),
      estimatedCost: 2000,
      notes: ['Initial inspection completed', 'Compressor issue identified']
    },
    {
      id: '2',
      title: 'Leaking Tap',
      description: 'Bathroom tap in B-205 is leaking continuously',
      category: 'plumbing',
      priority: 'medium',
      status: 'completed',
      location: 'Block B, Room 205',
      roomNumber: '205',
      block: 'B',
      reportedBy: 'Jane Smith',
      reportedDate: new Date('2024-10-18'),
      assignedTo: 'Suresh Plumber',
      assignedDate: new Date('2024-10-19'),
      completedDate: new Date('2024-10-20'),
      estimatedCost: 500,
      actualCost: 450
    },
    {
      id: '3',
      title: 'Broken Window',
      description: 'Window glass cracked in common room',
      category: 'other',
      priority: 'urgent',
      status: 'open',
      location: 'Block C, Common Room',
      block: 'C',
      reportedBy: 'Security Guard',
      reportedDate: new Date('2024-10-24'),
      estimatedCost: 1500
    }
  ]

  const mockStaff: MaintenanceStaff[] = [
    {
      id: '1',
      name: 'Ravi Kumar',
      role: 'Technician',
      specialization: ['electrical', 'hvac'],
      phone: '+91 9876543210',
      isAvailable: false,
      currentTasks: 2
    },
    {
      id: '2',
      name: 'Suresh Plumber',
      role: 'Plumber',
      specialization: ['plumbing'],
      phone: '+91 9876543211',
      isAvailable: true,
      currentTasks: 0
    },
    {
      id: '3',
      name: 'Amit Carpenter',
      role: 'Carpenter',
      specialization: ['furniture', 'other'],
      phone: '+91 9876543212',
      isAvailable: true,
      currentTasks: 1
    }
  ]

  const requestData = requests.length > 0 ? requests : mockRequests
  const staffData = staff.length > 0 ? staff : mockStaff

  const filteredRequests = requestData.filter(request => {
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus
    const matchesCategory = filterCategory === 'all' || request.category === filterCategory
    const matchesPriority = filterPriority === 'all' || request.priority === filterPriority
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.reportedBy.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesStatus && matchesCategory && matchesPriority && matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800'
      case 'assigned': return 'bg-blue-100 text-blue-800'
      case 'in_progress': return 'bg-yellow-100 text-yellow-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'closed': return 'bg-gray-100 text-gray-800'
      case 'cancelled': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'electrical': return '⚡'
      case 'plumbing': return '🔧'
      case 'furniture': return '🪑'
      case 'cleaning': return '🧹'
      case 'hvac': return '❄️'
      case 'security': return '🔒'
      default: return '🔧'
    }
  }

  const handleCreateRequest = () => {
    if (newRequest.title && newRequest.description) {
      onCreateRequest?.({
        ...newRequest,
        status: 'open'
      })
      setNewRequest({
        title: '',
        description: '',
        category: 'other',
        priority: 'medium',
        location: '',
        roomNumber: '',
        block: '',
        reportedBy: 'Current User',
        estimatedCost: 0
      })
      setIsCreateDialogOpen(false)
    }
  }

  const statistics = {
    totalRequests: requestData.length,
    openRequests: requestData.filter(r => r.status === 'open').length,
    inProgress: requestData.filter(r => r.status === 'in_progress' || r.status === 'assigned').length,
    completedRequests: requestData.filter(r => r.status === 'completed').length,
    urgentRequests: requestData.filter(r => r.priority === 'urgent').length,
    availableStaff: staffData.filter(s => s.isAvailable).length,
    avgResolutionTime: 2.5, // Mock data
    totalCost: requestData.filter(r => r.actualCost).reduce((acc, r) => acc + (r.actualCost || 0), 0)
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Maintenance Tracking</h2>
          <p className="text-gray-600">Track and manage hostel maintenance requests</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Request
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Maintenance Request</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-normal">Title *</label>
                <Input
                  value={newRequest.title}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Brief description of the issue"
                />
              </div>

              <div>
                <label className="text-sm font-normal">Description *</label>
                <Textarea
                  value={newRequest.description}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Detailed description of the problem"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-normal">Category</label>
                  <Select value={newRequest.category} onValueChange={(value: any) => 
                    setNewRequest(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="electrical">Electrical</SelectItem>
                      <SelectItem value="plumbing">Plumbing</SelectItem>
                      <SelectItem value="furniture">Furniture</SelectItem>
                      <SelectItem value="cleaning">Cleaning</SelectItem>
                      <SelectItem value="hvac">HVAC</SelectItem>
                      <SelectItem value="security">Security</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-normal">Priority</label>
                  <Select value={newRequest.priority} onValueChange={(value: any) => 
                    setNewRequest(prev => ({ ...prev, priority: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-normal">Block</label>
                  <Input
                    value={newRequest.block}
                    onChange={(e) => setNewRequest(prev => ({ ...prev, block: e.target.value }))}
                    placeholder="e.g., A, B, C"
                  />
                </div>
                <div>
                  <label className="text-sm font-normal">Room Number</label>
                  <Input
                    value={newRequest.roomNumber}
                    onChange={(e) => setNewRequest(prev => ({ ...prev, roomNumber: e.target.value }))}
                    placeholder="e.g., 101, 205"
                  />
                </div>
                <div>
                  <label className="text-sm font-normal">Estimated Cost (₹)</label>
                  <Input
                    type="number"
                    value={newRequest.estimatedCost}
                    onChange={(e) => setNewRequest(prev => ({ ...prev, estimatedCost: parseFloat(e.target.value) || 0 }))}
                    placeholder="0"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-normal">Location</label>
                <Input
                  value={newRequest.location}
                  onChange={(e) => setNewRequest(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="Specific location details"
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={handleCreateRequest}>
                  Create Request
                </Button>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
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
                <p className="text-sm font-normal text-gray-600">Open Requests</p>
                <p className="text-2xl font-medium text-red-600">{statistics.openRequests}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">In Progress</p>
                <p className="text-2xl font-medium text-yellow-600">{statistics.inProgress}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Completed</p>
                <p className="text-2xl font-medium text-green-600">{statistics.completedRequests}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Available Staff</p>
                <p className="text-2xl font-medium">{statistics.availableStaff}</p>
              </div>
              <User className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-64">
              <Input
                placeholder="Search requests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="electrical">Electrical</SelectItem>
                <SelectItem value="plumbing">Plumbing</SelectItem>
                <SelectItem value="furniture">Furniture</SelectItem>
                <SelectItem value="cleaning">Cleaning</SelectItem>
                <SelectItem value="hvac">HVAC</SelectItem>
                <SelectItem value="security">Security</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <Card key={request.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{getCategoryIcon(request.category)}</span>
                    <h3 className="font-semibold">{request.title}</h3>
                    <Badge className={getStatusColor(request.status)}>
                      {request.status.replace('_', ' ')}
                    </Badge>
                    <Badge className={getPriorityColor(request.priority)}>
                      {request.priority}
                    </Badge>
                  </div>
                  
                  <p className="text-gray-600 mb-3">{request.description}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                    <div>
                      <p className="font-normal">Location</p>
                      <p>{request.location}</p>
                    </div>
                    <div>
                      <p className="font-normal">Reported By</p>
                      <p>{request.reportedBy}</p>
                    </div>
                    <div>
                      <p className="font-normal">Reported Date</p>
                      <p>{request.reportedDate.toLocaleDateString()}</p>
                    </div>
                    {request.assignedTo && (
                      <div>
                        <p className="font-normal">Assigned To</p>
                        <p>{request.assignedTo}</p>
                      </div>
                    )}
                  </div>

                  {request.estimatedCost && (
                    <div className="flex gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Estimated Cost: </span>
                        <span className="font-normal">₹{request.estimatedCost.toLocaleString()}</span>
                      </div>
                      {request.actualCost && (
                        <div>
                          <span className="text-gray-600">Actual Cost: </span>
                          <span className="font-normal">₹{request.actualCost.toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {request.notes && request.notes.length > 0 && (
                    <div className="mt-3">
                      <p className="text-sm font-normal text-gray-700 mb-1">Notes:</p>
                      <div className="space-y-1">
                        {request.notes.map((note, index) => (
                          <p key={index} className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                            {note}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2 ml-4">
                  {request.status === 'open' && (
                    <Button size="sm">
                      Assign
                    </Button>
                  )}
                  {request.status === 'assigned' && (
                    <Button size="sm" onClick={() => onUpdateRequest?.(request.id, { status: 'in_progress' })}>
                      Start Work
                    </Button>
                  )}
                  {request.status === 'in_progress' && (
                    <Button size="sm" onClick={() => onUpdateRequest?.(request.id, { status: 'completed', completedDate: new Date() })}>
                      Complete
                    </Button>
                  )}
                  <Button size="sm" variant="outline" onClick={() => setSelectedRequest(request)}>
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredRequests.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Wrench className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">No requests found</h3>
            <p className="text-gray-500">No maintenance requests match your current filters.</p>
          </CardContent>
        </Card>
      )}

      {/* Staff Availability */}
      <Card>
        <CardHeader>
          <CardTitle>Maintenance Staff</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {staffData.map((member) => (
              <div key={member.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-normal">{member.name}</h4>
                  <Badge className={member.isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                    {member.isAvailable ? 'Available' : 'Busy'}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-2">{member.role}</p>
                <p className="text-sm text-gray-600 mb-2">Phone: {member.phone}</p>
                <p className="text-sm text-gray-600 mb-2">Current Tasks: {member.currentTasks}</p>
                <div className="flex flex-wrap gap-1">
                  {member.specialization.map((spec) => (
                    <Badge key={spec} variant="outline" className="text-xs capitalize">
                      {spec}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
