'use client'

import { useState } from 'react'
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter, 
  BarChart3, 
  PieChart, 
  TrendingUp,
  Users,
  GraduationCap,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Settings,
  Play,
  Pause,
  RefreshCw,
  Eye,
  Share,
  Mail,
  Printer,
  Database,
  FileSpreadsheet
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Badge } from '../../ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/table'
import { Progress } from '../../ui/progress'
import { Switch } from '../../ui/switch'

interface ReportTemplate {
  id: string
  name: string
  description: string
  category: string
  format: 'pdf' | 'excel' | 'csv' | 'word'
  parameters: ReportParameter[]
  schedule?: ReportSchedule
  isActive: boolean
  lastGenerated?: string
  generationCount: number
  createdBy: string
}

interface ReportParameter {
  id: string
  name: string
  type: 'date' | 'dateRange' | 'select' | 'multiSelect' | 'text' | 'number'
  label: string
  required: boolean
  defaultValue?: any
  options?: string[]
}

interface ReportSchedule {
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly'
  time: string
  recipients: string[]
  isActive: boolean
}

interface GeneratedReport {
  id: string
  templateId: string
  templateName: string
  format: string
  status: 'generating' | 'completed' | 'failed' | 'scheduled'
  progress: number
  generatedAt: string
  generatedBy: string
  fileSize?: number
  downloadCount: number
  parameters: Record<string, any>
  error?: string
}

