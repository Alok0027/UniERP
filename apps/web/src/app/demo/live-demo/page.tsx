'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { 
  Play, 
  Users, 
  GraduationCap, 
  UserCheck, 
  Heart, 
  BookOpen, 
  Shield, 
  BarChart3, 
  FileText, 
  CreditCard, 
  MessageSquare, 
  Calendar,
  ArrowRight,
  CheckCircle,
  Star,
  Phone,
  Mail,
  Clock,
  Globe
} from 'lucide-react'

export default function LiveDemoPage() {
  const [selectedDemo, setSelectedDemo] = useState('admin')

  const demoOptions = [
    {
      id: 'admin',
      title: 'Admin Portal Demo',
      description: 'Complete administrative control with dashboard, analytics, and management tools',
      icon: Shield,
      color: 'bg-blue-600',
      features: ['Student Management', 'Faculty Management', 'Financial Reports', 'System Analytics']
    },
    {
      id: 'student',
      title: 'Student Portal Demo',
      description: 'Student dashboard with assignments, grades, attendance, and communication',
      icon: GraduationCap,
      color: 'bg-green-600',
      features: ['Assignment Tracking', 'Grade Reports', 'Attendance View', 'Parent Communication']
    },
    {
      id: 'faculty',
      title: 'Faculty Portal Demo',
      description: 'Teacher dashboard for class management, grading, and student interaction',
      icon: UserCheck,
      color: 'bg-purple-600',
      features: ['Class Management', 'Grade Entry', 'Attendance Marking', 'Student Reports']
    },
    {
      id: 'parent',
      title: 'Parent Portal Demo',
      description: 'Parent dashboard to track child progress, fees, and school communication',
      icon: Heart,
      color: 'bg-pink-600',
      features: ['Child Progress', 'Fee Tracking', 'School Updates', 'Teacher Communication']
    }
  ]

  const videoTutorials = [
    {
      title: 'Getting Started with UniERP',
      duration: '5:30',
      thumbnail: '/api/placeholder/300/200',
      description: 'Complete walkthrough of the ERP system setup and basic navigation'
    },
    {
      title: 'Student Management Features',
      duration: '8:45',
      thumbnail: '/api/placeholder/300/200',
      description: 'Learn how to manage student records, admissions, and academic tracking'
    },
    {
      title: 'Fee Management & Payments',
      duration: '6:20',
      thumbnail: '/api/placeholder/300/200',
      description: 'Setup fee structures, process payments, and generate financial reports'
    },
    {
      title: 'Parent-Teacher Communication',
      duration: '4:15',
      thumbnail: '/api/placeholder/300/200',
      description: 'Enable seamless communication between parents and teachers'
    }
  ]

  const benefits = [
    'Live interactive demo environment',
    'Real-time data and functionality',
    'All features fully accessible',
    'No registration required',
    'Expert guidance available',
    'Customizable for your needs'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <Play className="h-8 w-8 text-blue-600" />
          </div>
          <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
            Live Interactive
            <span className="block text-blue-600">Demo Experience</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore UniERP's complete functionality with our interactive demo. Test all features, 
            see real data, and experience how it transforms educational management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
              <Link href="#interactive-demo" className="flex items-center">
                Start Interactive Demo <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3">
              <Link href="#video-tutorials" className="flex items-center">
                <Play className="mr-2 h-5 w-5" />
                Watch Video Tutorials
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="interactive-demo" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Choose Your Demo Experience
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Select the portal you'd like to explore. Each demo includes real functionality and sample data.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {demoOptions.map((demo) => (
              <Card 
                key={demo.id} 
                className={`cursor-pointer transition-all hover:shadow-lg border-2 ${
                  selectedDemo === demo.id ? 'border-blue-500 shadow-lg' : 'border-gray-200'
                }`}
                onClick={() => setSelectedDemo(demo.id)}
              >
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 ${demo.color} rounded-full mb-4`}>
                    <demo.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{demo.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{demo.description}</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    {demo.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center justify-center">
                        <CheckCircle className="h-3 w-3 text-green-500 mr-1" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Demo Launch Area */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-white text-center">
            <h3 className="text-2xl font-medium mb-4">
              Ready to explore {demoOptions.find(d => d.id === selectedDemo)?.title}?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Launch the interactive demo with full functionality, sample data, and all features available for testing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={`/${selectedDemo}-portal`}>
                <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
                  Launch {demoOptions.find(d => d.id === selectedDemo)?.title}
                </Button>
              </Link>
              <Button variant="outline" className="border-white text-white hover:bg-blue-700 px-8 py-3">
                <Link href="/contact" className="flex items-center">
                  <Phone className="mr-2 h-5 w-5" />
                  Get Personal Demo
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Video Tutorials Section */}
      <section id="video-tutorials" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Video Tutorials
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Watch step-by-step tutorials to understand how UniERP can transform your institution
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {videoTutorials.map((video, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                    <Play className="h-12 w-12 text-gray-400" />
                  </div>
                  <div className="absolute top-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                    <Clock className="h-3 w-3 inline mr-1" />
                    {video.duration}
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{video.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{video.description}</p>
                  <Button variant="outline" size="sm" className="w-full">
                    <Play className="mr-2 h-4 w-4" />
                    Watch Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Why Try Our Demo?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the full power of UniERP with our comprehensive demo environment
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start p-4">
                <CheckCircle className="h-6 w-6 text-green-500 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Ready to Transform Your Institution?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            After exploring our demo, take the next step towards digital transformation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/contact">Request Custom Demo</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-blue-700 px-8 py-3">
              <Link href="/pricing" className="flex items-center">
                View Pricing Plans
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
