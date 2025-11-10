'use client'

import React, { useState } from 'react'
import { Calendar, MapPin, Users, Clock, Plus, Edit, Trash2, Send, CheckCircle } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Textarea } from '../../ui/textarea'
import { Progress } from '../../ui/progress'
import { cn } from '../../../lib/utils'

interface AlumniEvent {
  id: string
  title: string
  description: string
  type: 'reunion' | 'networking' | 'workshop' | 'seminar' | 'social' | 'fundraising'
  date: Date
  endDate?: Date
  time: string
  venue: string
  capacity: number
  registeredCount: number
  status: 'draft' | 'published' | 'ongoing' | 'completed' | 'cancelled'
  organizer: string
  targetAudience: string[]
  registrationDeadline: Date
  fee?: number
  agenda: string[]
  speakers?: string[]
  images?: string[]
  createdDate: Date
}

interface EventRegistration {
  id: string
  eventId: string
  alumniId: string
  alumniName: string
  email: string
  phone: string
  graduationYear: number
  registrationDate: Date
  status: 'registered' | 'confirmed' | 'attended' | 'cancelled'
  paymentStatus?: 'pending' | 'paid' | 'refunded'
}

interface EventManagementProps {
  events?: AlumniEvent[]
  registrations?: EventRegistration[]
  onCreateEvent?: (event: Omit<AlumniEvent, 'id' | 'createdDate'>) => void
  onUpdateEvent?: (eventId: string, updates: Partial<AlumniEvent>) => void
  onDeleteEvent?: (eventId: string) => void
  onSendInvitations?: (eventId: string) => void
  className?: string
}

