'use client'

import React, { useState } from 'react'
import { Home, Users, Bed, MapPin, Filter, Search, Plus, Edit, Trash2 } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { cn } from '../../../lib/utils'

interface Room {
  id: string
  number: string
  block: string
  floor: number
  type: 'single' | 'double' | 'triple' | 'quad'
  capacity: number
  occupied: number
  gender: 'male' | 'female' | 'mixed'
  amenities: string[]
  rent: number
  status: 'available' | 'occupied' | 'maintenance' | 'reserved'
}

interface Student {
  id: string
  name: string
  rollNumber: string
  course: string
  year: number
  gender: 'male' | 'female'
  phone: string
  email: string
  guardianPhone: string
  roomId?: string
  allocationDate?: Date
}

interface RoomAllocationProps {
  rooms?: Room[]
  students?: Student[]
  onAllocateRoom?: (roomId: string, studentId: string) => void
  onDeallocateRoom?: (studentId: string) => void
  onUpdateRoom?: (roomId: string, updates: Partial<Room>) => void
  className?: string
}

export function RoomAllocation({ 
  rooms = [],
  students = [],
  onAllocateRoom,
  onDeallocateRoom,
  onUpdateRoom,
  className 
}: RoomAllocationProps) {
  const [selectedBlock, setSelectedBlock] = useState('all')
  const [selectedFloor, setSelectedFloor] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedGender, setSelectedGender] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [isAllocationDialogOpen, setIsAllocationDialogOpen] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)
  const [selectedStudent, setSelectedStudent] = useState<string>('')

  // Mock data if none provided
  const mockRooms: Room[] = [
    {
      id: '1',
      number: '101',
      block: 'A',
      floor: 1,
      type: 'double',
      capacity: 2,
      occupied: 1,
      gender: 'male',
      amenities: ['AC', 'WiFi', 'Attached Bathroom'],
      rent: 8000,
      status: 'available'
    },
    {
      id: '2',
      number: '102',
      block: 'A',
      floor: 1,
      type: 'triple',
      capacity: 3,
      occupied: 3,
      gender: 'male',
      amenities: ['Fan', 'WiFi', 'Common Bathroom'],
      rent: 6000,
      status: 'occupied'
    },
    {
      id: '3',
      number: '201',
      block: 'B',
      floor: 2,
      type: 'single',
      capacity: 1,
      occupied: 0,
      gender: 'female',
      amenities: ['AC', 'WiFi', 'Attached Bathroom', 'Study Table'],
      rent: 12000,
      status: 'available'
    }
  ]

  const mockStudents: Student[] = [
    {
      id: '1',
      name: 'John Doe',
      rollNumber: 'CS2021001',
      course: 'Computer Science',
      year: 2,
      gender: 'male',
      phone: '+91 9876543210',
      email: 'john.doe@college.edu',
      guardianPhone: '+91 9876543211',
      roomId: '1',
      allocationDate: new Date('2024-01-15')
    },
    {
      id: '2',
      name: 'Jane Smith',
      rollNumber: 'CS2021002',
      course: 'Computer Science',
      year: 2,
      gender: 'female',
      phone: '+91 9876543212',
      email: 'jane.smith@college.edu',
      guardianPhone: '+91 9876543213'
    }
  ]

  const roomData = rooms.length > 0 ? rooms : mockRooms
  const studentData = students.length > 0 ? students : mockStudents

  const filteredRooms = roomData.filter(room => {
    const matchesBlock = selectedBlock === 'all' || room.block === selectedBlock
    const matchesFloor = selectedFloor === 'all' || room.floor.toString() === selectedFloor
    const matchesStatus = selectedStatus === 'all' || room.status === selectedStatus
    const matchesGender = selectedGender === 'all' || room.gender === selectedGender
    const matchesSearch = room.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         room.block.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesBlock && matchesFloor && matchesStatus && matchesGender && matchesSearch
  })

  const unallocatedStudents = studentData.filter(student => !student.roomId)
  const blocks = [...new Set(roomData.map(room => room.block))]
  const floors = [...new Set(roomData.map(room => room.floor.toString()))]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800'
      case 'occupied': return 'bg-blue-100 text-blue-800'
      case 'maintenance': return 'bg-red-100 text-red-800'
      case 'reserved': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getOccupancyColor = (occupied: number, capacity: number) => {
    const ratio = occupied / capacity
    if (ratio === 0) return 'text-green-600'
    if (ratio < 1) return 'text-yellow-600'
    return 'text-red-600'
  }

  const handleAllocateRoom = () => {
    if (selectedRoom && selectedStudent) {
      onAllocateRoom?.(selectedRoom.id, selectedStudent)
      setIsAllocationDialogOpen(false)
      setSelectedRoom(null)
      setSelectedStudent('')
    }
  }

  const statistics = {
    totalRooms: roomData.length,
    availableRooms: roomData.filter(r => r.status === 'available').length,
    occupiedRooms: roomData.filter(r => r.status === 'occupied').length,
    maintenanceRooms: roomData.filter(r => r.status === 'maintenance').length,
    totalCapacity: roomData.reduce((acc, room) => acc + room.capacity, 0),
    totalOccupied: roomData.reduce((acc, room) => acc + room.occupied, 0),
    occupancyRate: roomData.length > 0 ? 
      (roomData.reduce((acc, room) => acc + room.occupied, 0) / roomData.reduce((acc, room) => acc + room.capacity, 0)) * 100 : 0
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Room Allocation</h2>
          <p className="text-gray-600">Manage hostel room assignments and occupancy</p>
        </div>
        <Dialog open={isAllocationDialogOpen} onOpenChange={setIsAllocationDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Allocate Room
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Allocate Room</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-normal">Select Room</label>
                <Select value={selectedRoom?.id || ''} onValueChange={(value) => {
                  const room = roomData.find(r => r.id === value)
                  setSelectedRoom(room || null)
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a room" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomData.filter(r => r.occupied < r.capacity).map(room => (
                      <SelectItem key={room.id} value={room.id}>
                        {room.block}-{room.number} ({room.capacity - room.occupied} available)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm font-normal">Select Student</label>
                <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a student" />
                  </SelectTrigger>
                  <SelectContent>
                    {unallocatedStudents
                      .filter(student => !selectedRoom || student.gender === selectedRoom.gender || selectedRoom.gender === 'mixed')
                      .map(student => (
                      <SelectItem key={student.id} value={student.id}>
                        {student.name} ({student.rollNumber})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex gap-2">
                <Button onClick={handleAllocateRoom} disabled={!selectedRoom || !selectedStudent}>
                  Allocate
                </Button>
                <Button variant="outline" onClick={() => setIsAllocationDialogOpen(false)}>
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
                <p className="text-sm font-normal text-gray-600">Total Rooms</p>
                <p className="text-2xl font-medium">{statistics.totalRooms}</p>
              </div>
              <Home className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Available</p>
                <p className="text-2xl font-medium text-green-600">{statistics.availableRooms}</p>
              </div>
              <Bed className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Occupancy Rate</p>
                <p className="text-2xl font-medium">{statistics.occupancyRate.toFixed(1)}%</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Unallocated</p>
                <p className="text-2xl font-medium text-orange-600">{unallocatedStudents.length}</p>
              </div>
              <Users className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search rooms..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedBlock} onValueChange={setSelectedBlock}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Block" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Blocks</SelectItem>
                {blocks.map(block => (
                  <SelectItem key={block} value={block}>Block {block}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedFloor} onValueChange={setSelectedFloor}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Floor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Floors</SelectItem>
                {floors.map(floor => (
                  <SelectItem key={floor} value={floor}>Floor {floor}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="occupied">Occupied</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="reserved">Reserved</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedGender} onValueChange={setSelectedGender}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="mixed">Mixed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredRooms.map((room) => (
          <Card key={room.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{room.block}-{room.number}</h3>
                    <p className="text-sm text-gray-600">Floor {room.floor}</p>
                  </div>
                  <Badge className={getStatusColor(room.status)}>
                    {room.status}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Type:</span>
                    <span className="font-normal capitalize">{room.type}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Occupancy:</span>
                    <span className={`font-normal ${getOccupancyColor(room.occupied, room.capacity)}`}>
                      {room.occupied}/{room.capacity}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Gender:</span>
                    <span className="font-normal capitalize">{room.gender}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Rent:</span>
                    <span className="font-normal">₹{room.rent.toLocaleString()}</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-normal mb-2">Amenities:</p>
                  <div className="flex flex-wrap gap-1">
                    {room.amenities.map((amenity, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Current Occupants */}
                {room.occupied > 0 && (
                  <div>
                    <p className="text-sm font-normal mb-2">Current Occupants:</p>
                    <div className="space-y-1">
                      {studentData
                        .filter(student => student.roomId === room.id)
                        .map(student => (
                          <div key={student.id} className="flex items-center justify-between text-xs bg-gray-50 p-2 rounded">
                            <span>{student.name}</span>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => onDeallocateRoom?.(student.id)}
                              className="h-6 px-2"
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    className="flex-1"
                    disabled={room.occupied >= room.capacity}
                    onClick={() => {
                      setSelectedRoom(room)
                      setIsAllocationDialogOpen(true)
                    }}
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Allocate
                  </Button>
                  <Button size="sm" variant="outline">
                    <Edit className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredRooms.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Home className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">No rooms found</h3>
            <p className="text-gray-500">Try adjusting your search or filters.</p>
          </CardContent>
        </Card>
      )}

      {/* Unallocated Students */}
      {unallocatedStudents.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Unallocated Students ({unallocatedStudents.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {unallocatedStudents.map((student) => (
                <div key={student.id} className="p-4 border rounded-lg">
                  <h4 className="font-normal">{student.name}</h4>
                  <p className="text-sm text-gray-600">{student.rollNumber}</p>
                  <p className="text-sm text-gray-600">{student.course} - Year {student.year}</p>
                  <p className="text-sm text-gray-600">Gender: {student.gender}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
