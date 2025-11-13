'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { BookOpen, ArrowLeft, Video, Users, Calendar, FileText, MessageSquare, BarChart3, Clock, Shield } from 'lucide-react'
import { ModernNavbar } from '../../../components/modern-navbar'

export default function OnlineClassesPage() {
  const features = [
    {
      icon: Video,
      title: 'HD Video Conferencing',
      description: 'High-quality video classes with screen sharing and recording capabilities'
    },
    {
      icon: Users,
      title: 'Interactive Whiteboard',
      description: 'Collaborative whiteboard for real-time teaching and student participation'
    },
    {
      icon: FileText,
      title: 'Content Sharing',
      description: 'Share presentations, documents, and multimedia content seamlessly'
    },
    {
      icon: MessageSquare,
      title: 'Live Chat & Q&A',
      description: 'Real-time messaging and question-answer sessions during classes'
    },
    {
      icon: Calendar,
      title: 'Class Scheduling',
      description: 'Automated scheduling with calendar integration and reminders'
    },
    {
      icon: BarChart3,
      title: 'Attendance Tracking',
      description: 'Automatic attendance marking with engagement analytics'
    }
  ]

  const stats = [
    { number: '500+', label: 'Concurrent Users', description: 'Simultaneous participants' },
    { number: '99.9%', label: 'Uptime', description: 'Reliable service' },
    { number: '24/7', label: 'Available', description: 'Round-the-clock access' },
    { number: '100%', label: 'Secure', description: 'End-to-end encryption' }
  ]

  return (
    <div className="min-h-screen bg-white">
      <ModernNavbar />
      
      <section className="py-16 lg:py-24 bg-gradient-to-br from-orange-50 via-white to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-8">
            <Link href="/" className="flex items-center text-gray-600 hover:text-orange-600 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-6">
              <BookOpen className="h-10 w-10 text-white" />
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
              Online <span className="text-orange-600">Classes</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Comprehensive online learning platform with HD video conferencing, interactive tools, 
              and seamless content sharing for engaging virtual classroom experiences.
            </p>

            <div className="flex justify-center space-x-4">
              <Link href="/login">
                <Button size="lg" className="px-8 bg-orange-600 hover:bg-orange-700">
                  Try Demo Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-medium mb-2">{stat.number}</div>
                <div className="text-xl font-semibold mb-1">{stat.label}</div>
                <div className="text-orange-100 text-sm">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Platform Features</h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready for Virtual Learning?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Transform your teaching with our comprehensive online classroom platform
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
