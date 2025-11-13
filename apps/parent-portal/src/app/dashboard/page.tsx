'use client'

import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useQuery } from 'react-query'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { User, BookOpen, Calendar, DollarSign, MessageSquare, Bell, Eye, Download, LogOut, Heart } from 'lucide-react'

// Function to fetch parent profile data
const fetchParentProfile = async () => {
  return {
    profile: {
      name: 'Mr. Rajesh Mehta',
      relation: 'Father',
      phone: '+91 9876543210',
      email: 'rajesh.mehta@email.com'
    },
    quickActions: [
      { title: 'View Reports', icon: BookOpen, href: '/dashboard/reports', color: 'blue' },
      { title: 'Pay Fees', icon: DollarSign, href: '/dashboard/fees', color: 'green' },
      { title: 'Contact Teachers', icon: MessageSquare, href: '/dashboard/messages', color: 'yellow' },
      { title: 'Calendar', icon: Calendar, href: '/dashboard/calendar', color: 'purple' }
    ],
    notifications: [
      { title: 'Parent-Teacher meeting scheduled', time: '2 hours ago', priority: 'high' },
      { title: 'Arjun\'s assignment submitted', time: '4 hours ago', priority: 'medium' },
      { title: 'Priya\'s exam results published', time: '1 day ago', priority: 'high' },
      { title: 'Fee payment reminder', time: '2 days ago', priority: 'medium' },
      { title: 'Sports day event notification', time: '3 days ago', priority: 'low' }
    ]
  }
}

// Function to fetch analytics data
const fetchAnalyticsData = async () => {
  const [childrenRes, activitiesRes, eventsRes, performanceRes] = await Promise.all([
    fetch('/api/analytics?type=children', { credentials: 'include', cache: 'no-store' }),
    fetch('/api/analytics?type=activities', { credentials: 'include', cache: 'no-store' }),
    fetch('/api/analytics?type=events', { credentials: 'include', cache: 'no-store' }),
    fetch('/api/analytics?type=performance', { credentials: 'include', cache: 'no-store' })
  ])

  const [children, activities, events, performance] = await Promise.all([
    childrenRes.json(),
    activitiesRes.json(),
    eventsRes.json(),
    performanceRes.json()
  ])

  return { children, activities, events, performance }
}

export default function ParentDashboard() {
  const { data: session, status } = useSession()
  const [selectedChild, setSelectedChild] = useState('child1')
  
  // State for analytics data
  const [analyticsData, setAnalyticsData] = useState<any>(null)
  const [analyticsLoading, setAnalyticsLoading] = useState(true)
  const [analyticsError, setAnalyticsError] = useState<string | null>(null)

  // Fetch profile data
  const { data: profileData, isLoading: profileLoading } = useQuery(
    ['parentProfile'],
    fetchParentProfile,
    {
      refetchInterval: 5 * 60 * 1000,
    }
  )
  
  // Fetch analytics data on component mount
  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setAnalyticsLoading(true)
        setAnalyticsError(null)
        
        // Fetch all analytics data
        const result = await fetchAnalyticsData()
        setAnalyticsData(result)
        
        console.log('📊 Parent Analytics loaded:', result)
      } catch (error) {
        console.error('❌ Parent Analytics error:', error)
        setAnalyticsError(error instanceof Error ? error.message : 'Failed to load analytics')
      } finally {
        setAnalyticsLoading(false)
      }
    }
    
    loadAnalytics()
  }, [])

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-600"></div>
      </div>
    )
  }

  if (profileLoading || analyticsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-600"></div>
        <span className="ml-3 text-gray-600">
          Loading {profileLoading ? 'profile' : 'analytics'}...
        </span>
      </div>
    )
  }
  
  if (analyticsError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 mb-2">⚠️ Error loading dashboard</div>
          <div className="text-gray-600 mb-4">{analyticsError}</div>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-3 px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-medium text-gray-900 mb-4">Access Denied</h1>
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
                <span className="text-sm font-bold text-gray-700">{session.user?.name}</span>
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
                      <p className="text-sm text-orange-600 font-bold">{child.studentId}</p>
                      <p className="text-xs text-gray-500 mt-1">{child.class}</p>
                      {selectedChild === child.id && (
                        <div className="mt-2 flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-xs text-green-600 font-bold">Selected</span>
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
                    <p className="text-sm font-bold text-gray-500">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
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
                        <p className="text-sm font-bold">{activity.message}</p>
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
                      <h4 className="font-bold text-sm">{event.title}</h4>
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
          <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4 text-center">
                <Eye className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <h3 className="font-bold">View Attendance</h3>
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
