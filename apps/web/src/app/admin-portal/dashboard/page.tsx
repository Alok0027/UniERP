'use client'

import { useState, useEffect } from 'react'
import { Building, Users, GraduationCap, DollarSign, BookOpen, BarChart3, Settings, LogOut } from 'lucide-react'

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
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  const stats = [
    { title: 'Total Students', value: '2,547', icon: GraduationCap, color: 'bg-blue-500' },
    { title: 'Faculty Members', value: '142', icon: Users, color: 'bg-green-500' },
    { title: 'Active Courses', value: '28', icon: BookOpen, color: 'bg-purple-500' },
    { title: 'Monthly Revenue', value: '₹12.5L', icon: DollarSign, color: 'bg-yellow-500' },
  ]

  const modules = [
    { name: 'Student Management', description: 'Manage student records and enrollment', icon: GraduationCap },
    { name: 'Faculty Management', description: 'Handle faculty information and assignments', icon: Users },
    { name: 'Academic Planning', description: 'Course scheduling and curriculum management', icon: BookOpen },
    { name: 'Financial Management', description: 'Fee collection and financial reporting', icon: DollarSign },
    { name: 'System Analytics', description: 'Comprehensive reports and insights', icon: BarChart3 },
    { name: 'System Settings', description: 'Configure system preferences', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Building className="h-8 w-8 text-purple-600 mr-3" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Admin Portal</h1>
                <p className="text-sm text-gray-500">UniERP Management System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Welcome, {user.name}</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center px-3 py-2 text-sm text-gray-700 hover:text-red-600 transition-colors"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-6 text-white mb-8">
          <h2 className="text-2xl font-bold mb-2">Welcome to Admin Control Center</h2>
          <p className="text-purple-100">
            Complete oversight of the College ERP System with real-time analytics and management tools.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ERP Modules Grid */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">ERP Modules (24 Components)</h3>
              <p className="text-sm text-gray-500">Complete educational management system with 6 major modules</p>
            </div>
            <a 
              href="/admin-portal/modules"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              View All Modules →
            </a>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Examination Management */}
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer hover:border-blue-300">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                  </div>
                  <h4 className="ml-3 font-medium text-gray-900">Examination Management</h4>
                </div>
                <p className="text-sm text-gray-500 mb-3">AI-powered exam system with proctoring</p>
                <div className="space-y-1 text-xs text-gray-600">
                  <div>• Online Proctoring</div>
                  <div>• Question Bank</div>
                  <div>• Auto Grading</div>
                  <div>• Result Processing</div>
                </div>
              </div>

              {/* HR & Payroll */}
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer hover:border-green-300">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Users className="h-5 w-5 text-green-600" />
                  </div>
                  <h4 className="ml-3 font-medium text-gray-900">HR & Payroll</h4>
                </div>
                <p className="text-sm text-gray-500 mb-3">Complete HR management system</p>
                <div className="space-y-1 text-xs text-gray-600">
                  <div>• Payroll Calculation</div>
                  <div>• Performance Appraisal</div>
                  <div>• Leave Management</div>
                  <div>• Biometric Integration</div>
                </div>
              </div>

              {/* Library Management */}
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer hover:border-purple-300">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <BookOpen className="h-5 w-5 text-purple-600" />
                  </div>
                  <h4 className="ml-3 font-medium text-gray-900">Library Management</h4>
                </div>
                <p className="text-sm text-gray-500 mb-3">Digital library with RFID integration</p>
                <div className="space-y-1 text-xs text-gray-600">
                  <div>• Book Catalog</div>
                  <div>• RFID Scanner</div>
                  <div>• Fine Calculator</div>
                  <div>• E-book Integration</div>
                </div>
              </div>

              {/* Hostel Management */}
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer hover:border-orange-300">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Building className="h-5 w-5 text-orange-600" />
                  </div>
                  <h4 className="ml-3 font-medium text-gray-900">Hostel Management</h4>
                </div>
                <p className="text-sm text-gray-500 mb-3">Complete hostel operations management</p>
                <div className="space-y-1 text-xs text-gray-600">
                  <div>• Room Allocation</div>
                  <div>• Mess Billing</div>
                  <div>• Visitor Management</div>
                  <div>• Maintenance Tracking</div>
                </div>
              </div>

              {/* Transport Management */}
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer hover:border-red-300">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <DollarSign className="h-5 w-5 text-red-600" />
                  </div>
                  <h4 className="ml-3 font-medium text-gray-900">Transport Management</h4>
                </div>
                <p className="text-sm text-gray-500 mb-3">GPS tracking and route optimization</p>
                <div className="space-y-1 text-xs text-gray-600">
                  <div>• GPS Tracking</div>
                  <div>• Route Optimization</div>
                  <div>• Vehicle Management</div>
                  <div>• Parent Tracking</div>
                </div>
              </div>

              {/* Alumni Management */}
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer hover:border-indigo-300">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <GraduationCap className="h-5 w-5 text-indigo-600" />
                  </div>
                  <h4 className="ml-3 font-medium text-gray-900">Alumni Management</h4>
                </div>
                <p className="text-sm text-gray-500 mb-3">Alumni network and engagement platform</p>
                <div className="space-y-1 text-xs text-gray-600">
                  <div>• Alumni Database</div>
                  <div>• Event Management</div>
                  <div>• Networking Platform</div>
                  <div>• Donation Tracking</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Users className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Add New Student</span>
              </button>
              <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <BookOpen className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">Create Course</span>
              </button>
              <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <BarChart3 className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">View Reports</span>
              </button>
            </div>
          </div>
        </div>

        {/* Portal Navigation */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 mb-4">Switch to other portals:</p>
          <div className="flex justify-center space-x-4">
            <a href="/faculty-portal/auth/signin" className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
              Faculty Portal
            </a>
            <a href="/student-portal/auth/signin" className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
              Student Portal
            </a>
            <a href="/parent-portal/auth/signin" className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors">
              Parent Portal
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