export function ReportGeneration() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const reportTemplates: ReportTemplate[] = [
    {
      id: '1',
      name: 'Student Enrollment Report',
      description: 'Comprehensive student enrollment statistics and demographics',
      category: 'Academic',
      format: 'pdf',
      parameters: [
        {
          id: '1',
          name: 'dateRange',
          type: 'dateRange',
          label: 'Date Range',
          required: true
        },
        {
          id: '2',
          name: 'department',
          type: 'multiSelect',
          label: 'Departments',
          required: false,
          options: ['Computer Science', 'Electronics', 'Mechanical', 'Civil']
        }
      ],
      schedule: {
        frequency: 'monthly',
        time: '09:00',
        recipients: ['admin@college.edu', 'principal@college.edu'],
        isActive: true
      },
      isActive: true,
      lastGenerated: '2024-01-20T09:00:00Z',
      generationCount: 24,
      createdBy: 'Academic Officer'
    },
    {
      id: '2',
      name: 'Financial Summary',
      description: 'Fee collection, expenses, and financial overview',
      category: 'Finance',
      format: 'excel',
      parameters: [
        {
          id: '1',
          name: 'month',
          type: 'select',
          label: 'Month',
          required: true,
          options: ['January', 'February', 'March', 'April', 'May', 'June']
        },
        {
          id: '2',
          name: 'includeDetails',
          type: 'select',
          label: 'Include Details',
          required: false,
          options: ['Yes', 'No'],
          defaultValue: 'No'
        }
      ],
      isActive: true,
      lastGenerated: '2024-01-19T14:30:00Z',
      generationCount: 18,
      createdBy: 'Finance Manager'
    },
    {
      id: '3',
      name: 'Faculty Performance Report',
      description: 'Faculty evaluation, teaching load, and performance metrics',
      category: 'HR',
      format: 'pdf',
      parameters: [
        {
          id: '1',
          name: 'semester',
          type: 'select',
          label: 'Semester',
          required: true,
          options: ['Spring 2024', 'Fall 2023', 'Summer 2023']
        }
      ],
      isActive: false,
      generationCount: 6,
      createdBy: 'HR Manager'
    }
  ]

  const generatedReports: GeneratedReport[] = [
    {
      id: '1',
      templateId: '1',
      templateName: 'Student Enrollment Report',
      format: 'pdf',
      status: 'completed',
      progress: 100,
      generatedAt: '2024-01-20T09:00:00Z',
      generatedBy: 'System (Scheduled)',
      fileSize: 2048576,
      downloadCount: 15,
      parameters: {
        dateRange: '2024-01-01 to 2024-01-31',
        department: ['Computer Science', 'Electronics']
      }
    },
    {
      id: '2',
      templateId: '2',
      templateName: 'Financial Summary',
      format: 'excel',
      status: 'generating',
      progress: 65,
      generatedAt: '2024-01-20T14:30:00Z',
      generatedBy: 'Finance Manager',
      downloadCount: 0,
      parameters: {
        month: 'January',
        includeDetails: 'Yes'
      }
    },
    {
      id: '3',
      templateId: '1',
      templateName: 'Student Enrollment Report',
      format: 'pdf',
      status: 'failed',
      progress: 0,
      generatedAt: '2024-01-19T16:45:00Z',
      generatedBy: 'Academic Officer',
      downloadCount: 0,
      parameters: {
        dateRange: '2024-01-01 to 2024-01-31'
      },
      error: 'Database connection timeout'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'generating': case 'scheduled': return 'bg-blue-100 text-blue-800'
      case 'failed': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'pdf': return FileText
      case 'excel': return FileSpreadsheet
      case 'csv': return Database
      case 'word': return FileText
      default: return FileText
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Academic': return GraduationCap
      case 'Finance': return DollarSign
      case 'HR': return Users
      case 'Administrative': return Settings
      default: return BarChart3
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const filteredTemplates = reportTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const activeTemplates = reportTemplates.filter(t => t.isActive).length
  const scheduledReports = reportTemplates.filter(t => t.schedule?.isActive).length
  const todayReports = generatedReports.filter(r => 
    new Date(r.generatedAt).toDateString() === new Date().toDateString()
  ).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-medium tracking-tight">Report Generation</h2>
          <p className="text-muted-foreground">
            PDF/Excel export functionality with automated report generation
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Report Settings
          </Button>
          <Button>
            <FileText className="mr-2 h-4 w-4" />
            Create Template
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Active Templates</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{activeTemplates}</div>
            <p className="text-xs text-muted-foreground">
              Out of {reportTemplates.length} total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Scheduled Reports</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{scheduledReports}</div>
            <p className="text-xs text-muted-foreground">
              Automated generation
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Generated Today</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{todayReports}</div>
            <p className="text-xs text-muted-foreground">
              Reports created today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Success Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">94.2%</div>
            <p className="text-xs text-muted-foreground">
              Generation success rate
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="templates" className="space-y-4">
        <TabsList>
          <TabsTrigger value="templates">Report Templates</TabsTrigger>
          <TabsTrigger value="generated">Generated Reports</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Filter Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search templates..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Academic">Academic</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="HR">HR</SelectItem>
                    <SelectItem value="Administrative">Administrative</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Report Templates */}
          <div className="grid gap-4">
            {filteredTemplates.map((template) => {
              const FormatIcon = getFormatIcon(template.format)
              const CategoryIcon = getCategoryIcon(template.category)
              return (
                <Card key={template.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <CategoryIcon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle>{template.name}</CardTitle>
                          <CardDescription>{template.description}</CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{template.category}</Badge>
                        <Badge variant="outline">
                          <FormatIcon className="mr-1 h-3 w-3" />
                          {template.format.toUpperCase()}
                        </Badge>
                        <Switch checked={template.isActive} />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <span className="text-sm font-normal">Parameters:</span>
                        <p className="text-sm">{template.parameters.length} required</p>
                      </div>
                      <div>
                        <span className="text-sm font-normal">Generated:</span>
                        <p className="text-sm">{template.generationCount} times</p>
                      </div>
                      <div>
                        <span className="text-sm font-normal">Last Run:</span>
                        <p className="text-sm">
                          {template.lastGenerated 
                            ? new Date(template.lastGenerated).toLocaleDateString()
                            : 'Never'
                          }
                        </p>
                      </div>
                      <div>
                        <span className="text-sm font-normal">Schedule:</span>
                        <p className="text-sm">
                          {template.schedule?.isActive 
                            ? `${template.schedule.frequency} at ${template.schedule.time}`
                            : 'Manual only'
                          }
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm">
                        <Play className="mr-1 h-4 w-4" />
                        Generate Now
                      </Button>
                      <Button size="sm" variant="outline">
                        <Settings className="mr-1 h-4 w-4" />
                        Configure
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="mr-1 h-4 w-4" />
                        Preview
                      </Button>
                      <Button size="sm" variant="outline">
                        <Calendar className="mr-1 h-4 w-4" />
                        Schedule
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="generated" className="space-y-4">
          {/* Generated Reports */}
          <Card>
            <CardHeader>
              <CardTitle>Generated Reports</CardTitle>
              <CardDescription>
                Recently generated reports and their status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report</TableHead>
                      <TableHead>Format</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Generated By</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>Downloads</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {generatedReports.map((report) => {
                      const FormatIcon = getFormatIcon(report.format)
                      return (
                        <TableRow key={report.id}>
                          <TableCell>
                            <div>
                              <div className="font-normal">{report.templateName}</div>
                              <div className="text-sm text-muted-foreground">
                                {new Date(report.generatedAt).toLocaleString()}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <FormatIcon className="mr-2 h-4 w-4" />
                              {report.format.toUpperCase()}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(report.status)}>
                              {report.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {report.status === 'generating' ? (
                              <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span>Progress</span>
                                  <span>{report.progress}%</span>
                                </div>
                                <Progress value={report.progress} className="h-2" />
                              </div>
                            ) : (
                              <span className="text-sm">
                                {report.status === 'completed' ? '100%' : '0%'}
                              </span>
                            )}
                          </TableCell>
                          <TableCell className="text-sm">{report.generatedBy}</TableCell>
                          <TableCell className="text-sm">
                            {report.fileSize ? formatFileSize(report.fileSize) : '-'}
                          </TableCell>
                          <TableCell>{report.downloadCount}</TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              {report.status === 'completed' && (
                                <>
                                  <Button size="sm" variant="ghost">
                                    <Download className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" variant="ghost">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  <Button size="sm" variant="ghost">
                                    <Share className="h-4 w-4" />
                                  </Button>
                                </>
                              )}
                              {report.status === 'generating' && (
                                <Button size="sm" variant="ghost">
                                  <Pause className="h-4 w-4" />
                                </Button>
                              )}
                              {report.status === 'failed' && (
                                <Button size="sm" variant="ghost">
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-4">
          {/* Scheduled Reports */}
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>
                Automated report generation schedules
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportTemplates.filter(t => t.schedule).map((template) => {
                  const CategoryIcon = getCategoryIcon(template.category)
                  return (
                    <div key={template.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <CategoryIcon className="h-5 w-5 text-blue-600" />
                          <div>
                            <div className="font-normal">{template.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {template.schedule?.frequency} at {template.schedule?.time}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={template.schedule?.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {template.schedule?.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                          <Switch checked={template.schedule?.isActive} />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-normal">Recipients:</span>
                          <p className="text-muted-foreground">
                            {template.schedule?.recipients.length} email(s)
                          </p>
                        </div>
                        <div>
                          <span className="font-normal">Last Generated:</span>
                          <p className="text-muted-foreground">
                            {template.lastGenerated 
                              ? new Date(template.lastGenerated).toLocaleDateString()
                              : 'Never'
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          {/* Analytics Dashboard */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Report Generation by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm">Academic Reports</span>
                    <span className="font-normal">45%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Financial Reports</span>
                    <span className="font-normal">30%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">HR Reports</span>
                    <span className="font-normal">15%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Administrative</span>
                    <span className="font-normal">10%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Format Preferences</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm">PDF Documents</span>
                    <span className="font-normal">60%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Excel Spreadsheets</span>
                    <span className="font-normal">25%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">CSV Files</span>
                    <span className="font-normal">10%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Word Documents</span>
                    <span className="font-normal">5%</span>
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
