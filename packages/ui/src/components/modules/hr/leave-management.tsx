'use client'

import React, { useState } from 'react'
import { Calendar, Clock, CheckCircle, XCircle, Plus, Filter, User, AlertCircle } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Textarea } from '../../ui/textarea'
import { cn } from '../../../lib/utils'

interface LeaveType {
  id: string
  name: string
  code: string
  maxDays: number
  carryForward: boolean
  encashable: boolean
  color: string
}

interface LeaveBalance {
  employeeId: string
  leaveTypeId: string
  leaveTypeName: string
  allocated: number
  used: number
  pending: number
  available: number
}

interface LeaveRequest {
  id: string
  employeeId: string
  employeeName: string
  leaveTypeId: string
  leaveTypeName: string
  startDate: Date
  endDate: Date
  days: number
  reason: string
  status: 'pending' | 'approved' | 'rejected' | 'cancelled'
  appliedDate: Date
  approvedBy?: string
  approvedDate?: Date
  rejectionReason?: string
  isEmergency: boolean
}

interface LeaveManagementProps {
  leaveTypes?: LeaveType[]
  leaveBalances?: LeaveBalance[]
  leaveRequests?: LeaveRequest[]
  currentEmployeeId?: string
  onApplyLeave?: (request: Omit<LeaveRequest, 'id' | 'appliedDate'>) => void
  onApproveLeave?: (requestId: string) => void
  onRejectLeave?: (requestId: string, reason: string) => void
  className?: string
}