export function EventManagement({ 
  events = [],
  registrations = [],
  onCreateEvent,
  onUpdateEvent,
  onDeleteEvent,
  onSendInvitations,
  className 
}: EventManagementProps) {
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterType, setFilterType] = useState('all')
  const [selectedEvent, setSelectedEvent] = useState<AlumniEvent | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [viewMode, setViewMode] = useState<'upcoming' | 'past' | 'all'>('upcoming')

  // Mock data if none provided
  const mockEvents: AlumniEvent[] = [
    {
      id: '1',
      title: 'Annual Alumni Reunion 2024',
      description: 'Join us for our biggest alumni gathering of the year! Reconnect with classmates, share memories, and celebrate our achievements.',
      type: 'reunion',
      date: new Date('2024-12-15'),
      time: '18:00',
      venue: 'College Main Auditorium',
      capacity: 500,
      registeredCount: 287,
      status: 'published',
      organizer: 'Alumni Relations Office',
      targetAudience: ['All Batches'],
      registrationDeadline: new Date('2024-12-10'),
      fee: 1500,
      agenda: [
        'Welcome Reception',
        'Keynote by Distinguished Alumni',
        'Department-wise Meetups',
        'Cultural Program',
        'Dinner & Networking'
      ],
      speakers: ['Dr. Rajesh Kumar (CEO, TechCorp)', 'Ms. Priya Sharma (Founder, EduTech)'],
      createdDate: new Date('2024-10-01')
    },
    {
      id: '2',
      title: 'Tech Talk: AI in Industry',
      description: 'Explore the latest trends in AI and machine learning with industry experts.',
      type: 'seminar',
      date: new Date('2024-11-20'),
      time: '14:00',
      venue: 'Virtual Event',
      capacity: 200,
      registeredCount: 156,
      status: 'published',
      organizer: 'CS Department Alumni',
      targetAudience: ['Computer Science', 'IT'],
      registrationDeadline: new Date('2024-11-18'),
      agenda: [
        'Introduction to AI Trends',
        'Industry Case Studies',
        'Q&A Session',
        'Networking Break'
      ],
      speakers: ['Amit Patel (ML Engineer, Google)', 'Sarah Johnson (AI Researcher)'],
      createdDate: new Date('2024-09-15')
    },
    {
      id: '3',
      title: 'Entrepreneurship Workshop',
      description: 'Learn from successful alumni entrepreneurs about starting and scaling businesses.',
      type: 'workshop',
      date: new Date('2024-10-05'),
      endDate: new Date('2024-10-05'),
      time: '10:00',
      venue: 'Innovation Hub',
      capacity: 50,
      registeredCount: 45,
      status: 'completed',
      organizer: 'Entrepreneurship Cell',
      targetAudience: ['All Departments'],
      registrationDeadline: new Date('2024-10-01'),
      fee: 500,
      agenda: [
        'Startup Ecosystem Overview',
        'Funding Strategies',
        'Hands-on Business Planning',
        'Pitch Practice'
      ],
      createdDate: new Date('2024-08-20')
    }
  ]

  const mockRegistrations: EventRegistration[] = [
    {
      id: '1',
      eventId: '1',
      alumniId: 'ALU001',
      alumniName: 'Rahul Sharma',
      email: 'rahul@email.com',
      phone: '+91 9876543210',
      graduationYear: 2020,
      registrationDate: new Date('2024-10-15'),
      status: 'confirmed',
      paymentStatus: 'paid'
    },
    {
      id: '2',
      eventId: '1',
      alumniId: 'ALU002',
      alumniName: 'Priya Patel',
      email: 'priya@email.com',
      phone: '+91 9876543211',
      graduationYear: 2019,
      registrationDate: new Date('2024-10-20'),
      status: 'registered',
      paymentStatus: 'pending'
    }
  ]

  const eventData = events.length > 0 ? events : mockEvents
  const registrationData = registrations.length > 0 ? registrations : mockRegistrations

  const now = new Date()
  const filteredEvents = eventData.filter(event => {
    const matchesStatus = filterStatus === 'all' || event.status === filterStatus
    const matchesType = filterType === 'all' || event.type === filterType
    const matchesView = viewMode === 'all' || 
                       (viewMode === 'upcoming' && event.date >= now) ||
                       (viewMode === 'past' && event.date < now)
    
    return matchesStatus && matchesType && matchesView
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-800'
      case 'published': return 'bg-blue-100 text-blue-800'
      case 'ongoing': return 'bg-green-100 text-green-800'
      case 'completed': return 'bg-purple-100 text-purple-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'reunion': return 'bg-purple-100 text-purple-800'
      case 'networking': return 'bg-blue-100 text-blue-800'
      case 'workshop': return 'bg-green-100 text-green-800'
      case 'seminar': return 'bg-yellow-100 text-yellow-800'
      case 'social': return 'bg-pink-100 text-pink-800'
      case 'fundraising': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getRegistrationProgress = (registered: number, capacity: number) => {
    return (registered / capacity) * 100
  }

  const statistics = {
    totalEvents: eventData.length,
    upcomingEvents: eventData.filter(e => e.date >= now).length,
    totalRegistrations: registrationData.length,
    avgAttendance: eventData.filter(e => e.status === 'completed').length > 0 
      ? eventData.filter(e => e.status === 'completed').reduce((acc, e) => acc + e.registeredCount, 0) / 
        eventData.filter(e => e.status === 'completed').length 
      : 0
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Event Management</h2>
          <p className="text-gray-600">Organize and manage alumni events and reunions</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Event
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Event</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-normal">Event Title *</label>
                  <Input placeholder="Enter event title" />
                </div>
                <div>
                  <label className="text-sm font-normal">Description *</label>
                  <Textarea placeholder="Describe the event" rows={3} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-normal">Event Type *</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="reunion">Reunion</SelectItem>
                        <SelectItem value="networking">Networking</SelectItem>
                        <SelectItem value="workshop">Workshop</SelectItem>
                        <SelectItem value="seminar">Seminar</SelectItem>
                        <SelectItem value="social">Social</SelectItem>
                        <SelectItem value="fundraising">Fundraising</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-normal">Capacity *</label>
                    <Input type="number" placeholder="Maximum attendees" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-normal">Date *</label>
                    <Input type="date" />
                  </div>
                  <div>
                    <label className="text-sm font-normal">Time *</label>
                    <Input type="time" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-normal">Venue *</label>
                  <Input placeholder="Event location" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-normal">Registration Deadline *</label>
                    <Input type="date" />
                  </div>
                  <div>
                    <label className="text-sm font-normal">Fee (₹)</label>
                    <Input type="number" placeholder="0" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => setIsCreateDialogOpen(false)}>
                    Create Event
                  </Button>
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Events</p>
                <p className="text-2xl font-medium">{statistics.totalEvents}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Upcoming</p>
                <p className="text-2xl font-medium text-green-600">{statistics.upcomingEvents}</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Registrations</p>
                <p className="text-2xl font-medium">{statistics.totalRegistrations}</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Avg Attendance</p>
                <p className="text-2xl font-medium">{statistics.avgAttendance.toFixed(0)}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex gap-2">
              <Button 
                variant={viewMode === 'upcoming' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('upcoming')}
              >
                Upcoming
              </Button>
              <Button 
                variant={viewMode === 'past' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('past')}
              >
                Past
              </Button>
              <Button 
                variant={viewMode === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('all')}
              >
                All
              </Button>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="reunion">Reunion</SelectItem>
                <SelectItem value="networking">Networking</SelectItem>
                <SelectItem value="workshop">Workshop</SelectItem>
                <SelectItem value="seminar">Seminar</SelectItem>
                <SelectItem value="social">Social</SelectItem>
                <SelectItem value="fundraising">Fundraising</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Events List */}
      <div className="space-y-4">
        {filteredEvents.map((event) => (
          <Card key={event.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">{event.title}</h3>
                      <p className="text-sm text-gray-600">{event.organizer}</p>
                    </div>
                    <Badge className={getStatusColor(event.status)}>
                      {event.status}
                    </Badge>
                    <Badge className={getTypeColor(event.type)}>
                      {event.type}
                    </Badge>
                  </div>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{event.date.toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.venue}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{event.registeredCount}/{event.capacity}</span>
                    </div>
                  </div>

                  {/* Registration Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Registration Progress</span>
                      <span>{event.registeredCount}/{event.capacity} ({getRegistrationProgress(event.registeredCount, event.capacity).toFixed(0)}%)</span>
                    </div>
                    <Progress value={getRegistrationProgress(event.registeredCount, event.capacity)} className="w-full" />
                  </div>

                  {/* Event Details */}
                  {event.agenda.length > 0 && (
                    <div className="mb-3">
                      <p className="font-normal text-sm mb-1">Agenda Highlights</p>
                      <div className="flex flex-wrap gap-1">
                        {event.agenda.slice(0, 3).map((item, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {item}
                          </Badge>
                        ))}
                        {event.agenda.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{event.agenda.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}

                  {event.speakers && event.speakers.length > 0 && (
                    <div className="mb-3">
                      <p className="font-normal text-sm mb-1">Speakers</p>
                      <p className="text-sm text-gray-600">{event.speakers.join(', ')}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-gray-600">Registration Deadline: </span>
                      <span className="font-normal">{event.registrationDeadline.toLocaleDateString()}</span>
                    </div>
                    {event.fee && (
                      <div>
                        <span className="text-gray-600">Fee: </span>
                        <span className="font-normal">₹{event.fee}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex gap-2 ml-4">
                  {event.status === 'published' && (
                    <Button size="sm" onClick={() => onSendInvitations?.(event.id)}>
                      <Send className="h-3 w-3 mr-1" />
                      Send Invites
                    </Button>
                  )}
                  <Button size="sm" variant="outline" onClick={() => setSelectedEvent(event)}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => onDeleteEvent?.(event.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-normal text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-500">No events match your current filters.</p>
          </CardContent>
        </Card>
      )}

      {/* Event Registrations */}
      {selectedEvent && (
        <Card>
          <CardHeader>
            <CardTitle>Registrations - {selectedEvent.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {registrationData
                .filter(reg => reg.eventId === selectedEvent.id)
                .map((registration) => (
                <div key={registration.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-normal">{registration.alumniName}</h4>
                    <p className="text-sm text-gray-600">{registration.email}</p>
                    <p className="text-sm text-gray-600">Class of {registration.graduationYear}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={registration.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                      {registration.status}
                    </Badge>
                    {registration.paymentStatus && (
                      <Badge className={registration.paymentStatus === 'paid' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'}>
                        {registration.paymentStatus}
                      </Badge>
                    )}
                    <span className="text-sm text-gray-500">
                      {registration.registrationDate.toLocaleDateString()}
                    </span>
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
