'use client'

import { useState } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { User, BookOpen, Calendar, DollarSign, MessageSquare, Bell, Eye, Download } from 'lucide-react'

export default function ParentDashboard() {
  const [selectedChild, setSelectedChild] = useState('child1')

  // Mock data for parent dashboard
  const children = [
    {
      id: 'child1',
      name: 'Arjun Mehta',
      studentId: 'CSE21001',
      class: 'B.Tech CSE - 3rd Year',
      section: 'A',
      photo: '/placeholder-student.jpg'
    },
    {
      id: 'child2',
      name: 'Kavya Mehta',
      studentId: 'ECE22045',
      class: 'B.Tech ECE - 2nd Year',
      section: 'B',
      photo: '/placeholder-student.jpg'
    }
  ]

  const currentChild = children.find(child => child.id === selectedChild) || children[0]

  const stats = [
    {
      title: 'Attendance',
      value: '92.5%',
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Academic Performance',
      value: '8.7 CGPA',
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Fee Status',
      value: 'Paid',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Unread Messages',
      value: '3',
      icon: MessageSquare,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  const recentActivities = [
    {
      type: 'attendance',
      message: 'Present in Mathematics class',
      time: '2 hours ago',
      icon: Calendar,
      color: 'text-green-600'
    },
    {
      type: 'grade',
      message: 'Scored 95% in Physics test',
      time: '1 day ago',
      icon: BookOpen,
      color: 'text-blue-600'
    },
    {
      type: 'fee',
      message: 'Semester fee payment received',
      time: '3 days ago',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      type: 'message',
      message: 'New message from class teacher',
      time: '5 days ago',
      icon: MessageSquare,
      color: 'text-orange-600'
    }
  ]

  const upcomingEvents = [
    {
      title: 'Parent-Teacher Meeting',
      date: '2024-02-20',
      time: '10:00 AM',
      type: 'meeting'
    },
    {
      title: 'Mid-term Examinations',
      date: '2024-02-25',
      time: '9:00 AM',
      type: 'exam'
    },
    {
      title: 'Annual Sports Day',
      date: '2024-03-05',
      time: '8:00 AM',
      type: 'event'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-medium text-gray-900">Parent Portal</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                <span className="text-sm font-normal">Mr. Rajesh Mehta</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Child Selection */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Select Child</h2>
          <div className="flex space-x-4">
            {children.map((child) => (
              <Card 
                key={child.id}
                className={`cursor-pointer transition-all ${
                  selectedChild === child.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'
                }`}
                onClick={() => setSelectedChild(child.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-normal">{child.name}</h3>
                      <p className="text-sm text-gray-500">{child.studentId}</p>
                      <p className="text-xs text-gray-400">{child.class}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-normal text-gray-500">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-medium">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Recent Activities */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>
                  Latest updates about {currentChild.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50">
                      <activity.icon className={`w-5 h-5 mt-0.5 ${activity.color}`} />
                      <div className="flex-1">
                        <p className="text-sm font-normal">{activity.message}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Events */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
                <CardDescription>
                  Important dates and events
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-normal text-sm">{event.title}</h4>
                      <p className="text-xs text-gray-500">
                        {new Date(event.date).toLocaleDateString()} at {event.time}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4 text-center">
                <Eye className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <h3 className="font-normal">View Attendance</h3>
                <p className="text-sm text-gray-500">Check daily attendance</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4 text-center">
                <BookOpen className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <h3 className="font-normal">Academic Reports</h3>
                <p className="text-sm text-gray-500">View grades and progress</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4 text-center">
                <DollarSign className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <h3 className="font-normal">Fee Management</h3>
                <p className="text-sm text-gray-500">Pay fees and view history</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4 text-center">
                <Download className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                <h3 className="font-normal">Download Reports</h3>
                <p className="text-sm text-gray-500">Get progress reports</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
