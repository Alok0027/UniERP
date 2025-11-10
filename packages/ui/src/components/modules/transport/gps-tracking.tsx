'use client'

import React, { useState, useEffect } from 'react'
import { MapPin, Navigation, Clock, Users, AlertTriangle, Play, Pause, RotateCcw } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { cn } from '../../../lib/utils'

interface Vehicle {
  id: string
  number: string
  type: 'bus' | 'van' | 'car'
  capacity: number
  driverName: string
  driverPhone: string
  routeId: string
  routeName: string
  currentLocation: {
    lat: number
    lng: number
    address: string
  }
  speed: number
  status: 'active' | 'inactive' | 'maintenance' | 'emergency'
  lastUpdated: Date
  studentsOnBoard: number
  nextStop: string
  estimatedArrival: Date
}

interface RouteStop {
  id: string
  name: string
  address: string
  lat: number
  lng: number
  estimatedTime: string
  studentsCount: number
  isCompleted: boolean
}

interface GPSTrackingProps {
  vehicles?: Vehicle[]
  selectedVehicleId?: string
  onVehicleSelect?: (vehicleId: string) => void
  onEmergencyAlert?: (vehicleId: string) => void
  className?: string
}

export function GPSTracking({ 
  vehicles = [],
  selectedVehicleId,
  onVehicleSelect,
  onEmergencyAlert,
  className 
}: GPSTrackingProps) {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null)
  const [isLiveTracking, setIsLiveTracking] = useState(true)
  const [mapView, setMapView] = useState<'satellite' | 'roadmap' | 'hybrid'>('roadmap')

  // Mock data if none provided
  const mockVehicles: Vehicle[] = [
    {
      id: '1',
      number: 'KA01AB1234',
      type: 'bus',
      capacity: 40,
      driverName: 'Ravi Kumar',
      driverPhone: '+91 9876543210',
      routeId: 'R001',
      routeName: 'Route 1 - Electronics City',
      currentLocation: {
        lat: 12.8456,
        lng: 77.6632,
        address: 'Electronic City Phase 1, Bangalore'
      },
      speed: 35,
      status: 'active',
      lastUpdated: new Date(),
      studentsOnBoard: 28,
      nextStop: 'Bommanahalli Metro',
      estimatedArrival: new Date(Date.now() + 8 * 60000)
    },
    {
      id: '2',
      number: 'KA01CD5678',
      type: 'bus',
      capacity: 35,
      driverName: 'Suresh Babu',
      driverPhone: '+91 9876543211',
      routeId: 'R002',
      routeName: 'Route 2 - Whitefield',
      currentLocation: {
        lat: 12.9698,
        lng: 77.7500,
        address: 'Whitefield Main Road, Bangalore'
      },
      speed: 0,
      status: 'inactive',
      lastUpdated: new Date(Date.now() - 5 * 60000),
      studentsOnBoard: 0,
      nextStop: 'College Campus',
      estimatedArrival: new Date(Date.now() + 25 * 60000)
    },
    {
      id: '3',
      number: 'KA01EF9012',
      type: 'van',
      capacity: 12,
      driverName: 'Manjunath',
      driverPhone: '+91 9876543212',
      routeId: 'R003',
      routeName: 'Route 3 - Koramangala',
      currentLocation: {
        lat: 12.9279,
        lng: 77.6271,
        address: 'Koramangala 4th Block, Bangalore'
      },
      speed: 25,
      status: 'active',
      lastUpdated: new Date(),
      studentsOnBoard: 8,
      nextStop: 'BTM Layout',
      estimatedArrival: new Date(Date.now() + 12 * 60000)
    }
  ]

  const vehicleData = vehicles.length > 0 ? vehicles : mockVehicles

  useEffect(() => {
    if (selectedVehicleId) {
      const vehicle = vehicleData.find(v => v.id === selectedVehicleId)
      setSelectedVehicle(vehicle || null)
    } else if (vehicleData.length > 0) {
      setSelectedVehicle(vehicleData[0])
    }
  }, [selectedVehicleId, vehicleData])

  // Mock route stops for selected vehicle
  const routeStops: RouteStop[] = [
    {
      id: '1',
      name: 'Electronic City Phase 1',
      address: 'Electronic City Phase 1, Bangalore',
      lat: 12.8456,
      lng: 77.6632,
      estimatedTime: '08:00 AM',
      studentsCount: 8,
      isCompleted: true
    },
    {
      id: '2',
      name: 'Bommanahalli Metro',
      address: 'Bommanahalli Metro Station',
      lat: 12.8567,
      lng: 77.6789,
      estimatedTime: '08:15 AM',
      studentsCount: 12,
      isCompleted: false
    },
    {
      id: '3',
      name: 'BTM Layout',
      address: 'BTM Layout 2nd Stage',
      lat: 12.9165,
      lng: 77.6101,
      estimatedTime: '08:30 AM',
      studentsCount: 8,
      isCompleted: false
    },
    {
      id: '4',
      name: 'College Campus',
      address: 'Main College Campus',
      lat: 12.9716,
      lng: 77.5946,
      estimatedTime: '08:45 AM',
      studentsCount: 0,
      isCompleted: false
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'inactive': return 'bg-gray-100 text-gray-800'
      case 'maintenance': return 'bg-yellow-100 text-yellow-800'
      case 'emergency': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Play className="h-4 w-4" />
      case 'inactive': return <Pause className="h-4 w-4" />
      case 'maintenance': return <RotateCcw className="h-4 w-4" />
      case 'emergency': return <AlertTriangle className="h-4 w-4" />
      default: return <MapPin className="h-4 w-4" />
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  const getTimeUntilArrival = (arrivalTime: Date) => {
    const now = new Date()
    const diff = arrivalTime.getTime() - now.getTime()
    const minutes = Math.floor(diff / 60000)
    return minutes > 0 ? `${minutes} min` : 'Arrived'
  }

  const statistics = {
    activeVehicles: vehicleData.filter(v => v.status === 'active').length,
    totalStudents: vehicleData.reduce((acc, v) => acc + v.studentsOnBoard, 0),
    averageSpeed: vehicleData.filter(v => v.status === 'active').reduce((acc, v) => acc + v.speed, 0) / vehicleData.filter(v => v.status === 'active').length || 0,
    onTimePerformance: 95 // Mock data
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">GPS Tracking</h2>
          <p className="text-gray-600">Real-time vehicle tracking and route monitoring</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant={isLiveTracking ? "default" : "outline"}
            onClick={() => setIsLiveTracking(!isLiveTracking)}
          >
            <Navigation className="h-4 w-4 mr-2" />
            {isLiveTracking ? 'Live Tracking' : 'Start Tracking'}
          </Button>
          <Select value={mapView} onValueChange={(value: any) => setMapView(value)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="roadmap">Road</SelectItem>
              <SelectItem value="satellite">Satellite</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Active Vehicles</p>
                <p className="text-2xl font-medium text-green-600">{statistics.activeVehicles}</p>
              </div>
              <Navigation className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Students Onboard</p>
                <p className="text-2xl font-medium">{statistics.totalStudents}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Avg Speed</p>
                <p className="text-2xl font-medium">{statistics.averageSpeed.toFixed(0)} km/h</p>
              </div>
              <MapPin className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">On-Time %</p>
                <p className="text-2xl font-medium text-green-600">{statistics.onTimePerformance}%</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vehicle List */}
        <Card>
          <CardHeader>
            <CardTitle>Vehicles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {vehicleData.map((vehicle) => (
                <div 
                  key={vehicle.id} 
                  className={cn(
                    "p-3 border rounded-lg cursor-pointer transition-colors",
                    selectedVehicle?.id === vehicle.id ? "border-blue-500 bg-blue-50" : "hover:bg-gray-50"
                  )}
                  onClick={() => {
                    setSelectedVehicle(vehicle)
                    onVehicleSelect?.(vehicle.id)
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-normal">{vehicle.number}</span>
                      <Badge className={getStatusColor(vehicle.status)}>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(vehicle.status)}
                          {vehicle.status}
                        </div>
                      </Badge>
                    </div>
                    {vehicle.status === 'emergency' && (
                      <Button size="sm" variant="destructive" onClick={() => onEmergencyAlert?.(vehicle.id)}>
                        Alert
                      </Button>
                    )}
                  </div>
                  
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>Driver: {vehicle.driverName}</p>
                    <p>Route: {vehicle.routeName}</p>
                    <p>Students: {vehicle.studentsOnBoard}/{vehicle.capacity}</p>
                    <p>Speed: {vehicle.speed} km/h</p>
                    <p>Last Update: {formatTime(vehicle.lastUpdated)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Map Placeholder */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Live Map</span>
              {isLiveTracking && (
                <Badge className="bg-green-100 text-green-800">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                    Live
                  </div>
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center relative overflow-hidden">
              {/* Mock Map Interface */}
              <div className="absolute inset-0 bg-gray-200 opacity-20"></div>
              <div className="text-center z-10">
                <MapPin className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-700 mb-2">Interactive Map</h3>
                <p className="text-gray-600">
                  {selectedVehicle ? 
                    `Tracking ${selectedVehicle.number} - ${selectedVehicle.currentLocation.address}` :
                    'Select a vehicle to view on map'
                  }
                </p>
              </div>
              
              {/* Mock Vehicle Markers */}
              {selectedVehicle && (
                <>
                  <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
                  </div>
                  <div className="absolute top-1/4 right-1/3">
                    <div className="w-3 h-3 bg-gray-400 rounded-full border border-white"></div>
                  </div>
                  <div className="absolute bottom-1/3 left-1/4">
                    <div className="w-3 h-3 bg-gray-400 rounded-full border border-white"></div>
                  </div>
                </>
              )}
            </div>
            
            {selectedVehicle && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-normal">{selectedVehicle.number}</h4>
                  <Badge className={getStatusColor(selectedVehicle.status)}>
                    {selectedVehicle.status}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Current Location:</p>
                    <p className="font-normal">{selectedVehicle.currentLocation.address}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Next Stop:</p>
                    <p className="font-normal">{selectedVehicle.nextStop}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">ETA:</p>
                    <p className="font-normal">{getTimeUntilArrival(selectedVehicle.estimatedArrival)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Students:</p>
                    <p className="font-normal">{selectedVehicle.studentsOnBoard}/{selectedVehicle.capacity}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Route Details */}
      {selectedVehicle && (
        <Card>
          <CardHeader>
            <CardTitle>Route Progress - {selectedVehicle.routeName}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {routeStops.map((stop, index) => (
                <div key={stop.id} className="flex items-center gap-4">
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      "w-4 h-4 rounded-full border-2",
                      stop.isCompleted ? "bg-green-600 border-green-600" : 
                      index === routeStops.findIndex(s => !s.isCompleted) ? "bg-blue-600 border-blue-600" :
                      "bg-gray-200 border-gray-300"
                    )}>
                    </div>
                    {index < routeStops.length - 1 && (
                      <div className={cn(
                        "w-0.5 h-8 mt-1",
                        stop.isCompleted ? "bg-green-600" : "bg-gray-200"
                      )}></div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-normal">{stop.name}</h4>
                        <p className="text-sm text-gray-600">{stop.address}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-normal">{stop.estimatedTime}</p>
                        <p className="text-sm text-gray-600">{stop.studentsCount} students</p>
                      </div>
                    </div>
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
