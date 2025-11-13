'use client'

import Link from 'next/link'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { GraduationCap, ArrowLeft, Users, FileText, BarChart3, CreditCard, BookOpen, Award, UserCheck, Database, MessageSquare, Calendar } from 'lucide-react'
import { ModernNavbar } from '../../../components/modern-navbar'

export default function StudentManagementPage() {
  const features = [
    {
      icon: Users,
      title: 'Student Registration',
      description: 'Complete student onboarding with document verification and profile management'
    },
    {
      icon: FileText,
      title: 'Academic Records',
      description: 'Comprehensive academic history, grades, and performance tracking'
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Advanced analytics and reporting for student performance insights'
    },
    {
      icon: CreditCard,
      title: 'Fee Management',
      description: 'Integrated fee collection, payment tracking, and financial reporting'
    },
    {
      icon: BookOpen,
      title: 'Course Enrollment',
      description: 'Streamlined course selection and enrollment management'
    },
    {
      icon: Award,
      title: 'Achievements Tracking',
      description: 'Track student achievements, awards, and extracurricular activities'
    }
  ]

  const benefits = [
    'Centralized student information management',
    'Automated academic progress tracking',
    'Real-time performance analytics and reporting',
    'Integrated communication with parents',
    'Mobile-friendly student portal access',
    'Comprehensive attendance and behavior tracking'
  ]

  const stats = [
    { number: '10K+', label: 'Students Managed', description: 'Active student profiles' },
    { number: '95%', label: 'Data Accuracy', description: 'Verified information' },
    { number: '24/7', label: 'Portal Access', description: 'Always available' },
    { number: '100%', label: 'Digital Records', description: 'Paperless management' }
  ]

  const modules = [
    {
      title: 'Admission Management',
      description: 'Online applications, document verification, merit list generation',
      icon: UserCheck
    },
    {
      title: 'Academic Tracking',
      description: 'Grade management, transcript generation, academic progress monitoring',
      icon: BookOpen
    },
    {
      title: 'Student Portal',
      description: 'Self-service portal for students to access records and services',
      icon: Database
    },
    {
      title: 'Parent Communication',
      description: 'Automated notifications, progress reports, and parent engagement',
      icon: MessageSquare
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <ModernNavbar />
      
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-8">
            <Link href="/" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-6">
              <GraduationCap className="h-10 w-10 text-white" />
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
              Student <span className="text-blue-600">Management</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Comprehensive student information system that manages the complete student lifecycle 
              from admission to graduation with powerful analytics and seamless communication.
            </p>

            <div className="flex justify-center space-x-4">
              <Link href="/login">
                <Button size="lg" className="px-8 bg-blue-600 hover:bg-blue-700">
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
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-medium mb-2">{stat.number}</div>
                <div className="text-xl font-semibold mb-1">{stat.label}</div>
                <div className="text-blue-100 text-sm">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Core Features</h2>
            <p className="text-lg text-gray-600">
              Everything you need for comprehensive student management
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">System Modules</h2>
            <p className="text-lg text-gray-600">
              Integrated modules for complete student lifecycle management
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2">
            {modules.map((module, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      <module.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{module.title}</h3>
                      <p className="text-gray-600 text-sm">{module.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Key Benefits</h2>
            <p className="text-lg text-gray-600">
              Transform your student management with our comprehensive solution
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center">
                <GraduationCap className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Transform Student Management?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of institutions managing student records efficiently with our platform
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/login">
              <Button size="lg" variant="secondary" className="px-8">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/#portals">
              <Button size="lg" variant="outline" className="px-8 text-white border-white hover:bg-white hover:text-blue-600">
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
                <GraduationCap className="h-6 w-6 text-blue-400 mr-2" />
                <span className="text-lg font-medium">Student Management</span>
              </div>
              <p className="text-gray-400 text-sm">
                Complete student information system for educational institutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Student Registration</li>
                <li>Academic Records</li>
                <li>Performance Analytics</li>
                <li>Fee Management</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Other Modules</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/modules/assignments" className="hover:text-white">Assignments</Link></li>
                <li><Link href="/modules/attendance" className="hover:text-white">Attendance</Link></li>
                <li><Link href="/modules/classes" className="hover:text-white">Online Classes</Link></li>
                <li><Link href="/modules/employees" className="hover:text-white">Employee Management</Link></li>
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
