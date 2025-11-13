'use client'

import { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useQuery } from 'react-query'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { User, BookOpen, Calendar, DollarSign, MessageSquare, Bell, Eye, Download, LogOut, Heart } from 'lucide-react'

// Function to fetch parent dashboard data from API
const fetchParentDashboard = async () => {
  const response = await fetch('/api/dashboard')
  if (!response.ok) {
    throw new Error('Failed to fetch dashboard data')
  }
  return response.json()
}

export default function ParentDashboard() {
  const { data: session, status } = useSession()
  const [selectedChild, setSelectedChild] = useState('child1')
  
  // Fetch dashboard data from API
  const { data: dashboardData, isLoading: isDashboardLoading } = useQuery(
    ['parentDashboard'],
    fetchParentDashboard,
    {
      enabled: !!session,
      refetchInterval: 60 * 1000, // Refetch every minute
    }
  )

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-600"></div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600">Please sign in to access the parent portal.</p>
        </div>
      </div>
    )
  }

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

  const handleSignOut = () => {
    signOut({ callbackUrl: '/auth/signin' })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-orange-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mr-3">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Parent Portal</h1>
                <p className="text-sm text-gray-500">Monitor your child's progress</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" className="relative">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              </Button>
              <div className="flex items-center space-x-3 bg-orange-50 rounded-full px-4 py-2">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">{session.user?.name}</span>
              </div>
              <Button variant="outline" size="sm" onClick={handleSignOut} className="hover:bg-red-50 hover:border-red-200">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Child Selection */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Select Child</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {children.map((child) => (
              <Card 
                key={child.id}
                className={`cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                  selectedChild === child.id 
                    ? 'ring-2 ring-orange-500 bg-gradient-to-br from-orange-50 to-red-50 shadow-lg' 
                    : 'hover:shadow-xl bg-white'
                }`}
                onClick={() => setSelectedChild(child.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                      selectedChild === child.id 
                        ? 'bg-gradient-to-r from-orange-500 to-red-500' 
                        : 'bg-gradient-to-r from-gray-400 to-gray-500'
                    } shadow-lg`}>
                      <User className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-900">{child.name}</h3>
                      <p className="text-sm text-orange-600 font-medium">{child.studentId}</p>
                      <p className="text-xs text-gray-500 mt-1">{child.class}</p>
                      {selectedChild === child.id && (
                        <div className="mt-2 flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-xs text-green-600 font-medium">Selected</span>
                        </div>
                      )}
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
                    <div key={index} className="border-l-4 border-orange-500 pl-4">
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
