'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable } from '@college-erp/ui'
import { Shield, FileCheck, AlertCircle, TrendingUp, Download, Upload, Calendar, CheckCircle } from 'lucide-react'

interface ComplianceReport {
  id: string
  title: string
  type: string
  period: string
  status: string
  submittedAt: string
  approvedAt: string
}

interface AccreditationMetric {
  id: string
  name: string
  category: string
  value: number
  target: number
  unit: string
  period: string
}

export default function CompliancePage() {
  const [reports, setReports] = useState<ComplianceReport[]>([])
  const [metrics, setMetrics] = useState<AccreditationMetric[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchComplianceData()
  }, [])

  const fetchComplianceData = async () => {
    try {
      const response = await fetch('/api/compliance')
      const data = await response.json()
      setReports(data.reports || [])
      setMetrics(data.metrics || [])
    } catch (error) {
      console.error('Error fetching compliance data:', error)
    } finally {
      setLoading(false)
    }
  }

  const complianceStats = [
    {
      title: 'UGC Compliance',
      value: '98.5%',
      status: 'Excellent',
      icon: Shield,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'AICTE Reports',
      value: '12/12',
      status: 'Complete',
      icon: FileCheck,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'NAAC Rating',
      value: 'A+',
      status: 'Accredited',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Pending Actions',
      value: '3',
      status: 'Attention Required',
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  const reportColumns = [
    {
      key: 'title' as keyof ComplianceReport,
      title: 'Report Title',
    },
    {
      key: 'type' as keyof ComplianceReport,
      title: 'Type',
      render: (value: string) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value === 'UGC' ? 'bg-blue-100 text-blue-800' :
          value === 'AICTE' ? 'bg-green-100 text-green-800' :
          value === 'NAAC' ? 'bg-purple-100 text-purple-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'period' as keyof ComplianceReport,
      title: 'Period',
    },
    {
      key: 'status' as keyof ComplianceReport,
      title: 'Status',
      render: (value: string) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value === 'APPROVED' ? 'bg-green-100 text-green-800' :
          value === 'SUBMITTED' ? 'bg-blue-100 text-blue-800' :
          value === 'DRAFT' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'submittedAt' as keyof ComplianceReport,
      title: 'Submitted',
      render: (value: string) => value ? new Date(value).toLocaleDateString() : 'Not submitted',
    },
  ]

  const keyMetrics = [
    { name: 'Student-Teacher Ratio', current: 15, target: 20, unit: ':1', status: 'good' },
    { name: 'Faculty with PhD', current: 85, target: 75, unit: '%', status: 'excellent' },
    { name: 'Research Publications', current: 245, target: 200, unit: 'papers', status: 'excellent' },
    { name: 'Industry Partnerships', current: 28, target: 25, unit: 'companies', status: 'good' },
    { name: 'Placement Rate', current: 92, target: 85, unit: '%', status: 'excellent' },
    { name: 'Infrastructure Score', current: 4.2, target: 4.0, unit: '/5', status: 'good' },
  ]

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading compliance data...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">Compliance & Accreditation</h1>
          <p className="text-muted-foreground">
            Manage regulatory compliance and accreditation requirements
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Reports
          </Button>
          <Button>
            <Upload className="w-4 h-4 mr-2" />
            Submit Report
          </Button>
        </div>
      </div>

      {/* Compliance Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {complianceStats.map((stat, index) => (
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
                  <p className="text-xs text-gray-400">{stat.status}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Key Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Accreditation Metrics
            </CardTitle>
            <CardDescription>
              Key performance indicators for accreditation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {keyMetrics.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-normal text-sm">{metric.name}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-lg font-medium">{metric.current}{metric.unit}</span>
                      <span className="text-xs text-gray-500">Target: {metric.target}{metric.unit}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${
                      metric.status === 'excellent' ? 'bg-green-500' :
                      metric.status === 'good' ? 'bg-blue-500' :
                      'bg-yellow-500'
                    }`}></div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      metric.status === 'excellent' ? 'bg-green-100 text-green-800' :
                      metric.status === 'good' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {metric.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Deadlines */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Upcoming Deadlines
            </CardTitle>
            <CardDescription>
              Important compliance and reporting deadlines
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-3 border rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-normal text-sm">AICTE Annual Report</h4>
                  <p className="text-xs text-gray-500">Due: March 31, 2024</p>
                  <p className="text-xs text-red-600 mt-1">7 days remaining</p>
                </div>
                <Button variant="outline" size="sm">
                  Start
                </Button>
              </div>

              <div className="flex items-start space-x-3 p-3 border rounded-lg">
                <Calendar className="w-5 h-5 text-yellow-500 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-normal text-sm">UGC Faculty Data</h4>
                  <p className="text-xs text-gray-500">Due: April 15, 2024</p>
                  <p className="text-xs text-yellow-600 mt-1">21 days remaining</p>
                </div>
                <Button variant="outline" size="sm">
                  Prepare
                </Button>
              </div>

              <div className="flex items-start space-x-3 p-3 border rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-normal text-sm">NAAC Self-Assessment</h4>
                  <p className="text-xs text-gray-500">Due: May 30, 2024</p>
                  <p className="text-xs text-green-600 mt-1">67 days remaining</p>
                </div>
                <Button variant="outline" size="sm">
                  Review
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle>Compliance Reports</CardTitle>
          <CardDescription>
            All compliance reports and their submission status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            data={reports}
            columns={reportColumns}
            searchable={true}
            pagination={true}
            onRowClick={(report) => {
              console.log('Selected report:', report)
            }}
          />
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <FileCheck className="w-8 h-8 mx-auto mb-2 text-blue-600" />
            <h3 className="font-normal">Generate UGC Report</h3>
            <p className="text-sm text-gray-500 mt-1">Create annual UGC compliance report</p>
            <Button className="mt-3" size="sm">Generate</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <h3 className="font-normal">Update Metrics</h3>
            <p className="text-sm text-gray-500 mt-1">Update accreditation metrics data</p>
            <Button className="mt-3" size="sm">Update</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Shield className="w-8 h-8 mx-auto mb-2 text-purple-600" />
            <h3 className="font-normal">Audit Trail</h3>
            <p className="text-sm text-gray-500 mt-1">View compliance audit history</p>
            <Button className="mt-3" size="sm">View</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