export function LeaveManagement({ 
  leaveTypes = [],
  leaveBalances = [],
  leaveRequests = [],
  currentEmployeeId = 'EMP001',
  onApplyLeave,
  onApproveLeave,
  onRejectLeave,
  className 
}: LeaveManagementProps) {
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterEmployee, setFilterEmployee] = useState('all')
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null)
  const [newLeaveRequest, setNewLeaveRequest] = useState({
    leaveTypeId: '',
    startDate: '',
    endDate: '',
    reason: '',
    isEmergency: false
  })

  // Mock data if none provided
  const mockLeaveTypes: LeaveType[] = [
    { id: '1', name: 'Annual Leave', code: 'AL', maxDays: 21, carryForward: true, encashable: true, color: 'bg-blue-100 text-blue-800' },
    { id: '2', name: 'Sick Leave', code: 'SL', maxDays: 12, carryForward: false, encashable: false, color: 'bg-red-100 text-red-800' },
    { id: '3', name: 'Casual Leave', code: 'CL', maxDays: 8, carryForward: false, encashable: false, color: 'bg-green-100 text-green-800' },
    { id: '4', name: 'Maternity Leave', code: 'ML', maxDays: 180, carryForward: false, encashable: false, color: 'bg-purple-100 text-purple-800' },
    { id: '5', name: 'Study Leave', code: 'STL', maxDays: 30, carryForward: false, encashable: false, color: 'bg-yellow-100 text-yellow-800' }
  ]

  const mockLeaveBalances: LeaveBalance[] = [
    { employeeId: 'EMP001', leaveTypeId: '1', leaveTypeName: 'Annual Leave', allocated: 21, used: 8, pending: 2, available: 11 },
    { employeeId: 'EMP001', leaveTypeId: '2', leaveTypeName: 'Sick Leave', allocated: 12, used: 3, pending: 0, available: 9 },
    { employeeId: 'EMP001', leaveTypeId: '3', leaveTypeName: 'Casual Leave', allocated: 8, used: 5, pending: 1, available: 2 }
  ]

  const mockLeaveRequests: LeaveRequest[] = [
    {
      id: '1',
      employeeId: 'EMP001',
      employeeName: 'Dr. Rajesh Kumar',
      leaveTypeId: '1',
      leaveTypeName: 'Annual Leave',
      startDate: new Date('2024-11-15'),
      endDate: new Date('2024-11-17'),
      days: 3,
      reason: 'Family vacation',
      status: 'pending',
      appliedDate: new Date('2024-10-20'),
      isEmergency: false
    },
    {
      id: '2',
      employeeId: 'EMP002',
      employeeName: 'Ms. Priya Sharma',
      leaveTypeId: '2',
      leaveTypeName: 'Sick Leave',
      startDate: new Date('2024-10-22'),
      endDate: new Date('2024-10-23'),
      days: 2,
      reason: 'Fever and cold',
      status: 'approved',
      appliedDate: new Date('2024-10-21'),
      approvedBy: 'Dr. Admin',
      approvedDate: new Date('2024-10-21'),
      isEmergency: true
    },
    {
      id: '3',
      employeeId: 'EMP001',
      employeeName: 'Dr. Rajesh Kumar',
      leaveTypeId: '3',
      leaveTypeName: 'Casual Leave',
      startDate: new Date('2024-10-10'),
      endDate: new Date('2024-10-10'),
      days: 1,
      reason: 'Personal work',
      status: 'rejected',
      appliedDate: new Date('2024-10-08'),
      rejectionReason: 'Insufficient notice period',
      isEmergency: false
    }
  ]

  const leaveTypeData = leaveTypes.length > 0 ? leaveTypes : mockLeaveTypes
  const balanceData = leaveBalances.length > 0 ? leaveBalances : mockLeaveBalances
  const requestData = leaveRequests.length > 0 ? leaveRequests : mockLeaveRequests

  const filteredRequests = requestData.filter(request => {
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus
    const matchesEmployee = filterEmployee === 'all' || request.employeeId === filterEmployee
    return matchesStatus && matchesEmployee
  })

  const myBalances = balanceData.filter(balance => balance.employeeId === currentEmployeeId)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'approved': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      case 'cancelled': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4" />
      case 'approved': return <CheckCircle className="h-4 w-4" />
      case 'rejected': return <XCircle className="h-4 w-4" />
      case 'cancelled': return <XCircle className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const calculateDays = (startDate: string, endDate: string) => {
    if (!startDate || !endDate) return 0
    const start = new Date(startDate)
    const end = new Date(endDate)
    const diffTime = Math.abs(end.getTime() - start.getTime())
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
  }

  const handleApplyLeave = () => {
    if (newLeaveRequest.leaveTypeId && newLeaveRequest.startDate && newLeaveRequest.endDate && newLeaveRequest.reason) {
      const days = calculateDays(newLeaveRequest.startDate, newLeaveRequest.endDate)
      const leaveType = leaveTypeData.find(lt => lt.id === newLeaveRequest.leaveTypeId)
      
      onApplyLeave?.({
        employeeId: currentEmployeeId,
        employeeName: 'Current User',
        leaveTypeId: newLeaveRequest.leaveTypeId,
        leaveTypeName: leaveType?.name || '',
        startDate: new Date(newLeaveRequest.startDate),
        endDate: new Date(newLeaveRequest.endDate),
        days,
        reason: newLeaveRequest.reason,
        status: 'pending',
        isEmergency: newLeaveRequest.isEmergency
      })
      
      setNewLeaveRequest({
        leaveTypeId: '',
        startDate: '',
        endDate: '',
        reason: '',
        isEmergency: false
      })
      setIsApplyDialogOpen(false)
    }
  }

  const statistics = {
    totalRequests: requestData.length,
    pendingRequests: requestData.filter(r => r.status === 'pending').length,
    approvedRequests: requestData.filter(r => r.status === 'approved').length,
    myPendingRequests: requestData.filter(r => r.employeeId === currentEmployeeId && r.status === 'pending').length
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Leave Management</h2>
          <p className="text-gray-600">Manage leave applications and balances</p>
        </div>
        <Dialog open={isApplyDialogOpen} onOpenChange={setIsApplyDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Apply Leave
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Apply for Leave</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-normal">Leave Type *</label>
                <Select value={newLeaveRequest.leaveTypeId} onValueChange={(value) => 
                  setNewLeaveRequest(prev => ({ ...prev, leaveTypeId: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select leave type" />
                  </SelectTrigger>
                  <SelectContent>
                    {leaveTypeData.map(type => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name} ({type.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-normal">Start Date *</label>
                  <Input
                    type="date"
                    value={newLeaveRequest.startDate}
                    onChange={(e) => setNewLeaveRequest(prev => ({ ...prev, startDate: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-normal">End Date *</label>
                  <Input
                    type="date"
                    value={newLeaveRequest.endDate}
                    onChange={(e) => setNewLeaveRequest(prev => ({ ...prev, endDate: e.target.value }))}
                  />
                </div>
              </div>

              {newLeaveRequest.startDate && newLeaveRequest.endDate && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    Total Days: {calculateDays(newLeaveRequest.startDate, newLeaveRequest.endDate)}
                  </p>
                </div>
              )}

              <div>
                <label className="text-sm font-normal">Reason *</label>
                <Textarea
                  value={newLeaveRequest.reason}
                  onChange={(e) => setNewLeaveRequest(prev => ({ ...prev, reason: e.target.value }))}
                  placeholder="Enter reason for leave"
                  rows={3}
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="emergency"
                  checked={newLeaveRequest.isEmergency}
                  onChange={(e) => setNewLeaveRequest(prev => ({ ...prev, isEmergency: e.target.checked }))}
                />
                <label htmlFor="emergency" className="text-sm">Emergency Leave</label>
              </div>

              <div className="flex gap-2">
                <Button onClick={handleApplyLeave}>
                  Apply Leave
                </Button>
                <Button variant="outline" onClick={() => setIsApplyDialogOpen(false)}>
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
                <p className="text-sm font-normal text-gray-600">Total Requests</p>
                <p className="text-2xl font-medium">{statistics.totalRequests}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Pending</p>
                <p className="text-2xl font-medium text-yellow-600">{statistics.pendingRequests}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Approved</p>
                <p className="text-2xl font-medium text-green-600">{statistics.approvedRequests}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">My Pending</p>
                <p className="text-2xl font-medium text-orange-600">{statistics.myPendingRequests}</p>
              </div>
              <User className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leave Balances */}
      <Card>
        <CardHeader>
          <CardTitle>My Leave Balance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {myBalances.map((balance) => {
              const leaveType = leaveTypeData.find(lt => lt.id === balance.leaveTypeId)
              return (
                <div key={balance.leaveTypeId} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-normal">{balance.leaveTypeName}</h4>
                    <Badge className={leaveType?.color}>
                      {leaveType?.code}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Allocated:</span>
                      <span className="font-normal">{balance.allocated}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Used:</span>
                      <span className="font-normal text-red-600">{balance.used}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pending:</span>
                      <span className="font-normal text-yellow-600">{balance.pending}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-gray-600">Available:</span>
                      <span className="font-medium text-green-600">{balance.available}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterEmployee} onValueChange={setFilterEmployee}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Employees</SelectItem>
                <SelectItem value="EMP001">My Requests</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Leave Requests */}
      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <Card key={request.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div>
                      <h3 className="font-semibold">{request.employeeName}</h3>
                      <p className="text-sm text-gray-600">{request.leaveTypeName}</p>
                    </div>
                    <Badge className={getStatusColor(request.status)}>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(request.status)}
                        {request.status}
                      </div>
                    </Badge>
                    {request.isEmergency && (
                      <Badge className="bg-red-100 text-red-800">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        Emergency
                      </Badge>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                    <div>
                      <p className="font-normal">Start Date</p>
                      <p>{request.startDate.toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="font-normal">End Date</p>
                      <p>{request.endDate.toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="font-normal">Days</p>
                      <p>{request.days}</p>
                    </div>
                    <div>
                      <p className="font-normal">Applied Date</p>
                      <p>{request.appliedDate.toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="font-normal text-sm text-gray-700">Reason:</p>
                    <p className="text-sm text-gray-600">{request.reason}</p>
                  </div>

                  {request.status === 'approved' && request.approvedBy && (
                    <div className="text-sm text-green-600">
                      Approved by {request.approvedBy} on {request.approvedDate?.toLocaleDateString()}
                    </div>
                  )}

                  {request.status === 'rejected' && request.rejectionReason && (
                    <div className="text-sm text-red-600">
                      Rejected: {request.rejectionReason}
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2 ml-4">
                  {request.status === 'pending' && (
                    <>
                      <Button size="sm" onClick={() => onApproveLeave?.(request.id)}>
                        Approve
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => onRejectLeave?.(request.id, 'Rejected by supervisor')}>
                        Reject
                      </Button>
                    </>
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
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">No leave requests found</h3>
            <p className="text-gray-500">No leave requests match your current filters.</p>
          </CardContent>
        </Card>
      )}

      {/* Leave Types */}
      <Card>
        <CardHeader>
          <CardTitle>Leave Types</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {leaveTypeData.map((type) => (
              <div key={type.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-normal">{type.name}</h4>
                  <Badge className={type.color}>
                    {type.code}
                  </Badge>
                </div>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>Max Days: {type.maxDays}</p>
                  <p>Carry Forward: {type.carryForward ? 'Yes' : 'No'}</p>
                  <p>Encashable: {type.encashable ? 'Yes' : 'No'}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
