'use client'

import React, { useState } from 'react'
import { Truck, Wrench, User, Calendar, Fuel, AlertTriangle, CheckCircle, Plus, Edit } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Progress } from '../../ui/progress'
import { cn } from '../../../lib/utils'

interface Vehicle {
  id: string
  number: string
  type: 'bus' | 'van' | 'car'
  model: string
  year: number
  capacity: number
  fuelType: 'diesel' | 'petrol' | 'cng' | 'electric'
  status: 'active' | 'maintenance' | 'inactive' | 'repair'
  driverId?: string
  driverName?: string
  routeId?: string
  routeName?: string
  mileage: number
  lastService: Date
  nextService: Date
  insurance: {
    provider: string
    policyNumber: string
    expiryDate: Date
  }
  documents: {
    registration: { number: string; expiryDate: Date }
    permit: { number: string; expiryDate: Date }
    fitness: { expiryDate: Date }
  }
}

interface MaintenanceRecord {
  id: string
  vehicleId: string
  type: 'routine' | 'repair' | 'inspection'
  description: string
  cost: number
  date: Date
  nextDue?: Date
  status: 'completed' | 'pending' | 'overdue'
}

interface VehicleManagementProps {
  vehicles?: Vehicle[]
  maintenanceRecords?: MaintenanceRecord[]
  onAddVehicle?: (vehicle: Omit<Vehicle, 'id'>) => void
  onUpdateVehicle?: (vehicleId: string, updates: Partial<Vehicle>) => void
  onScheduleMaintenance?: (vehicleId: string, maintenance: Omit<MaintenanceRecord, 'id'>) => void
  className?: string
}

