'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { Smartphone, Download, Settings, Bell, Wifi, Battery, Signal, Home, User, BookOpen, Calendar } from 'lucide-react'

interface MobileFeature {
  id: string
  name: string
  description: string
  icon: any
  status: 'available' | 'coming_soon' | 'beta'
  downloads: number
  rating: number
}

interface PWAStats {
  totalUsers: number
  activeUsers: number
  installRate: number
  offlineUsage: number
  pushNotifications: number
}

export default function MobileAppPage() {
  const [features, setFeatures] = useState<MobileFeature[]>([])
  const [stats, setStats] = useState<PWAStats | null>(null)
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'analytics' | 'settings'>('overview')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockFeatures: MobileFeature[] = [
      {
        id: '1',
        name: 'Student Dashboard',
        description: 'Access grades, attendance, and announcements',
        icon: User,
        status: 'available',
        downloads: 1250,
        rating: 4.8
      },
      {
        id: '2',
        name: 'Class Schedule',
        description: 'View timetable and class notifications',
        icon: Calendar,
        status: 'available',
        downloads: 1180,
        rating: 4.6
      },
      {
        id: '3',
        name: 'Library Access',
        description: 'Search books and check availability',
        icon: BookOpen,
        status: 'available',
        downloads: 890,
        rating: 4.4
      },
      {
        id: '4',
        name: 'Fee Payment',
        description: 'Pay fees and view payment history',
        icon: Download,
        status: 'beta',
        downloads: 650,
        rating: 4.2
      },
      {
        id: '5',
        name: 'Campus Map',
        description: 'Navigate campus with interactive map',
        icon: Home,
        status: 'coming_soon',
        downloads: 0,
        rating: 0
      }
    ]

    const mockStats: PWAStats = {
      totalUsers: 2450,
      activeUsers: 1890,
      installRate: 68,
      offlineUsage: 23,
      pushNotifications: 1250
    }

    setTimeout(() => {
      setFeatures(mockFeatures)
      setStats(mockStats)
      setLoading(false)
    }, 1000)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'text-green-600 bg-green-100'
      case 'beta': return 'text-yellow-600 bg-yellow-100'
      case 'coming_soon': return 'text-blue-600 bg-blue-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`text-sm ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
        ★
      </span>
    ))
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium text-gray-900 flex items-center">
              <Smartphone className="h-6 w-6 mr-2 text-blue-600" />
              Mobile App (PWA)
            </h1>
            <p className="text-gray-600 mt-1">Progressive Web App for mobile access</p>
          </div>
          <div className="flex space-x-2">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Download className="h-4 w-4 mr-2" />
              Install App
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Settings className="h-4 w-4 mr-2" />
              App Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex space-x-4">
          {[
            { id: 'overview', label: 'App Overview' },
            { id: 'features', label: 'Features' },
            { id: 'analytics', label: 'Usage Analytics' },
            { id: 'settings', label: 'PWA Settings' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg font-normal transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6">
        {activeTab === 'overview' && stats && (
          <>
            {/* PWA Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Users</p>
                      <p className="text-2xl font-medium text-blue-600">{stats.totalUsers.toLocaleString()}</p>
                    </div>
                    <User className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Users</p>
                      <p className="text-2xl font-medium text-green-600">{stats.activeUsers.toLocaleString()}</p>
                    </div>
                    <Signal className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Install Rate</p>
                      <p className="text-2xl font-medium text-purple-600">{stats.installRate}%</p>
                    </div>
                    <Download className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Offline Usage</p>
                      <p className="text-2xl font-medium text-orange-600">{stats.offlineUsage}%</p>
                    </div>
                    <Wifi className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Mobile Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-gray-900">Mobile App Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center">
                    <div className="relative">
                      {/* Phone Frame */}
                      <div className="w-64 h-96 bg-gray-900 rounded-3xl p-2">
                        <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
                          {/* Status Bar */}
                          <div className="bg-blue-600 text-white p-2 flex items-center justify-between text-xs">
                            <div className="flex items-center space-x-1">
                              <Signal className="h-3 w-3" />
                              <Wifi className="h-3 w-3" />
                            </div>
                            <div className="font-normal">UniERP</div>
                            <div className="flex items-center space-x-1">
                              <span>100%</span>
                              <Battery className="h-3 w-3" />
                            </div>
                          </div>
                          
                          {/* App Content */}
                          <div className="p-4">
                            <div className="text-center mb-4">
                              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                <User className="h-8 w-8 text-blue-600" />
                              </div>
                              <h3 className="font-semibold text-gray-900">Welcome Back!</h3>
                              <p className="text-sm text-gray-600">Rahul Sharma</p>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-3">
                              <div className="bg-blue-50 p-3 rounded-lg text-center">
                                <Calendar className="h-6 w-6 text-blue-600 mx-auto mb-1" />
                                <div className="text-xs font-normal">Schedule</div>
                              </div>
                              <div className="bg-green-50 p-3 rounded-lg text-center">
                                <BookOpen className="h-6 w-6 text-green-600 mx-auto mb-1" />
                                <div className="text-xs font-normal">Grades</div>
                              </div>
                              <div className="bg-purple-50 p-3 rounded-lg text-center">
                                <Bell className="h-6 w-6 text-purple-600 mx-auto mb-1" />
                                <div className="text-xs font-normal">Notices</div>
                              </div>
                              <div className="bg-orange-50 p-3 rounded-lg text-center">
                                <Download className="h-6 w-6 text-orange-600 mx-auto mb-1" />
                                <div className="text-xs font-normal">Fees</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-gray-900">PWA Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Download className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-normal text-gray-900">Installable</div>
                        <div className="text-sm text-gray-600">Add to home screen like native app</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Wifi className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-normal text-gray-900">Offline Support</div>
                        <div className="text-sm text-gray-600">Works without internet connection</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Bell className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-normal text-gray-900">Push Notifications</div>
                        <div className="text-sm text-gray-600">Real-time updates and alerts</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Smartphone className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <div className="font-normal text-gray-900">Responsive Design</div>
                        <div className="text-sm text-gray-600">Optimized for all screen sizes</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col">
                    <Download className="h-6 w-6 mb-2" />
                    Generate QR Code
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Bell className="h-6 w-6 mb-2" />
                    Send Push Notification
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Settings className="h-6 w-6 mb-2" />
                    App Configuration
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Smartphone className="h-6 w-6 mb-2" />
                    Update App
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === 'features' && (
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Mobile App Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {features.map((feature) => {
                  const IconComponent = feature.icon
                  return (
                    <Card key={feature.id} className="border-gray-200 hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                              <IconComponent className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900">{feature.name}</h3>
                              <p className="text-sm text-gray-600">{feature.description}</p>
                            </div>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-normal ${getStatusColor(feature.status)}`}>
                            {feature.status.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>
                        
                        {feature.status === 'available' && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Downloads:</span>
                              <span className="font-normal text-gray-900">{feature.downloads.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Rating:</span>
                              <div className="flex items-center space-x-1">
                                {renderStars(feature.rating)}
                                <span className="font-normal text-gray-900 ml-1">{feature.rating}</span>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {feature.status === 'coming_soon' && (
                          <div className="text-center py-4">
                            <p className="text-sm text-gray-500">Coming Soon</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'analytics' && stats && (
          <div className="space-y-6">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Usage Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">User Engagement</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Daily Active Users</span>
                        <span className="font-medium text-gray-900">{Math.round(stats.activeUsers * 0.8).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Weekly Active Users</span>
                        <span className="font-medium text-gray-900">{stats.activeUsers.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Monthly Active Users</span>
                        <span className="font-medium text-gray-900">{stats.totalUsers.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Session Duration</span>
                        <span className="font-medium text-gray-900">8.5 min</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Feature Usage</h3>
                    <div className="space-y-4">
                      {features.filter(f => f.status === 'available').map((feature) => (
                        <div key={feature.id} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">{feature.name}</span>
                            <span className="font-normal text-gray-900">{Math.round(feature.downloads / stats.totalUsers * 100)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${feature.downloads / stats.totalUsers * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">PWA Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">App Manifest</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-normal text-gray-700 mb-1">App Name</label>
                          <input
                            type="text"
                            defaultValue="UniERP Mobile"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-normal text-gray-700 mb-1">Short Name</label>
                          <input
                            type="text"
                            defaultValue="UniERP"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-normal text-gray-700 mb-1">Description</label>
                        <textarea
                          defaultValue="Educational management system for students and faculty"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          rows={3}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Push Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-normal text-gray-900">Enable Push Notifications</div>
                          <div className="text-sm text-gray-600">Send real-time updates to users</div>
                        </div>
                        <Button variant="outline" className="bg-green-50 text-green-700 border-green-300">
                          Enabled
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-normal text-gray-900">Offline Caching</div>
                          <div className="text-sm text-gray-600">Cache content for offline access</div>
                        </div>
                        <Button variant="outline" className="bg-green-50 text-green-700 border-green-300">
                          Enabled
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div>
                          <div className="font-normal text-gray-900">Auto-Update</div>
                          <div className="text-sm text-gray-600">Automatically update app content</div>
                        </div>
                        <Button variant="outline" className="bg-green-50 text-green-700 border-green-300">
                          Enabled
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
