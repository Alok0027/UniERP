'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { CheckCircle, ArrowLeft, Fingerprint, Smartphone, BarChart3, Clock, Users, Calendar, MessageSquare, Shield } from 'lucide-react'
import { ModernNavbar } from '../../../components/modern-navbar'

export default function AttendancePage() {
  const features = [
    {
      icon: Fingerprint,
      title: 'Biometric Integration',
      description: 'Secure fingerprint and facial recognition for accurate attendance tracking'
    },
    {
      icon: Smartphone,
      title: 'Mobile App Marking',
      description: 'Quick attendance marking through mobile app with GPS verification'
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Instant attendance reports and analytics with trend analysis'
    },
    {
      icon: MessageSquare,
      title: 'Parent Notifications',
      description: 'Automated SMS/email alerts to parents for attendance updates'
    },
    {
      icon: Calendar,
      title: 'Schedule Management',
      description: 'Flexible scheduling with holiday management and leave tracking'
    },
    {
      icon: Shield,
      title: 'Data Security',
      description: 'Secure data storage with role-based access and audit trails'
    }
  ]

  const stats = [
    { number: '99.9%', label: 'Accuracy Rate', description: 'Precise attendance tracking' },
    { number: '50%', label: 'Time Saved', description: 'Reduced manual effort' },
    { number: '24/7', label: 'Real-time Access', description: 'Always available data' },
    { number: '100%', label: 'Automated', description: 'No manual intervention' }
  ]

  return (
    <div className="min-h-screen bg-white">
      <ModernNavbar />
      
      <section className="py-16 lg:py-24 bg-gradient-to-br from-green-50 via-white to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-8">
            <Link href="/" className="flex items-center text-gray-600 hover:text-green-600 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-white" />
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
              Attendance <span className="text-green-600">Management</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Advanced attendance tracking system with biometric integration, real-time analytics, 
              and automated parent notifications for complete attendance management.
            </p>

            <div className="flex justify-center space-x-4">
              <Link href="/login">
                <Button size="lg" className="px-8 bg-green-600 hover:bg-green-700">
                  Try Demo Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-medium mb-2">{stat.number}</div>
                <div className="text-xl font-semibold mb-1">{stat.label}</div>
                <div className="text-green-100 text-sm">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Advanced Features</h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Transform Your Attendance System</h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Experience the future of attendance management with our comprehensive solution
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