export function VehicleManagement({ 
  vehicles = [],
  maintenanceRecords = [],
  onAddVehicle,
  onUpdateVehicle,
  onScheduleMaintenance,
  className 
}: VehicleManagementProps) {
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterType, setFilterType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null)

  // Mock data if none provided
  const mockVehicles: Vehicle[] = [
    {
      id: '1',
      number: 'KA01AB1234',
      type: 'bus',
      model: 'Tata LP 909',
      year: 2020,
      capacity: 40,
      fuelType: 'diesel',
      status: 'active',
      driverId: 'D001',
      driverName: 'Ravi Kumar',
      routeId: 'R001',
      routeName: 'Route 1 - Electronics City',
      mileage: 45000,
      lastService: new Date('2024-09-15'),
      nextService: new Date('2024-12-15'),
      insurance: {
        provider: 'ICICI Lombard',
        policyNumber: 'POL123456789',
        expiryDate: new Date('2025-03-20')
      },
      documents: {
        registration: { number: 'KA01AB1234', expiryDate: new Date('2025-06-15') },
        permit: { number: 'PER789012', expiryDate: new Date('2025-04-10') },
        fitness: { expiryDate: new Date('2025-02-28') }
      }
    },
    {
      id: '2',
      number: 'KA01CD5678',
      type: 'van',
      model: 'Mahindra Bolero',
      year: 2019,
      capacity: 12,
      fuelType: 'diesel',
      status: 'maintenance',
      driverId: 'D002',
      driverName: 'Suresh Babu',
      mileage: 62000,
      lastService: new Date('2024-10-01'),
      nextService: new Date('2024-11-01'),
      insurance: {
        provider: 'Bajaj Allianz',
        policyNumber: 'POL987654321',
        expiryDate: new Date('2025-01-15')
      },
      documents: {
        registration: { number: 'KA01CD5678', expiryDate: new Date('2025-08-20') },
        permit: { number: 'PER345678', expiryDate: new Date('2025-05-25') },
        fitness: { expiryDate: new Date('2025-01-10') }
      }
    }
  ]

  const mockMaintenanceRecords: MaintenanceRecord[] = [
    {
      id: '1',
      vehicleId: '1',
      type: 'routine',
      description: 'Oil change and filter replacement',
      cost: 2500,
      date: new Date('2024-09-15'),
      nextDue: new Date('2024-12-15'),
      status: 'completed'
    },
    {
      id: '2',
      vehicleId: '2',
      type: 'repair',
      description: 'Brake pad replacement',
      cost: 4500,
      date: new Date('2024-10-20'),
      status: 'pending'
    }
  ]

  const vehicleData = vehicles.length > 0 ? vehicles : mockVehicles
  const maintenanceData = maintenanceRecords.length > 0 ? maintenanceRecords : mockMaintenanceRecords

  const filteredVehicles = vehicleData.filter(vehicle => {
    const matchesStatus = filterStatus === 'all' || vehicle.status === filterStatus
    const matchesType = filterType === 'all' || vehicle.type === filterType
    const matchesSearch = vehicle.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (vehicle.driverName && vehicle.driverName.toLowerCase().includes(searchTerm.toLowerCase()))
    
    return matchesStatus && matchesType && matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'maintenance': return 'bg-yellow-100 text-yellow-800'
      case 'inactive': return 'bg-gray-100 text-gray-800'
      case 'repair': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getExpiryStatus = (expiryDate: Date) => {
    const now = new Date()
    const daysUntilExpiry = Math.ceil((expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    
    if (daysUntilExpiry < 0) return { status: 'expired', color: 'text-red-600', text: 'Expired' }
    if (daysUntilExpiry <= 30) return { status: 'expiring', color: 'text-yellow-600', text: `${daysUntilExpiry} days` }
    return { status: 'valid', color: 'text-green-600', text: `${daysUntilExpiry} days` }
  }

  const statistics = {
    totalVehicles: vehicleData.length,
    activeVehicles: vehicleData.filter(v => v.status === 'active').length,
    maintenanceVehicles: vehicleData.filter(v => v.status === 'maintenance' || v.status === 'repair').length,
    avgMileage: vehicleData.reduce((acc, v) => acc + v.mileage, 0) / vehicleData.length,
    expiringDocuments: vehicleData.filter(v => {
      const insurance = getExpiryStatus(v.insurance.expiryDate)
      const registration = getExpiryStatus(v.documents.registration.expiryDate)
      const permit = getExpiryStatus(v.documents.permit.expiryDate)
      const fitness = getExpiryStatus(v.documents.fitness.expiryDate)
      return [insurance, registration, permit, fitness].some(doc => doc.status === 'expiring' || doc.status === 'expired')
    }).length
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Vehicle Management</h2>
          <p className="text-gray-600">Manage fleet vehicles, maintenance, and documentation</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Vehicle
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Vehicle</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-normal">Vehicle Number *</label>
                  <Input placeholder="e.g., KA01AB1234" />
                </div>
                <div>
                  <label className="text-sm font-normal">Type *</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bus">Bus</SelectItem>
                      <SelectItem value="van">Van</SelectItem>
                      <SelectItem value="car">Car</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-normal">Model *</label>
                  <Input placeholder="e.g., Tata LP 909" />
                </div>
                <div>
                  <label className="text-sm font-normal">Year *</label>
                  <Input type="number" placeholder="2020" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-normal">Capacity *</label>
                  <Input type="number" placeholder="40" />
                </div>
                <div>
                  <label className="text-sm font-normal">Fuel Type *</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select fuel type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="diesel">Diesel</SelectItem>
                      <SelectItem value="petrol">Petrol</SelectItem>
                      <SelectItem value="cng">CNG</SelectItem>
                      <SelectItem value="electric">Electric</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => setIsAddDialogOpen(false)}>
                  Add Vehicle
                </Button>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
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
                <p className="text-sm font-normal text-gray-600">Total Vehicles</p>
                <p className="text-2xl font-medium">{statistics.totalVehicles}</p>
              </div>
              <Truck className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Active</p>
                <p className="text-2xl font-medium text-green-600">{statistics.activeVehicles}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">In Maintenance</p>
                <p className="text-2xl font-medium text-yellow-600">{statistics.maintenanceVehicles}</p>
              </div>
              <Wrench className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Expiring Docs</p>
                <p className="text-2xl font-medium text-red-600">{statistics.expiringDocuments}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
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
                placeholder="Search vehicles..."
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
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="repair">Repair</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="bus">Bus</SelectItem>
                <SelectItem value="van">Van</SelectItem>
                <SelectItem value="car">Car</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredVehicles.map((vehicle) => (
          <Card key={vehicle.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{vehicle.number}</h3>
                    <p className="text-sm text-gray-600">{vehicle.model} ({vehicle.year})</p>
                  </div>
                  <Badge className={getStatusColor(vehicle.status)}>
                    {vehicle.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Type:</p>
                    <p className="font-normal capitalize">{vehicle.type}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Capacity:</p>
                    <p className="font-normal">{vehicle.capacity} seats</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Fuel Type:</p>
                    <p className="font-normal capitalize">{vehicle.fuelType}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Mileage:</p>
                    <p className="font-normal">{vehicle.mileage.toLocaleString()} km</p>
                  </div>
                </div>

                {vehicle.driverName && (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-600" />
                      <span className="text-sm font-normal">{vehicle.driverName}</span>
                    </div>
                    {vehicle.routeName && (
                      <p className="text-sm text-gray-600 mt-1">{vehicle.routeName}</p>
                    )}
                  </div>
                )}

                {/* Document Status */}
                <div className="space-y-2">
                  <h4 className="font-normal text-sm">Document Status</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex justify-between">
                      <span>Insurance:</span>
                      <span className={getExpiryStatus(vehicle.insurance.expiryDate).color}>
                        {getExpiryStatus(vehicle.insurance.expiryDate).text}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Registration:</span>
                      <span className={getExpiryStatus(vehicle.documents.registration.expiryDate).color}>
                        {getExpiryStatus(vehicle.documents.registration.expiryDate).text}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Permit:</span>
                      <span className={getExpiryStatus(vehicle.documents.permit.expiryDate).color}>
                        {getExpiryStatus(vehicle.documents.permit.expiryDate).text}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Fitness:</span>
                      <span className={getExpiryStatus(vehicle.documents.fitness.expiryDate).color}>
                        {getExpiryStatus(vehicle.documents.fitness.expiryDate).text}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Maintenance Info */}
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <p className="text-gray-600">Last Service:</p>
                    <p className="font-normal">{vehicle.lastService.toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Next Service:</p>
                    <p className="font-normal">{vehicle.nextService.toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Wrench className="h-3 w-3 mr-1" />
                    Maintenance
                  </Button>
                  <Button size="sm" className="flex-1" onClick={() => setSelectedVehicle(vehicle)}>
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Maintenance Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Maintenance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {maintenanceData.filter(m => m.status === 'pending').map((maintenance) => {
              const vehicle = vehicleData.find(v => v.id === maintenance.vehicleId)
              return (
                <div key={maintenance.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-normal">{vehicle?.number}</h4>
                    <p className="text-sm text-gray-600">{maintenance.description}</p>
                    <p className="text-sm text-gray-600">Type: {maintenance.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-normal">₹{maintenance.cost.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">{maintenance.date.toLocaleDateString()}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
