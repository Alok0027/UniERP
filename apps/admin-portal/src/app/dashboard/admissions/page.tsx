'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable } from '@college-erp/ui'
import { Users, FileText, CheckCircle, XCircle, Clock, Plus, Filter, Download } from 'lucide-react'

interface AdmissionForm {
  id: string
  applicationNumber: string
  course: string
  category: string
  status: string
  paymentStatus: string
  submittedAt: string
  student: {
    user: {
      firstName: string
      lastName: string
      email: string
      phone: string
    }
  }
}

export default function AdmissionsPage() {
  const [admissions, setAdmissions] = useState<AdmissionForm[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedStatus, setSelectedStatus] = useState('ALL')

  useEffect(() => {
    fetchAdmissions()
  }, [selectedStatus])

  const fetchAdmissions = async () => {
    try {
      const params = new URLSearchParams()
      if (selectedStatus !== 'ALL') {
        params.append('status', selectedStatus)
      }
      
      const response = await fetch(`/api/admissions?${params}`)
      const data = await response.json()
      setAdmissions(data)
    } catch (error) {
      console.error('Error fetching admissions:', error)
    } finally {
      setLoading(false)
    }
  }

  const stats = [
    {
      title: 'Total Applications',
      value: admissions.length.toString(),
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Approved',
      value: admissions.filter(a => a.status === 'APPROVED').length.toString(),
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Pending',
      value: admissions.filter(a => a.status === 'PENDING').length.toString(),
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      title: 'Rejected',
      value: admissions.filter(a => a.status === 'REJECTED').length.toString(),
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
  ]

  const columns = [
    {
      key: 'applicationNumber' as keyof AdmissionForm,
      title: 'Application No.',
    },
    {
      key: 'student' as keyof AdmissionForm,
      title: 'Student Name',
      render: (value: any) => `${value.user.firstName} ${value.user.lastName}`,
    },
    {
      key: 'course' as keyof AdmissionForm,
      title: 'Course',
    },
    {
      key: 'category' as keyof AdmissionForm,
      title: 'Category',
    },
    {
      key: 'status' as keyof AdmissionForm,
      title: 'Status',
      render: (value: string) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value === 'APPROVED' ? 'bg-green-100 text-green-800' :
          value === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
          value === 'REJECTED' ? 'bg-red-100 text-red-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'paymentStatus' as keyof AdmissionForm,
      title: 'Payment',
      render: (value: string) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value === 'PAID' ? 'bg-green-100 text-green-800' :
          value === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'submittedAt' as keyof AdmissionForm,
      title: 'Submitted',
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
  ]

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">Admission Management</h1>
          <p className="text-muted-foreground">
            Manage student applications and admission process
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Application
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-input rounded-md text-sm"
            >
              <option value="ALL">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
              <option value="WAITLISTED">Waitlisted</option>
            </select>
            <select className="px-3 py-2 border border-input rounded-md text-sm">
              <option>All Courses</option>
              <option>B.Tech CSE</option>
              <option>B.Tech ECE</option>
              <option>B.Tech ME</option>
              <option>MBA</option>
            </select>
            <select className="px-3 py-2 border border-input rounded-md text-sm">
              <option>All Categories</option>
              <option>GENERAL</option>
              <option>OBC</option>
              <option>SC</option>
              <option>ST</option>
              <option>EWS</option>
            </select>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Applications Table */}
      <Card>
        <CardHeader>
          <CardTitle>Applications</CardTitle>
          <CardDescription>
            Complete list of admission applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            data={admissions}
            columns={columns}
            searchable={true}
            pagination={true}
            onRowClick={(admission) => {
              console.log('Selected admission:', admission)
            }}
          />
        </CardContent>
      </Card>
    </div>
  )
}
