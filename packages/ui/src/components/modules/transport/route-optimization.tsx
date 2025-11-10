'use client'

import React, { useState } from 'react'
import { Route, MapPin, Clock, Users, Fuel, TrendingUp, Settings, Play, Save } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
// Slider component not available - using range input instead
import { Switch } from '../../ui/switch'
import { cn } from '../../../lib/utils'

interface RouteStop {
  id: string
  name: string
  address: string
  lat: number
  lng: number
  studentsCount: number
  pickupTime: string
  priority: 'high' | 'medium' | 'low'
  isActive: boolean
}

interface OptimizedRoute {
  id: string
  name: string
  vehicleType: 'bus' | 'van' | 'car'
  capacity: number
  stops: RouteStop[]
  totalDistance: number
  totalTime: number
  fuelConsumption: number
  efficiency: number
  cost: number
  status: 'active' | 'draft' | 'optimizing'
}

interface OptimizationSettings {
  prioritizeTime: boolean
  prioritizeFuel: boolean
  prioritizeCapacity: boolean
  maxDetourTime: number
  trafficConsideration: boolean
  weatherConsideration: boolean
}

interface RouteOptimizationProps {
  routes?: OptimizedRoute[]
  onOptimizeRoute?: (routeId: string, settings: OptimizationSettings) => void
  onSaveRoute?: (route: OptimizedRoute) => void
  onActivateRoute?: (routeId: string) => void
  className?: string
}

