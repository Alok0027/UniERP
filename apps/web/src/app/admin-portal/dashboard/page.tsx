'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Building, Users, GraduationCap, DollarSign, BookOpen, BarChart3, Settings, LogOut, Shield, Activity, TrendingUp } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'

export default function AdminDashboardPage() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Check authentication
    const auth = localStorage.getItem('auth')
    if (auth) {
      const authData = JSON.parse(auth)
      if (authData.isAuthenticated && authData.user.portalType === 'admin') {
        setUser(authData.user)
      } else {
        window.location.href = '/admin-portal/auth/signin'
      }
    } else {
      window.location.href = '/admin-portal/auth/signin'
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('auth')
    window.location.href = '/'
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const stats = [
    { title: 'Total Students', value: '2,547', icon: GraduationCap, change: '+12%' },
    { title: 'Faculty Members', value: '142', icon: Users, change: '+3%' },
    { title: 'Active Courses', value: '28', icon: BookOpen, change: '+2' },
    { title: 'Monthly Revenue', value: '₹12.5L', icon: DollarSign, change: '+18%' },
  ]

  const modules = [
    { name: 'Student Management', description: 'Manage student records and enrollment', icon: GraduationCap, link: '/admin-portal/students' },
    { name: 'Faculty Management', description: 'Handle faculty information and assignments', icon: Users, link: '/admin-portal/faculty' },
    { name: 'Academic Planning', description: 'Course scheduling and curriculum management', icon: BookOpen, link: '/admin-portal/academics' },
    { name: 'Financial Management', description: 'Fee collection and financial reporting', icon: DollarSign, link: '/admin-portal/finance' },
    { name: 'System Analytics', description: 'Comprehensive reports and insights', icon: BarChart3, link: '/admin-portal/analytics' },
    { name: 'System Settings', description: 'Configure system preferences', icon: Settings, link: '/admin-portal/settings' },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header - PayPal/Razorpay Style */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-medium text-gray-900">UniERP Admin</h1>
                <p className="text-sm text-gray-600">Administrative Control Center</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-normal text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-600">Administrator</p>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-medium mb-2">Welcome back, {user.name}!</h2>
              <p className="text-blue-100 text-lg">Manage your institution with powerful administrative tools</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-medium">99.8%</div>
              <div className="text-sm text-blue-100">System Uptime</div>
            </div>
          </div>
        </div>

        {/* Stats Grid - PayPal Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="border-gray-200 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-normal text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-2xl font-medium text-gray-900">{stat.value}</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                        <span className="text-sm text-green-600 font-normal">{stat.change}</span>
                        <span className="text-sm text-gray-500 ml-1">vs last month</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Modules Grid - Clean Design */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Management Modules</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => {
              const Icon = module.icon
              return (
                <Link key={index} href={module.link}>
                  <Card className="border-gray-200 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group">
                    <CardContent className="p-6">
                      <div className="flex items-start">
                        <div className="w-12 h-12 bg-gray-100 group-hover:bg-blue-100 rounded-lg flex items-center justify-center mr-4 transition-colors">
                          <Icon className="h-6 w-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{module.name}</h4>
                          <p className="text-sm text-gray-600 leading-relaxed">{module.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
