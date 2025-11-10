'use client'

import { useState } from 'react'
import { 
  Mail, 
  MessageSquare, 
  Send, 
  Users, 
  Clock, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  Settings,
  Download,
  Upload,
  FileText,
  Eye,
  Edit,
  Copy,
  Trash2,
  Filter,
  Search,
  Calendar,
  BarChart3,
  Smartphone,
  Globe,
  Zap
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import { Textarea } from '../../ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Badge } from '../../ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/table'
import { Switch } from '../../ui/switch'
import { Progress } from '../../ui/progress'
import { Checkbox } from '../../ui/checkbox'

interface ServiceProvider {
  id: string
  name: string
  type: 'sms' | 'email'
  status: 'active' | 'inactive'
  dailyLimit: number
  used: number
  costPerUnit: number
  deliveryRate: number
  apiKey?: string
}

interface MessageTemplate {
  id: string
  name: string
  type: 'sms' | 'email'
  category: string
  subject?: string
  content: string
  variables: string[]
  isActive: boolean
  lastUsed: string
  usageCount: number
}

interface Campaign {
  id: string
  name: string
  type: 'sms' | 'email'
  status: 'draft' | 'scheduled' | 'sending' | 'completed' | 'failed'
  templateId: string
  recipients: number
  sent: number
  delivered: number
  failed: number
  scheduledAt?: string
  createdAt: string
  createdBy: string
}

interface MessageLog {
  id: string
  campaignId?: string
  type: 'sms' | 'email'
  recipient: string
  subject?: string
  content: string
  status: 'sent' | 'delivered' | 'failed' | 'bounced'
  timestamp: string
  provider: string
  cost: number
}

export function SMSEmailService() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [selectedProvider, setSelectedProvider] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const serviceProviders: ServiceProvider[] = [
    {
      id: '1',
      name: 'Twilio SMS',
      type: 'sms',
      status: 'active',
      dailyLimit: 10000,
      used: 2450,
      costPerUnit: 0.05,
      deliveryRate: 98.5,
      apiKey: 'AC***************'
    },
    {
      id: '2',
      name: 'AWS SES',
      type: 'email',
      status: 'active',
      dailyLimit: 50000,
      used: 12500,
      costPerUnit: 0.001,
      deliveryRate: 99.2,
      apiKey: 'AKIA***************'
    },
    {
      id: '3',
      name: 'MSG91',
      type: 'sms',
      status: 'inactive',
      dailyLimit: 5000,
      used: 0,
      costPerUnit: 0.04,
      deliveryRate: 0
    },
    {
      id: '4',
      name: 'SendGrid',
      type: 'email',
      status: 'active',
      dailyLimit: 25000,
      used: 8750,
      costPerUnit: 0.002,
      deliveryRate: 97.8,
      apiKey: 'SG***************'
    }
  ]

  const messageTemplates: MessageTemplate[] = [
    {
      id: '1',
      name: 'Fee Reminder',
      type: 'sms',
      category: 'Finance',
      content: 'Dear {student_name}, your fee payment of ₹{amount} is due on {due_date}. Please pay at the earliest. - {college_name}',
      variables: ['student_name', 'amount', 'due_date', 'college_name'],
      isActive: true,
      lastUsed: '2024-01-20',
      usageCount: 245
    },
    {
      id: '2',
      name: 'Admission Confirmation',
      type: 'email',
      category: 'Admission',
      subject: 'Admission Confirmed - Welcome to {college_name}',
      content: 'Dear {student_name},\n\nCongratulations! Your admission to {course_name} has been confirmed.\n\nStudent ID: {student_id}\nStart Date: {start_date}\n\nWelcome to {college_name}!',
      variables: ['student_name', 'college_name', 'course_name', 'student_id', 'start_date'],
      isActive: true,
      lastUsed: '2024-01-19',
      usageCount: 89
    },
    {
      id: '3',
      name: 'Exam Schedule',
      type: 'email',
      category: 'Academic',
      subject: 'Exam Schedule - {exam_name}',
      content: 'Dear {student_name},\n\nYour exam schedule for {exam_name} is as follows:\n\nDate: {exam_date}\nTime: {exam_time}\nVenue: {exam_venue}\n\nBest of luck!',
      variables: ['student_name', 'exam_name', 'exam_date', 'exam_time', 'exam_venue'],
      isActive: true,
      lastUsed: '2024-01-18',
      usageCount: 156
    }
  ]

  const campaigns: Campaign[] = [
    {
      id: '1',
      name: 'Semester Fee Reminder - Spring 2024',
      type: 'sms',
      status: 'completed',
      templateId: '1',
      recipients: 1250,
      sent: 1250,
      delivered: 1232,
      failed: 18,
      createdAt: '2024-01-20T09:00:00Z',
      createdBy: 'Admin'
    },
    {
      id: '2',
      name: 'New Admission Welcome',
      type: 'email',
      status: 'sending',
      templateId: '2',
      recipients: 150,
      sent: 89,
      delivered: 85,
      failed: 4,
      createdAt: '2024-01-20T10:30:00Z',
      createdBy: 'Admission Officer'
    },
    {
      id: '3',
      name: 'Final Exam Schedule',
      type: 'email',
      status: 'scheduled',
      templateId: '3',
      recipients: 2500,
      sent: 0,
      delivered: 0,
      failed: 0,
      scheduledAt: '2024-01-25T08:00:00Z',
      createdAt: '2024-01-20T14:15:00Z',
      createdBy: 'Academic Officer'
    }
  ]

  const messageLogs: MessageLog[] = [
    {
      id: '1',
      campaignId: '1',
      type: 'sms',
      recipient: '+91-9876543210',
      content: 'Dear Rahul, your fee payment of ₹50000 is due on 25-Jan-2024...',
      status: 'delivered',
      timestamp: '2024-01-20T09:15:00Z',
      provider: 'Twilio SMS',
      cost: 0.05
    },
    {
      id: '2',
      campaignId: '2',
      type: 'email',
      recipient: 'priya.patel@email.com',
      subject: 'Admission Confirmed - Welcome to ABC College',
      content: 'Dear Priya, Congratulations! Your admission to B.Tech CSE has been confirmed...',
      status: 'delivered',
      timestamp: '2024-01-20T10:45:00Z',
      provider: 'AWS SES',
      cost: 0.001
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': case 'completed': case 'active': return 'bg-green-100 text-green-800'
      case 'failed': case 'bounced': return 'bg-red-100 text-red-800'
      case 'sending': case 'scheduled': return 'bg-blue-100 text-blue-800'
      case 'sent': return 'bg-yellow-100 text-yellow-800'
      case 'draft': case 'inactive': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getProviderIcon = (type: string) => {
    return type === 'sms' ? MessageSquare : Mail
  }

  const totalSent = campaigns.reduce((sum, campaign) => sum + campaign.sent, 0)
  const totalDelivered = campaigns.reduce((sum, campaign) => sum + campaign.delivered, 0)
  const deliveryRate = totalSent > 0 ? (totalDelivered / totalSent) * 100 : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-medium tracking-tight">SMS & Email Service</h2>
          <p className="text-muted-foreground">
            Bulk messaging system with templates and campaign management
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Service Settings
          </Button>
          <Button>
            <Send className="mr-2 h-4 w-4" />
            New Campaign
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Messages Sent</CardTitle>
            <Send className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{totalSent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Delivery Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{deliveryRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              +1.2% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Active Templates</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">
              {messageTemplates.filter(t => t.isActive).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Out of {messageTemplates.length} total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Active Campaigns</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">
              {campaigns.filter(c => c.status === 'sending' || c.status === 'scheduled').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently running
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="providers">Providers</TabsTrigger>
          <TabsTrigger value="logs">Message Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          {/* Service Providers Overview */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>SMS Providers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {serviceProviders.filter(p => p.type === 'sms').map((provider) => (
                    <div key={provider.id} className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center space-x-3">
                        <MessageSquare className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-normal">{provider.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {provider.used}/{provider.dailyLimit} used
                          </p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(provider.status)}>
                        {provider.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Email Providers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {serviceProviders.filter(p => p.type === 'email').map((provider) => (
                    <div key={provider.id} className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center space-x-3">
                        <Mail className="h-5 w-5 text-green-600" />
                        <div>
                          <p className="font-normal">{provider.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {provider.used}/{provider.dailyLimit} used
                          </p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(provider.status)}>
                        {provider.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Campaigns */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Campaigns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaigns.slice(0, 3).map((campaign) => {
                  const IconComponent = getProviderIcon(campaign.type)
                  return (
                    <div key={campaign.id} className="flex items-center justify-between p-4 border rounded">
                      <div className="flex items-center space-x-4">
                        <IconComponent className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-normal">{campaign.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {campaign.sent}/{campaign.recipients} sent • {campaign.delivered} delivered
                          </p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(campaign.status)}>
                        {campaign.status}
                      </Badge>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="campaigns" className="space-y-4">
          {/* Campaign Management */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Message Campaigns</CardTitle>
                <Button>
                  <Send className="mr-2 h-4 w-4" />
                  Create Campaign
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Campaign</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Recipients</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {campaigns.map((campaign) => {
                      const IconComponent = getProviderIcon(campaign.type)
                      const progress = campaign.recipients > 0 ? (campaign.sent / campaign.recipients) * 100 : 0
                      return (
                        <TableRow key={campaign.id}>
                          <TableCell>
                            <div>
                              <div className="font-normal">{campaign.name}</div>
                              <div className="text-sm text-muted-foreground">by {campaign.createdBy}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <IconComponent className="mr-2 h-4 w-4" />
                              {campaign.type.toUpperCase()}
                            </div>
                          </TableCell>
                          <TableCell>{campaign.recipients.toLocaleString()}</TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span>Sent: {campaign.sent}</span>
                                <span>{progress.toFixed(0)}%</span>
                              </div>
                              <Progress value={progress} className="h-2" />
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(campaign.status)}>
                              {campaign.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm">
                            {new Date(campaign.createdAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button size="sm" variant="ghost">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Copy className="h-4 w-4" />
                              </Button>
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

        <TabsContent value="templates" className="space-y-4">
          {/* Message Templates */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Message Templates</CardTitle>
                <Button>
                  <FileText className="mr-2 h-4 w-4" />
                  Create Template
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {messageTemplates.map((template) => {
                  const IconComponent = getProviderIcon(template.type)
                  return (
                    <Card key={template.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <IconComponent className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <CardTitle className="text-lg">{template.name}</CardTitle>
                              <CardDescription>
                                {template.category} • Used {template.usageCount} times
                              </CardDescription>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{template.type.toUpperCase()}</Badge>
                            <Switch checked={template.isActive} />
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {template.subject && (
                          <div className="mb-3">
                            <span className="text-sm font-normal">Subject:</span>
                            <p className="text-sm text-muted-foreground">{template.subject}</p>
                          </div>
                        )}
                        <div className="mb-3">
                          <span className="text-sm font-normal">Content:</span>
                          <p className="text-sm text-muted-foreground line-clamp-2">{template.content}</p>
                        </div>
                        <div className="mb-4">
                          <span className="text-sm font-normal">Variables:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {template.variables.map((variable) => (
                              <Badge key={variable} variant="outline" className="text-xs">
                                {`{${variable}}`}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit className="mr-1 h-4 w-4" />
                            Edit
                          </Button>
                          <Button size="sm" variant="outline">
                            <Copy className="mr-1 h-4 w-4" />
                            Duplicate
                          </Button>
                          <Button size="sm" variant="outline">
                            <Send className="mr-1 h-4 w-4" />
                            Use Template
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="providers" className="space-y-4">
          {/* Service Providers */}
          <div className="grid gap-4">
            {serviceProviders.map((provider) => {
              const IconComponent = getProviderIcon(provider.type)
              const usagePercentage = (provider.used / provider.dailyLimit) * 100
              return (
                <Card key={provider.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <IconComponent className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle>{provider.name}</CardTitle>
                          <CardDescription>
                            {provider.type.toUpperCase()} Provider • ₹{provider.costPerUnit} per message
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(provider.status)}>
                          {provider.status}
                        </Badge>
                        <Switch checked={provider.status === 'active'} />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <span className="text-sm font-normal">Daily Limit:</span>
                        <p className="text-lg font-medium">{provider.dailyLimit.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-sm font-normal">Used Today:</span>
                        <p className="text-lg font-medium">{provider.used.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-sm font-normal">Delivery Rate:</span>
                        <p className="text-lg font-medium">{provider.deliveryRate}%</p>
                      </div>
                      <div>
                        <span className="text-sm font-normal">API Key:</span>
                        <p className="text-sm font-mono">{provider.apiKey || 'Not configured'}</p>
                      </div>
                    </div>
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Usage</span>
                        <span>{usagePercentage.toFixed(1)}%</span>
                      </div>
                      <Progress value={usagePercentage} className="h-2" />
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Settings className="mr-1 h-4 w-4" />
                        Configure
                      </Button>
                      <Button size="sm" variant="outline">
                        <BarChart3 className="mr-1 h-4 w-4" />
                        Analytics
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="mr-1 h-4 w-4" />
                        Test Connection
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          {/* Message Logs */}
          <Card>
            <CardHeader>
              <CardTitle>Message Delivery Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Recipient</TableHead>
                      <TableHead>Content</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Provider</TableHead>
                      <TableHead>Cost</TableHead>
                      <TableHead>Timestamp</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {messageLogs.map((log) => {
                      const IconComponent = getProviderIcon(log.type)
                      return (
                        <TableRow key={log.id}>
                          <TableCell>
                            <div className="flex items-center">
                              <IconComponent className="mr-2 h-4 w-4" />
                              {log.type.toUpperCase()}
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-sm">{log.recipient}</TableCell>
                          <TableCell>
                            <div className="max-w-xs">
                              {log.subject && (
                                <div className="font-normal text-sm">{log.subject}</div>
                              )}
                              <div className="text-sm text-muted-foreground truncate">
                                {log.content}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(log.status)}>
                              {log.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm">{log.provider}</TableCell>
                          <TableCell className="text-sm">₹{log.cost.toFixed(3)}</TableCell>
                          <TableCell className="text-sm">
                            {new Date(log.timestamp).toLocaleString()}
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
      </Tabs>
    </div>
  )
}