export function RouteOptimization({ 
  routes = [],
  onOptimizeRoute,
  onSaveRoute,
  onActivateRoute,
  className 
}: RouteOptimizationProps) {
  const [selectedRoute, setSelectedRoute] = useState<OptimizedRoute | null>(null)
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [optimizationProgress, setOptimizationProgress] = useState(0)
  const [isSettingsDialogOpen, setIsSettingsDialogOpen] = useState(false)
  const [optimizationSettings, setOptimizationSettings] = useState<OptimizationSettings>({
    prioritizeTime: true,
    prioritizeFuel: false,
    prioritizeCapacity: true,
    maxDetourTime: 15,
    trafficConsideration: true,
    weatherConsideration: false
  })

  // Mock data if none provided
  const mockRoutes: OptimizedRoute[] = [
    {
      id: '1',
      name: 'Route 1 - Electronics City',
      vehicleType: 'bus',
      capacity: 40,
      stops: [
        {
          id: '1',
          name: 'Electronic City Phase 1',
          address: 'Electronic City Phase 1, Bangalore',
          lat: 12.8456,
          lng: 77.6632,
          studentsCount: 8,
          pickupTime: '08:00 AM',
          priority: 'high',
          isActive: true
        },
        {
          id: '2',
          name: 'Bommanahalli Metro',
          address: 'Bommanahalli Metro Station',
          lat: 12.8567,
          lng: 77.6789,
          studentsCount: 12,
          pickupTime: '08:15 AM',
          priority: 'high',
          isActive: true
        },
        {
          id: '3',
          name: 'BTM Layout',
          address: 'BTM Layout 2nd Stage',
          lat: 12.9165,
          lng: 77.6101,
          studentsCount: 8,
          pickupTime: '08:30 AM',
          priority: 'medium',
          isActive: true
        }
      ],
      totalDistance: 25.5,
      totalTime: 45,
      fuelConsumption: 3.2,
      efficiency: 85,
      cost: 450,
      status: 'active'
    },
    {
      id: '2',
      name: 'Route 2 - Whitefield (Optimized)',
      vehicleType: 'bus',
      capacity: 35,
      stops: [
        {
          id: '4',
          name: 'Whitefield Main Road',
          address: 'Whitefield Main Road, Bangalore',
          lat: 12.9698,
          lng: 77.7500,
          studentsCount: 15,
          pickupTime: '07:45 AM',
          priority: 'high',
          isActive: true
        },
        {
          id: '5',
          name: 'ITPL',
          address: 'International Tech Park',
          lat: 12.9850,
          lng: 77.7414,
          studentsCount: 10,
          pickupTime: '08:00 AM',
          priority: 'medium',
          isActive: true
        }
      ],
      totalDistance: 18.2,
      totalTime: 35,
      fuelConsumption: 2.1,
      efficiency: 92,
      cost: 320,
      status: 'draft'
    }
  ]

  const routeData = routes.length > 0 ? routes : mockRoutes

  const handleOptimizeRoute = async (route: OptimizedRoute) => {
    setIsOptimizing(true)
    setOptimizationProgress(0)
    setSelectedRoute(route)

    // Simulate optimization process
    const interval = setInterval(() => {
      setOptimizationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsOptimizing(false)
          // Create optimized version
          const optimizedRoute = {
            ...route,
            totalDistance: route.totalDistance * 0.85,
            totalTime: route.totalTime * 0.9,
            fuelConsumption: route.fuelConsumption * 0.8,
            efficiency: Math.min(route.efficiency + 10, 100),
            cost: route.cost * 0.85,
            status: 'draft' as const
          }
          setSelectedRoute(optimizedRoute)
          onOptimizeRoute?.(route.id, optimizationSettings)
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return 'text-green-600'
    if (efficiency >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'draft': return 'bg-blue-100 text-blue-800'
      case 'optimizing': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const statistics = {
    totalRoutes: routeData.length,
    activeRoutes: routeData.filter(r => r.status === 'active').length,
    avgEfficiency: routeData.reduce((acc, r) => acc + r.efficiency, 0) / routeData.length,
    totalSavings: routeData.reduce((acc, r) => acc + (r.cost * 0.15), 0) // Mock savings
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Route Optimization</h2>
          <p className="text-gray-600">AI-powered route planning and optimization</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isSettingsDialogOpen} onOpenChange={setIsSettingsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Optimization Settings</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-normal">Optimization Priorities</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm">Minimize Travel Time</label>
                      <Switch 
                        checked={optimizationSettings.prioritizeTime}
                        onCheckedChange={(checked) => 
                          setOptimizationSettings(prev => ({ ...prev, prioritizeTime: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm">Minimize Fuel Consumption</label>
                      <Switch 
                        checked={optimizationSettings.prioritizeFuel}
                        onCheckedChange={(checked) => 
                          setOptimizationSettings(prev => ({ ...prev, prioritizeFuel: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm">Maximize Vehicle Capacity</label>
                      <Switch 
                        checked={optimizationSettings.prioritizeCapacity}
                        onCheckedChange={(checked) => 
                          setOptimizationSettings(prev => ({ ...prev, prioritizeCapacity: checked }))
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-normal">Constraints</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm">Max Detour Time (minutes)</label>
                      <Input
                        type="range"
                        value={optimizationSettings.maxDetourTime}
                        onChange={(e) => 
                          setOptimizationSettings(prev => ({ ...prev, maxDetourTime: parseInt(e.target.value) }))
                        }
                        max={30}
                        min={5}
                        step={5}
                        className="w-full"
                      />
                      <div className="text-xs text-gray-500 mt-1">
                        Current: {optimizationSettings.maxDetourTime} minutes
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-normal">External Factors</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm">Consider Traffic Conditions</label>
                      <Switch 
                        checked={optimizationSettings.trafficConsideration}
                        onCheckedChange={(checked) => 
                          setOptimizationSettings(prev => ({ ...prev, trafficConsideration: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm">Consider Weather Conditions</label>
                      <Switch 
                        checked={optimizationSettings.weatherConsideration}
                        onCheckedChange={(checked) => 
                          setOptimizationSettings(prev => ({ ...prev, weatherConsideration: checked }))
                        }
                      />
                    </div>
                  </div>
                </div>

                <Button onClick={() => setIsSettingsDialogOpen(false)} className="w-full">
                  Save Settings
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button>
            <Route className="h-4 w-4 mr-2" />
            Create Route
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Routes</p>
                <p className="text-2xl font-medium">{statistics.totalRoutes}</p>
              </div>
              <Route className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Active Routes</p>
                <p className="text-2xl font-medium text-green-600">{statistics.activeRoutes}</p>
              </div>
              <Play className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Avg Efficiency</p>
                <p className={`text-2xl font-medium ${getEfficiencyColor(statistics.avgEfficiency)}`}>
                  {statistics.avgEfficiency.toFixed(0)}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Monthly Savings</p>
                <p className="text-2xl font-medium text-green-600">₹{statistics.totalSavings.toFixed(0)}</p>
              </div>
              <Fuel className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Optimization Progress */}
      {isOptimizing && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-normal">Optimizing Route...</span>
                <span className="text-sm text-gray-500">{optimizationProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${optimizationProgress}%` }}
                ></div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <TrendingUp className="h-4 w-4" />
                Analyzing traffic patterns, calculating optimal stops, minimizing fuel consumption...
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Routes List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {routeData.map((route) => (
          <Card key={route.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{route.name}</h3>
                    <p className="text-sm text-gray-600">{route.vehicleType} • {route.capacity} capacity</p>
                  </div>
                  <Badge className={getStatusColor(route.status)}>
                    {route.status}
                  </Badge>
                </div>

                {/* Route Metrics */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Distance:</span>
                      <span className="font-normal">{route.totalDistance} km</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-normal">{route.totalTime} min</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Fuel:</span>
                      <span className="font-normal">{route.fuelConsumption}L</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Efficiency:</span>
                      <span className={`font-normal ${getEfficiencyColor(route.efficiency)}`}>
                        {route.efficiency}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stops Preview */}
                <div>
                  <h4 className="font-normal mb-2">Stops ({route.stops.length})</h4>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {route.stops.map((stop, index) => (
                      <div key={stop.id} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-normal">
                            {index + 1}
                          </span>
                          <span>{stop.name}</span>
                          <Badge className={getPriorityColor(stop.priority)} variant="outline">
                            {stop.priority}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Users className="h-3 w-3" />
                          <span>{stop.studentsCount}</span>
                          <Clock className="h-3 w-3" />
                          <span>{stop.pickupTime}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    onClick={() => handleOptimizeRoute(route)}
                    disabled={isOptimizing}
                    className="flex-1"
                  >
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Optimize
                  </Button>
                  {route.status === 'draft' && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => onActivateRoute?.(route.id)}
                      className="flex-1"
                    >
                      <Play className="h-3 w-3 mr-1" />
                      Activate
                    </Button>
                  )}
                  <Button size="sm" variant="outline" onClick={() => onSaveRoute?.(route)}>
                    <Save className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Optimization Results */}
      {selectedRoute && !isOptimizing && (
        <Card>
          <CardHeader>
            <CardTitle>Optimization Results - {selectedRoute.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-4">
                <h4 className="font-normal">Performance Improvements</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Distance Reduction</span>
                    <span className="font-normal text-green-600">-15%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Time Savings</span>
                    <span className="font-normal text-green-600">-10%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Fuel Savings</span>
                    <span className="font-normal text-green-600">-20%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Cost Reduction</span>
                    <span className="font-normal text-green-600">-15%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-normal">Optimized Metrics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Distance</span>
                    <span className="font-normal">{selectedRoute.totalDistance.toFixed(1)} km</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Time</span>
                    <span className="font-normal">{selectedRoute.totalTime} min</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Fuel Consumption</span>
                    <span className="font-normal">{selectedRoute.fuelConsumption.toFixed(1)}L</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Efficiency Score</span>
                    <span className={`font-normal ${getEfficiencyColor(selectedRoute.efficiency)}`}>
                      {selectedRoute.efficiency}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-normal">Recommendations</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>• Combine stops at BTM Layout for better efficiency</p>
                  <p>• Adjust pickup time by 5 minutes to avoid traffic</p>
                  <p>• Consider larger vehicle for this route</p>
                  <p>• Add backup route for peak traffic hours</p>
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-6">
              <Button onClick={() => onSaveRoute?.(selectedRoute)}>
                Save Optimized Route
              </Button>
              <Button variant="outline" onClick={() => setSelectedRoute(null)}>
                Close
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
