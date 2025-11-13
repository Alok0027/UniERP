'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { BarChart3, ArrowLeft, Calendar, Clock, Users, BookOpen, MessageSquare, Zap, CheckCircle, Settings } from 'lucide-react'
import { ModernNavbar } from '../../../components/modern-navbar'

export default function TimetablePage() {
  const features = [
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'AI-powered automatic timetable generation with conflict resolution'
    },
    {
      icon: Clock,
      title: 'Real-time Updates',
      description: 'Instant schedule changes with automatic notifications to all stakeholders'
    },
    {
      icon: Users,
      title: 'Resource Management',
      description: 'Optimize classroom, faculty, and equipment allocation efficiently'
    },
    {
      icon: BookOpen,
      title: 'Subject Integration',
      description: 'Seamless integration with curriculum and subject management'
    },
    {
      icon: MessageSquare,
      title: 'Instant Notifications',
      description: 'Automated alerts for schedule changes, cancellations, and updates'
    },
    {
      icon: Zap,
      title: 'Quick Adjustments',
      description: 'Easy drag-and-drop interface for quick schedule modifications'
    }
  ]

  const stats = [
    { number: '100%', label: 'Automated', description: 'No manual scheduling' },
    { number: '90%', label: 'Time Saved', description: 'Reduced planning time' },
    { number: '24/7', label: 'Access', description: 'Always available' },
    { number: '0', label: 'Conflicts', description: 'Smart conflict resolution' }
  ]

  return (
    <div className="min-h-screen bg-white">
      <ModernNavbar />
      
      <section className="py-16 lg:py-24 bg-gradient-to-br from-pink-50 via-white to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-8">
            <Link href="/" className="flex items-center text-gray-600 hover:text-pink-600 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center mx-auto mb-6">
              <BarChart3 className="h-10 w-10 text-white" />
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
              Timetable <span className="text-pink-600">Management</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Intelligent timetable management system with AI-powered scheduling, real-time updates, 
              and seamless resource optimization for efficient academic planning.
            </p>

            <div className="flex justify-center space-x-4">
              <Link href="/login">
                <Button size="lg" className="px-8 bg-pink-600 hover:bg-pink-700">
                  Try Demo Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-medium mb-2">{stat.number}</div>
                <div className="text-xl font-semibold mb-1">{stat.label}</div>
                <div className="text-pink-100 text-sm">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Smart Features</h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-pink-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-pink-600 to-rose-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Optimize Your Academic Schedule</h2>
          <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
            Experience intelligent scheduling with our advanced timetable management system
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
