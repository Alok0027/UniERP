'use client'

import { useState } from 'react'
import { 
  Shield, 
  FileText, 
  Award, 
  Database,
  Eye,
  Settings,
  Download
} from 'lucide-react'
import { 
  NAACUGCReports,
  AuditTrailSystem,
  DataPrivacyControls,
  AccreditationTracking
} from '@college-erp/ui'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { Button } from '@college-erp/ui'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@college-erp/ui'
import { Badge } from '@college-erp/ui'

export default function CompliancePage() {
  const [activeModule, setActiveModule] = useState('overview')

  const complianceModules = [
    {
      id: 'naac-ugc',
      name: 'NAAC/UGC Reports',
      description: 'Automated compliance reporting and regulatory submissions',
      icon: FileText,
      status: 'active',
      lastUpdated: '2024-01-20',
      component: NAACUGCReports
    },
    {
      id: 'audit-trail',
      name: 'Audit Trail System',
      description: 'Comprehensive logging and security monitoring',
      icon: Eye,
      status: 'active',
      lastUpdated: '2024-01-20',
      component: AuditTrailSystem
    },
    {
      id: 'data-privacy',
      name: 'Data Privacy Controls',
      description: 'GDPR-compliant data protection and privacy management',
      icon: Shield,
      status: 'active',
      lastUpdated: '2024-01-20',
      component: DataPrivacyControls
    },
    {
      id: 'accreditation',
      name: 'Accreditation Tracking',
      description: 'Monitor accreditation status, metrics, and benchmarking',
      icon: Award,
      status: 'active',
      lastUpdated: '2024-01-20',
      component: AccreditationTracking
    }
  ]

  const renderActiveModule = () => {
    if (activeModule === 'overview') {
      return (
        <div className="space-y-6">
          {/* Overview Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tight">Compliance & Reporting</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive regulatory compliance management with automated reporting, 
              audit trails, data privacy controls, and accreditation tracking.
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Reports</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">
                  3 pending submission
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Audit Logs</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground">
                  Today's activities
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Data Subjects</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">5,678</div>
                <p className="text-xs text-muted-foreground">
                  GDPR compliant records
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Accreditations</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4</div>
                <p className="text-xs text-muted-foreground">
                  Active certifications
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Module Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {complianceModules.map((module) => {
              const IconComponent = module.icon
              return (
                <Card key={module.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="flex items-center">
                          <IconComponent className="mr-2 h-5 w-5" />
                          {module.name}
                        </CardTitle>
                        <CardDescription>{module.description}</CardDescription>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        {module.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Last updated: {new Date(module.lastUpdated).toLocaleDateString()}
                      </span>
                      <Button 
                        size="sm" 
                        onClick={() => setActiveModule(module.id)}
                      >
                        Open Module
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>
                Common compliance and reporting tasks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <Button variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Generate NAAC Report
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Audit Logs
                </Button>
                <Button variant="outline">
                  <Shield className="mr-2 h-4 w-4" />
                  Privacy Impact Assessment
                </Button>
                <Button variant="outline">
                  <Award className="mr-2 h-4 w-4" />
                  Accreditation Status
                </Button>
                <Button variant="outline">
                  <Database className="mr-2 h-4 w-4" />
                  Data Subject Requests
                </Button>
                <Button variant="outline">
                  <Settings className="mr-2 h-4 w-4" />
                  Compliance Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    }

    const selectedModule = complianceModules.find(m => m.id === activeModule)
    if (selectedModule) {
      const ModuleComponent = selectedModule.component
      return (
        <div className="space-y-4">
          {/* Module Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                onClick={() => setActiveModule('overview')}
              >
                ← Back to Overview
              </Button>
              <div>
                <h2 className="text-2xl font-bold">{selectedModule.name}</h2>
                <p className="text-muted-foreground">{selectedModule.description}</p>
              </div>
            </div>
          </div>
          
          {/* Module Component */}
          <ModuleComponent />
        </div>
      )
    }

    return null
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {renderActiveModule()}
    </div>
  )
}
