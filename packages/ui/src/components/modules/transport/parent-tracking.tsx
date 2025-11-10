'use client'

import React, { useState } from 'react'
import { MapPin, Bell, Clock, User, Phone, Navigation, AlertCircle, CheckCircle } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Switch } from '../../ui/switch'
import { cn } from '../../../lib/utils'

interface Student {
  id: string
  name: string
  rollNumber: string
  class: string
  parentName: string
  parentPhone: string
  routeId: string
  routeName: string
  pickupStop: string
  dropStop: string
  boardingStatus: 'not_boarded' | 'boarded' | 'dropped'
  currentLocation?: {
    lat: number
    lng: number
    address: string
    timestamp: Date
  }
}

interface Notification {
  id: string
  studentId: string
  type: 'pickup' | 'drop' | 'delay' | 'emergency' | 'route_change'
  message: string
  timestamp: Date
  isRead: boolean
}

interface ParentTrackingProps {
  students?: Student[]
  notifications?: Notification[]
  parentId?: string
  onSendNotification?: (studentId: string, message: string) => void
  onUpdateNotificationSettings?: (settings: any) => void
  className?: string
}

export function ParentTracking({ 
  students = [],
  notifications = [],
  parentId,
  onSendNotification,
  onUpdateNotificationSettings,
  className 
}: ParentTrackingProps) {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [notificationSettings, setNotificationSettings] = useState({
    pickupAlerts: true,
    dropAlerts: true,
    delayAlerts: true,
    emergencyAlerts: true,
    routeChangeAlerts: true,
    smsNotifications: true,
    emailNotifications: false
  })

  // Mock data if none provided
  const mockStudents: Student[] = [
    {
      id: '1',
      name: 'Arjun Kumar',
      rollNumber: 'CS2021001',
      class: '10th A',
      parentName: 'Rajesh Kumar',
      parentPhone: '+91 9876543210',
      routeId: 'R001',
      routeName: 'Route 1 - Electronics City',
      pickupStop: 'Electronic City Phase 1',
      dropStop: 'Electronic City Phase 1',
      boardingStatus: 'boarded',
      currentLocation: {
        lat: 12.8456,
        lng: 77.6632,
        address: 'Bommanahalli Metro Station',
        timestamp: new Date()
      }
    },
    {
      id: '2',
      name: 'Priya Sharma',
      rollNumber: 'CS2021002',
      class: '9th B',
      parentName: 'Suresh Sharma',
      parentPhone: '+91 9876543211',
      routeId: 'R002',
      routeName: 'Route 2 - Whitefield',
      pickupStop: 'Whitefield Main Road',
      dropStop: 'Whitefield Main Road',
      boardingStatus: 'not_boarded'
    }
  ]

  const mockNotifications: Notification[] = [
    {
      id: '1',
      studentId: '1',
      type: 'pickup',
      message: 'Arjun has boarded the bus at Electronic City Phase 1',
      timestamp: new Date(Date.now() - 15 * 60000),
      isRead: false
    },
    {
      id: '2',
      studentId: '1',
      type: 'delay',
      message: 'Bus is running 10 minutes late due to traffic',
      timestamp: new Date(Date.now() - 25 * 60000),
      isRead: true
    },
    {
      id: '3',
      studentId: '2',
      type: 'route_change',
      message: 'Route 2 has been modified. New pickup time: 8:15 AM',
      timestamp: new Date(Date.now() - 2 * 60 * 60000),
      isRead: false
    }
  ]

  const studentData = students.length > 0 ? students : mockStudents
  const notificationData = notifications.length > 0 ? notifications : mockNotifications

  // Filter students for current parent (in real app, this would be based on parentId)
  const myStudents = studentData

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'boarded': return 'bg-blue-100 text-blue-800'
      case 'dropped': return 'bg-green-100 text-green-800'
      case 'not_boarded': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'boarded': return <Navigation className="h-4 w-4" />
      case 'dropped': return <CheckCircle className="h-4 w-4" />
      case 'not_boarded': return <Clock className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'pickup': return <User className="h-4 w-4 text-blue-600" />
      case 'drop': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'delay': return <Clock className="h-4 w-4 text-yellow-600" />
      case 'emergency': return <AlertCircle className="h-4 w-4 text-red-600" />
      case 'route_change': return <Navigation className="h-4 w-4 text-purple-600" />
      default: return <Bell className="h-4 w-4 text-gray-600" />
    }
  }

  const unreadNotifications = notificationData.filter(n => !n.isRead).length

  const estimatedArrival = (student: Student) => {
    // Mock calculation - in real app, this would be based on current location and route
    const baseTime = new Date()
    baseTime.setMinutes(baseTime.getMinutes() + Math.floor(Math.random() * 30) + 10)
    return baseTime
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Track Your Child</h2>
          <p className="text-gray-600">Real-time location and transport updates</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={unreadNotifications > 0 ? "destructive" : "secondary"}>
            <Bell className="h-3 w-3 mr-1" />
            {unreadNotifications} new
          </Badge>
        </div>
      </div>

      {/* Student Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {myStudents.map((student) => (
          <Card key={student.id} className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setSelectedStudent(student)}>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{student.name}</h3>
                    <p className="text-sm text-gray-600">{student.rollNumber} • {student.class}</p>
                  </div>
                  <Badge className={getStatusColor(student.boardingStatus)}>
                    <div className="flex items-center gap-1">
                      {getStatusIcon(student.boardingStatus)}
                      {student.boardingStatus.replace('_', ' ')}
                    </div>
                  </Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Route:</span>
                    <span className="font-normal">{student.routeName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Pickup Stop:</span>
                    <span className="font-normal">{student.pickupStop}</span>
                  </div>
                  {student.boardingStatus === 'boarded' && student.currentLocation && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Current Location:</span>
                      <span className="font-normal">{student.currentLocation.address}</span>
                    </div>
                  )}
                </div>

                {student.boardingStatus === 'boarded' && (
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-normal text-blue-800">En Route</span>
                      </div>
                      <span className="text-sm text-blue-600">
                        ETA: {estimatedArrival(student).toLocaleTimeString('en-US', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                    </div>
                    {student.currentLocation && (
                      <p className="text-xs text-blue-600 mt-1">
                        Last updated: {student.currentLocation.timestamp.toLocaleTimeString()}
                      </p>
                    )}
                  </div>
                )}

                {student.boardingStatus === 'not_boarded' && (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-600" />
                      <span className="text-sm font-normal text-gray-700">Waiting for pickup</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      Expected pickup: {estimatedArrival(student).toLocaleTimeString('en-US', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </p>
                  </div>
                )}

                {student.boardingStatus === 'dropped' && (
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-normal text-green-800">Safely dropped</span>
                    </div>
                    <p className="text-xs text-green-600 mt-1">
                      Dropped at: {student.dropStop}
                    </p>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <MapPin className="h-3 w-3 mr-1" />
                    Track Live
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Phone className="h-3 w-3 mr-1" />
                    Call Driver
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Live Map for Selected Student */}
      {selectedStudent && selectedStudent.boardingStatus === 'boarded' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Live Tracking - {selectedStudent.name}</span>
              <Badge className="bg-green-100 text-green-800">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                  Live
                </div>
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center relative overflow-hidden">
              {/* Mock Map Interface */}
              <div className="absolute inset-0 bg-gray-200 opacity-20"></div>
              <div className="text-center z-10">
                <MapPin className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-700 mb-2">Live Location</h3>
                <p className="text-gray-600">
                  {selectedStudent.currentLocation?.address || 'Location updating...'}
                </p>
              </div>
              
              {/* Mock Vehicle Marker */}
              <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-6 h-6 bg-blue-600 rounded-full border-2 border-white shadow-lg animate-pulse flex items-center justify-center">
                  <Navigation className="h-3 w-3 text-white" />
                </div>
              </div>
              
              {/* Mock Route Path */}
              <div className="absolute top-1/4 left-1/4 w-1/2 h-0.5 bg-blue-400 opacity-60 transform rotate-45"></div>
            </div>
            
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Current Speed:</p>
                <p className="font-normal">35 km/h</p>
              </div>
              <div>
                <p className="text-gray-600">Next Stop:</p>
                <p className="font-normal">BTM Layout</p>
              </div>
              <div>
                <p className="text-gray-600">ETA:</p>
                <p className="font-normal">{estimatedArrival(selectedStudent).toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}</p>
              </div>
              <div>
                <p className="text-gray-600">Distance:</p>
                <p className="font-normal">2.5 km</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {notificationData.slice(0, 5).map((notification) => {
              const student = studentData.find(s => s.id === notification.studentId)
              return (
                <div key={notification.id} className={cn(
                  "flex items-start gap-3 p-3 rounded-lg border",
                  notification.isRead ? "bg-gray-50" : "bg-blue-50 border-blue-200"
                )}>
                  <div className="flex-shrink-0 mt-0.5">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-normal">{student?.name}</p>
                      <span className="text-xs text-gray-500">
                        {notification.timestamp.toLocaleTimeString('en-US', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                  </div>
                  {!notification.isRead && (
                    <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-2"></div>
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-normal">Alert Types</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm">Pickup Alerts</label>
                    <Switch 
                      checked={notificationSettings.pickupAlerts}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({ ...prev, pickupAlerts: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm">Drop Alerts</label>
                    <Switch 
                      checked={notificationSettings.dropAlerts}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({ ...prev, dropAlerts: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm">Delay Alerts</label>
                    <Switch 
                      checked={notificationSettings.delayAlerts}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({ ...prev, delayAlerts: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm">Emergency Alerts</label>
                    <Switch 
                      checked={notificationSettings.emergencyAlerts}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({ ...prev, emergencyAlerts: checked }))
                      }
                    />
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-normal">Delivery Method</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm">SMS Notifications</label>
                    <Switch 
                      checked={notificationSettings.smsNotifications}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({ ...prev, smsNotifications: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm">Email Notifications</label>
                    <Switch 
                      checked={notificationSettings.emailNotifications}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({ ...prev, emailNotifications: checked }))
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <Button onClick={() => onUpdateNotificationSettings?.(notificationSettings)}>
              Save Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
