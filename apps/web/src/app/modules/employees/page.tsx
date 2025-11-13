'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { Users, ArrowLeft, UserCheck, Calendar, DollarSign, BarChart3, FileText, Award, Clock, Shield } from 'lucide-react'
import { ModernNavbar } from '../../../components/modern-navbar'

export default function EmployeeManagementPage() {
  const features = [
    {
      icon: UserCheck,
      title: 'Staff Onboarding',
      description: 'Streamlined employee registration with document verification and profile setup'
    },
    {
      icon: Calendar,
      title: 'Leave Management',
      description: 'Automated leave tracking, approval workflows, and balance management'
    },
    {
      icon: DollarSign,
      title: 'Payroll Processing',
      description: 'Comprehensive payroll management with tax calculations and compliance'
    },
    {
      icon: BarChart3,
      title: 'Performance Tracking',
      description: 'Employee performance evaluation and appraisal management system'
    },
    {
      icon: FileText,
      title: 'Document Management',
      description: 'Secure storage and management of employee documents and records'
    },
    {
      icon: Award,
      title: 'Recognition System',
      description: 'Employee recognition, awards, and achievement tracking platform'
    }
  ]

  const stats = [
    { number: '1000+', label: 'Employees Managed', description: 'Active staff profiles' },
    { number: '95%', label: 'Automation', description: 'Reduced manual work' },
    { number: '24/7', label: 'Self-Service', description: 'Employee portal access' },
    { number: '100%', label: 'Compliance', description: 'Regulatory adherence' }
  ]

  return (
    <div className="min-h-screen bg-white">
      <ModernNavbar />
      
      <section className="py-16 lg:py-24 bg-gradient-to-br from-violet-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-8">
            <Link href="/" className="flex items-center text-gray-600 hover:text-violet-600 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Users className="h-10 w-10 text-white" />
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
              Employee <span className="text-violet-600">Management</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Comprehensive HR management system for staff and faculty with automated payroll, 
              performance tracking, and self-service portal for efficient workforce management.
            </p>

            <div className="flex justify-center space-x-4">
              <Link href="/login">
                <Button size="lg" className="px-8 bg-violet-600 hover:bg-violet-700">
                  Try Demo Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-violet-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-medium mb-2">{stat.number}</div>
                <div className="text-xl font-semibold mb-1">{stat.label}</div>
                <div className="text-violet-100 text-sm">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">HR Features</h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-violet-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-violet-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Streamline Your HR Operations</h2>
          <p className="text-xl text-violet-100 mb-8 max-w-2xl mx-auto">
            Transform your human resource management with our comprehensive solution
          </p>
          <Link href="/login">
            <Button size="lg" variant="secondary" className="px-8">
              Start Free Trial
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
