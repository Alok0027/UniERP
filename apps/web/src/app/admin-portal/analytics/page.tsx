'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  GraduationCap, 
  DollarSign, 
  BookOpen, 
  Calendar,
  Target,
  Award,
  AlertCircle,
  Download,
  Filter,
  RefreshCw,
  ArrowLeft,
  Eye,
  PieChart,
  LineChart,
  Activity
} from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'

export default function AnalyticsPage() {
  const [user, setUser] = useState<any>(null)
  const [timeRange, setTimeRange] = useState('30d')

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

  const kpiMetrics = [
    {
      title: 'Total Students',
      value: '2,547',
      change: '+12.5%',
      trend: 'up',
      icon: GraduationCap,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Faculty Members',
      value: '142',
      change: '+3.2%',
      trend: 'up',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Monthly Revenue',
      value: '₹12.5L',
      change: '+18.7%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Course Completion',
      value: '89.3%',
      change: '+5.1%',
      trend: 'up',
      icon: BookOpen,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ]

  const performanceData = [
    {
      category: 'Academic Performance',
      metrics: [
        { label: 'Average GPA', value: '3.42', status: 'good' },
        { label: 'Pass Rate', value: '94.2%', status: 'excellent' },
        { label: 'Dropout Rate', value: '2.1%', status: 'good' },
        { label: 'Grade Distribution', value: 'Normal', status: 'good' }
      ]
    },
    {
      category: 'Attendance Metrics',
      metrics: [
        { label: 'Overall Attendance', value: '87.5%', status: 'good' },
        { label: 'Chronic Absenteeism', value: '3.2%', status: 'warning' },
        { label: 'On-Time Rate', value: '92.1%', status: 'excellent' },
        { label: 'Early Dismissals', value: '1.8%', status: 'good' }
      ]
    },
    {
      category: 'Financial Health',
      metrics: [
        { label: 'Fee Collection Rate', value: '96.8%', status: 'excellent' },
        { label: 'Outstanding Dues', value: '₹2.3L', status: 'warning' },
        { label: 'Revenue Growth', value: '+18.7%', status: 'excellent' },
        { label: 'Cost per Student', value: '₹48,500', status: 'good' }
      ]
    }
  ]

  const recentAlerts = [
    {
      type: 'warning',
      title: 'Low Attendance Alert',
      message: '15 students have attendance below 75%',
      time: '2 hours ago',
      action: 'View Details'
    },
    {
      type: 'info',
      title: 'Fee Collection Update',
      message: 'Monthly fee collection target achieved',
      time: '4 hours ago',
      action: 'View Report'
    },
    {
      type: 'success',
      title: 'Exam Results Published',
      message: 'Mid-term results are now available',
      time: '6 hours ago',
      action: 'View Results'
    }
  ]

  const quickActions = [
    { title: 'Generate Report', icon: Download, color: 'bg-blue-600' },
    { title: 'Export Data', icon: Download, color: 'bg-green-600' },
    { title: 'Schedule Analysis', icon: Calendar, color: 'bg-purple-600' },
    { title: 'View Trends', icon: TrendingUp, color: 'bg-orange-600' }
  ]

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/admin-portal/dashboard">
                <Button variant="ghost" size="sm" className="mr-4">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-medium text-gray-900">System Analytics</h1>
                  <p className="text-sm text-gray-600">Comprehensive insights and reports</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select 
                value={timeRange} 
                onChange={(e) => setTimeRange(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 3 months</option>
                <option value="1y">Last year</option>
              </select>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiMetrics.map((metric, index) => {
            const Icon = metric.icon
            return (
              <Card key={index} className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-normal text-gray-600 mb-1">{metric.title}</p>
                      <p className="text-2xl font-medium text-gray-900">{metric.value}</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                        <span className="text-sm text-green-600 font-normal">{metric.change}</span>
                        <span className="text-sm text-gray-500 ml-1">vs last period</span>
                      </div>
                    </div>
                    <div className={`w-12 h-12 ${metric.bgColor} rounded-lg flex items-center justify-center`}>
                      <Icon className={`h-6 w-6 ${metric.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Performance Metrics */}
          <div className="lg:col-span-2">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {performanceData.map((category, index) => (
                    <div key={index}>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">{category.category}</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        {category.metrics.map((metric, idx) => (
                          <div key={idx} className="bg-gray-50 rounded-lg p-4">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">{metric.label}</span>
                              <div className="flex items-center">
                                <span className="text-lg font-semibold text-gray-900 mr-2">{metric.value}</span>
                                <div className={`w-3 h-3 rounded-full ${
                                  metric.status === 'excellent' ? 'bg-green-500' :
                                  metric.status === 'good' ? 'bg-blue-500' :
                                  metric.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                                }`}></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action, index) => {
                    const Icon = action.icon
                    return (
                      <Button
                        key={index}
                        variant="outline"
                        className="h-auto p-4 flex flex-col items-center space-y-2"
                      >
                        <div className={`w-8 h-8 ${action.color} rounded-lg flex items-center justify-center`}>
                          <Icon className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-xs text-center">{action.title}</span>
                      </Button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Recent Alerts */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  Recent Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAlerts.map((alert, index) => (
                    <div key={index} className="border-l-4 border-blue-500 bg-blue-50 p-3 rounded-r-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-gray-900">{alert.title}</h4>
                          <p className="text-xs text-gray-600 mt-1">{alert.message}</p>
                          <p className="text-xs text-gray-500 mt-2">{alert.time}</p>
                        </div>
                        <Button variant="ghost" size="sm" className="text-xs">
                          {alert.action}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Charts Section */}
        <div className="mt-8 grid lg:grid-cols-2 gap-8">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center">
                <LineChart className="h-5 w-5 mr-2" />
                Student Enrollment Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Interactive chart will be displayed here</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Revenue Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Interactive chart will be displayed here</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
