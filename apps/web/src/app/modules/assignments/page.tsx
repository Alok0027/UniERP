'use client'

import Link from 'next/link'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { FileText, ArrowLeft, Calendar, Users, CheckCircle, Clock, BookOpen, Download, Upload, MessageSquare } from 'lucide-react'
import { ModernNavbar } from '../../../components/modern-navbar'

export default function AssignmentsPage() {
  const features = [
    {
      icon: Upload,
      title: 'Assignment Creation',
      description: 'Create and distribute assignments with rich text, file attachments, and due dates'
    },
    {
      icon: Calendar,
      title: 'Deadline Management',
      description: 'Set submission deadlines with automatic reminders and late submission tracking'
    },
    {
      icon: CheckCircle,
      title: 'Auto Grading',
      description: 'Automated grading for objective questions with instant feedback'
    },
    {
      icon: MessageSquare,
      title: 'Communication Hub',
      description: 'Built-in messaging for assignment clarifications and announcements'
    },
    {
      icon: Download,
      title: 'Bulk Operations',
      description: 'Download all submissions, grade multiple assignments simultaneously'
    },
    {
      icon: BookOpen,
      title: 'Digital Notice Board',
      description: 'Centralized notice distribution with read receipts and acknowledgments'
    }
  ]

  const benefits = [
    'Streamlined assignment distribution and collection',
    'Automated grading and feedback system',
    'Real-time submission tracking and analytics',
    'Integrated communication platform',
    'Mobile-friendly interface for students',
    'Comprehensive reporting and analytics'
  ]

  const stats = [
    { number: '100%', label: 'Digital Workflow', description: 'Paperless assignment management' },
    { number: '75%', label: 'Time Saved', description: 'Reduced grading time' },
    { number: '24/7', label: 'Accessibility', description: 'Always available platform' },
    { number: '99%', label: 'Delivery Rate', description: 'Successful notifications' }
  ]

  return (
    <div className="min-h-screen bg-white">
      <ModernNavbar />
      
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-purple-50 via-white to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-8">
            <Link href="/" className="flex items-center text-gray-600 hover:text-purple-600 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-6">
              <FileText className="h-10 w-10 text-white" />
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
              Assignment & <span className="text-purple-600">Notices</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Comprehensive digital platform for assignment management and notice distribution. 
              Streamline academic workflows with automated grading, real-time tracking, and seamless communication.
            </p>

            <div className="flex justify-center space-x-4">
              <Link href="/login">
                <Button size="lg" className="px-8 bg-purple-600 hover:bg-purple-700">
                  Try Demo Now
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="px-8">
                  Explore Features
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-medium mb-2">{stat.number}</div>
                <div className="text-xl font-semibold mb-1">{stat.label}</div>
                <div className="text-purple-100 text-sm">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-lg text-gray-600">
              Everything you need for efficient assignment and notice management
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Key Benefits</h2>
            <p className="text-lg text-gray-600">
              Transform your academic workflow with our comprehensive solution
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Streamline Your Assignments?</h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join thousands of educators who have transformed their assignment management workflow
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/login">
              <Button size="lg" variant="secondary" className="px-8">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/#portals">
              <Button size="lg" variant="outline" className="px-8 text-white border-white hover:bg-white hover:text-purple-600">
                View All Modules
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center mb-4">
                <FileText className="h-6 w-6 text-purple-400 mr-2" />
                <span className="text-lg font-medium">Assignment & Notices</span>
              </div>
              <p className="text-gray-400 text-sm">
                Complete assignment management solution for educational institutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Assignment Creation</li>
                <li>Auto Grading</li>
                <li>Notice Distribution</li>
                <li>Communication Hub</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Other Modules</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/modules/students" className="hover:text-white">Student Management</Link></li>
                <li><Link href="/modules/attendance" className="hover:text-white">Attendance</Link></li>
                <li><Link href="/modules/classes" className="hover:text-white">Online Classes</Link></li>
                <li><Link href="/modules/timetable" className="hover:text-white">Timetable</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Documentation</li>
                <li>Help Center</li>
                <li>Contact Support</li>
                <li>Training</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 College ERP System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
