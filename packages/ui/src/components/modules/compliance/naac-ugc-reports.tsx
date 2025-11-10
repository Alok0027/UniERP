'use client'

import { useState } from 'react'
import { 
  FileText, 
  Download, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Filter,
  Search,
  BarChart3,
  TrendingUp,
  Users,
  BookOpen,
  Building,
  Award
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Badge } from '../../ui/badge'
import { Progress } from '../../ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/table'

interface ReportTemplate {
  id: string
  name: string
  type: 'NAAC' | 'UGC' | 'AICTE' | 'NBA'
  category: string
  status: 'draft' | 'in-progress' | 'completed' | 'submitted'
  dueDate: string
  completionPercentage: number
  lastUpdated: string
  sections: ReportSection[]
}

interface ReportSection {
  id: string
  name: string
  status: 'pending' | 'in-progress' | 'completed'
  dataPoints: number
  completedPoints: number
}

interface ComplianceMetric {
  id: string
  name: string
  value: number
  target: number
  unit: string
  trend: 'up' | 'down' | 'stable'
  category: string
}

export function NAACUGCReports() {
  const [selectedReport, setSelectedReport] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const reportTemplates: ReportTemplate[] = [
    {
      id: '1',
      name: 'NAAC Self Study Report (SSR)',
      type: 'NAAC',
      category: 'Accreditation',
      status: 'in-progress',
      dueDate: '2024-03-15',
      completionPercentage: 65,
      lastUpdated: '2024-01-20',
      sections: [
        { id: '1.1', name: 'Curricular Aspects', status: 'completed', dataPoints: 25, completedPoints: 25 },
        { id: '1.2', name: 'Teaching-Learning and Evaluation', status: 'in-progress', dataPoints: 30, completedPoints: 18 },
        { id: '1.3', name: 'Research, Innovations and Extension', status: 'in-progress', dataPoints: 28, completedPoints: 15 },
        { id: '1.4', name: 'Infrastructure and Learning Resources', status: 'completed', dataPoints: 22, completedPoints: 22 },
        { id: '1.5', name: 'Student Support and Progression', status: 'pending', dataPoints: 20, completedPoints: 8 },
        { id: '1.6', name: 'Governance, Leadership and Management', status: 'pending', dataPoints: 18, completedPoints: 5 },
        { id: '1.7', name: 'Institutional Values and Best Practices', status: 'pending', dataPoints: 15, completedPoints: 3 }
      ]
    },
    {
      id: '2',
      name: 'UGC Annual Report',
      type: 'UGC',
      category: 'Annual Compliance',
      status: 'completed',
      dueDate: '2024-04-30',
      completionPercentage: 100,
      lastUpdated: '2024-01-18',
      sections: [
        { id: '2.1', name: 'Academic Programs', status: 'completed', dataPoints: 15, completedPoints: 15 },
        { id: '2.2', name: 'Faculty Details', status: 'completed', dataPoints: 20, completedPoints: 20 },
        { id: '2.3', name: 'Student Enrollment', status: 'completed', dataPoints: 12, completedPoints: 12 },
        { id: '2.4', name: 'Infrastructure', status: 'completed', dataPoints: 18, completedPoints: 18 }
      ]
    },
    {
      id: '3',
      name: 'AICTE Mandatory Disclosure',
      type: 'AICTE',
      category: 'Regulatory',
      status: 'draft',
      dueDate: '2024-02-28',
      completionPercentage: 25,
      lastUpdated: '2024-01-15',
      sections: [
        { id: '3.1', name: 'Institution Details', status: 'in-progress', dataPoints: 10, completedPoints: 8 },
        { id: '3.2', name: 'Program Details', status: 'pending', dataPoints: 15, completedPoints: 2 },
        { id: '3.3', name: 'Faculty Information', status: 'pending', dataPoints: 12, completedPoints: 0 }
      ]
    }
  ]

  const complianceMetrics: ComplianceMetric[] = [
    { id: '1', name: 'Student-Faculty Ratio', value: 15, target: 20, unit: ':1', trend: 'up', category: 'Academic' },
    { id: '2', name: 'PhD Faculty Percentage', value: 68, target: 75, unit: '%', trend: 'up', category: 'Faculty' },
    { id: '3', name: 'Research Publications', value: 245, target: 200, unit: 'papers', trend: 'up', category: 'Research' },
    { id: '4', name: 'Infrastructure Score', value: 85, target: 90, unit: '%', trend: 'stable', category: 'Infrastructure' },
    { id: '5', name: 'Placement Rate', value: 78, target: 80, unit: '%', trend: 'down', category: 'Outcomes' },
    { id: '6', name: 'Library Resources', value: 95000, target: 100000, unit: 'books', trend: 'up', category: 'Resources' }
  ]

  const filteredReports = reportTemplates.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus
    return matchesSearch && matchesType && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'in-progress': return 'bg-blue-100 text-blue-800'
      case 'draft': return 'bg-yellow-100 text-yellow-800'
      case 'submitted': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const generateReport = (reportId: string) => {
    // Simulate report generation
    console.log(`Generating report ${reportId}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-medium tracking-tight">NAAC/UGC Reports</h2>
          <p className="text-muted-foreground">
            Automated compliance reporting and regulatory submissions
          </p>
        </div>
        <Button>
          <FileText className="mr-2 h-4 w-4" />
          New Report Template
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Report Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search reports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="NAAC">NAAC</SelectItem>
                <SelectItem value="UGC">UGC</SelectItem>
                <SelectItem value="AICTE">AICTE</SelectItem>
                <SelectItem value="NBA">NBA</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="submitted">Submitted</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="reports" className="space-y-4">
        <TabsList>
          <TabsTrigger value="reports">Report Templates</TabsTrigger>
          <TabsTrigger value="metrics">Compliance Metrics</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="reports" className="space-y-4">
          {/* Report Templates Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredReports.map((report) => (
              <Card key={report.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{report.name}</CardTitle>
                      <CardDescription>{report.category}</CardDescription>
                    </div>
                    <Badge className={getStatusColor(report.status)}>
                      {report.status.replace('-', ' ')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-normal">{report.completionPercentage}%</span>
                  </div>
                  <Progress value={report.completionPercentage} className="h-2" />
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-muted-foreground">
                      <Calendar className="mr-1 h-4 w-4" />
                      Due: {new Date(report.dueDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Clock className="mr-1 h-4 w-4" />
                      {new Date(report.lastUpdated).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1" onClick={() => generateReport(report.id)}>
                      <FileText className="mr-1 h-4 w-4" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => generateReport(report.id)}>
                      <Download className="mr-1 h-4 w-4" />
                      Export
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="metrics" className="space-y-4">
          {/* Compliance Metrics */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {complianceMetrics.map((metric) => (
              <Card key={metric.id}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-normal">{metric.name}</CardTitle>
                  <div className="flex items-center">
                    {metric.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-600" />}
                    {metric.trend === 'down' && <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />}
                    {metric.trend === 'stable' && <BarChart3 className="h-4 w-4 text-blue-600" />}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-medium">
                    {metric.value.toLocaleString()}{metric.unit}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Target: {metric.target.toLocaleString()}{metric.unit}
                  </div>
                  <div className="mt-2">
                    <Progress 
                      value={(metric.value / metric.target) * 100} 
                      className="h-2" 
                    />
                  </div>
                  <Badge variant="outline" className="mt-2">
                    {metric.category}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          {/* Analytics Dashboard */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Report Completion Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reportTemplates.map((report) => (
                    <div key={report.id} className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-sm font-normal">{report.name}</p>
                        <p className="text-xs text-muted-foreground">{report.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-normal">{report.completionPercentage}%</p>
                        <Progress value={report.completionPercentage} className="h-1 w-20" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Compliance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <CheckCircle className="mr-2 h-4 w-4 text-green-600" />
                      <span className="text-sm">Completed Reports</span>
                    </div>
                    <span className="text-sm font-normal">
                      {reportTemplates.filter(r => r.status === 'completed').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Clock className="mr-2 h-4 w-4 text-blue-600" />
                      <span className="text-sm">In Progress</span>
                    </div>
                    <span className="text-sm font-normal">
                      {reportTemplates.filter(r => r.status === 'in-progress').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <AlertCircle className="mr-2 h-4 w-4 text-yellow-600" />
                      <span className="text-sm">Pending</span>
                    </div>
                    <span className="text-sm font-normal">
                      {reportTemplates.filter(r => r.status === 'draft').length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
