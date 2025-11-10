'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  UserCheck, Fingerprint, Camera, Clock, Bell, Shield, 
  CheckCircle, Star, Users, Building, ArrowRight, GraduationCap,
  Zap, Cloud, Monitor, BarChart3, Smartphone, FileText
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'
import { FAQAccordion } from '../../components/faq-accordion'

export default function AttendancePage() {
  const whyChooseStats = [
    { icon: Star, number: '99.9%', label: 'Accuracy Rate' },
    { icon: Building, number: '200+', label: 'Schools Using' },
    { icon: Users, number: '1M+', label: 'Daily Attendance Records' }
  ]

  const featuresList = [
    {
      icon: Fingerprint,
      title: 'Biometric Authentication',
      description: 'Advanced fingerprint and face recognition technology for accurate student and staff attendance tracking.'
    },
    {
      icon: Camera,
      title: 'Face Detection Technology',
      description: 'AI-powered face detection ensures contactless attendance marking with high accuracy and speed.'
    },
    {
      icon: Bell,
      title: 'Real-Time Parent Notifications',
      description: 'Instant SMS and WhatsApp notifications to parents when their child enters or leaves the school premises.'
    },
    {
      icon: BarChart3,
      title: 'Comprehensive Analytics',
      description: 'Detailed attendance reports, patterns analysis, and insights for better decision making.'
    },
    {
      icon: Shield,
      title: 'Secure Data Management',
      description: 'All biometric data is encrypted and stored securely with compliance to data protection regulations.'
    }
  ]

  const benefitsForAll = [
    {
      title: 'Smart Attendance Tracking',
      features: [
        {
          icon: Clock,
          title: 'Real-Time Tracking',
          description: 'Monitor student and staff attendance in real-time with instant updates to the dashboard.'
        },
        {
          icon: FileText,
          title: 'Automated Reports',
          description: 'Generate detailed attendance reports automatically for classes, individuals, or custom date ranges.'
        }
      ]
    }
  ]

  const howItWorks = [
    {
      icon: Zap,
      title: 'Quick Setup',
      description: 'Easy installation of biometric devices with seamless integration to your existing school system.'
    },
    {
      icon: Cloud,
      title: 'Cloud Sync',
      description: 'All attendance data is automatically synced to the cloud for real-time access and backup.'
    },
    {
      icon: Monitor,
      title: 'Live Dashboard',
      description: 'Monitor attendance patterns, late arrivals, and absentees through an intuitive dashboard.'
    }
  ]

  const faqData = [
    {
      question: "How accurate is biometric attendance?",
      answer: "Our biometric attendance system has 99.9% accuracy rate with advanced fingerprint and face recognition technology that eliminates proxy attendance and human errors."
    },
    {
      question: "Is biometric data safe and secure?",
      answer: "Yes, all biometric data is encrypted using bank-grade security and stored locally on devices. We comply with data protection regulations and never share biometric information."
    },
    {
      question: "Can parents get real-time notifications?",
      answer: "Absolutely! Parents receive instant SMS and WhatsApp notifications when their child enters or leaves school premises, ensuring complete transparency."
    },
    {
      question: "What happens if the biometric device fails?",
      answer: "The system has backup options including manual entry, RFID cards, and mobile app check-in to ensure attendance is never missed."
    },
    {
      question: "Can we track attendance patterns?",
      answer: "Yes, the system provides comprehensive analytics including attendance patterns, late arrival trends, and absenteeism reports for better insights."
    },
    {
      question: "Is it suitable for all age groups?",
      answer: "Our system works for all age groups with adjustable sensitivity settings. For younger children, we offer RFID cards and face recognition as alternatives."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-green-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Advanced Biometric Attendance Management System
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto">
            Eliminate proxy attendance and manual errors with our state-of-the-art biometric attendance system. 
            Automated attendance for students, teachers, and staff using biometrics for accuracy, security, and transparency.
          </p>
          
          <div className="border-t border-gray-300 w-full max-w-4xl mx-auto mb-12"></div>
        </div>
      </section>

      {/* Why Schools Need + Why Choose Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Side - Why Schools Need */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-6">Why Schools Need Biometric Attendance</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Traditional attendance methods are prone to proxy attendance, manual errors, and time consumption. 
                Biometric attendance ensures 100% accuracy, eliminates buddy punching, and provides real-time tracking 
                for better security and transparency.
              </p>
            </div>

            {/* Right Side - Why Choose */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-medium text-gray-900 mb-6">Why choose UniERP® Attendance</h3>
              <p className="text-gray-600 mb-6">
                Most trusted biometric attendance solution for educational institutions.
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-6">
                {whyChooseStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-6 w-6 text-green-600 mr-2" />
                      <span className="text-2xl font-medium text-gray-900">{stat.number}</span>
                    </div>
                    <p className="text-xs text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                Book a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features with Flow Visualization */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Features List */}
            <div className="space-y-8">
              {featuresList.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - Device Visualization */}
            <div className="relative">
              <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-3xl p-8 text-center">
                <div className="w-full h-80 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-green-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Fingerprint className="h-16 w-16 text-white" />
                    </div>
                    <p className="text-gray-600">Biometric Attendance Device</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <UserCheck className="h-6 w-6 text-green-600" />
                    <div>
                      <div className="text-xs text-gray-500">Status</div>
                      <div className="font-medium text-green-600">Active</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <Clock className="h-6 w-6 text-blue-600" />
                    <div>
                      <div className="text-xs text-gray-500">Today's Count</div>
                      <div className="font-medium text-blue-600">1,247</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-medium text-gray-900 mb-4">
              Benefits of Biometric Attendance System
            </h2>
            <div className="border-t border-gray-300 w-full max-w-4xl mx-auto"></div>
          </div>
        </div>
      </section>

      {/* Smart Attendance Tracking */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">Smart Attendance Tracking</h2>
              
              <div className="space-y-6">
                {benefitsForAll[0].features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Dashboard Mockup */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-green-100 rounded-3xl p-8">
                <div className="w-full h-64 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <BarChart3 className="h-10 w-10 text-white" />
                    </div>
                    <p className="text-gray-600">Attendance Analytics Dashboard</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-8">How Biometric Attendance Works</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <item.icon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">
              Common questions about biometric attendance management
            </p>
          </div>
          
          <FAQAccordion items={faqData} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Implement Biometric Attendance?</h2>
          <p className="text-xl mb-8 text-green-100">
            Join hundreds of schools using UniERP® for accurate, secure, and transparent attendance management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 rounded-lg font-semibold">
              Book a Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Advanced biometric attendance management system for educational institutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Attendance Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Biometric Authentication</li>
                <li>Face Recognition</li>
                <li>Real-time Notifications</li>
                <li>Analytics & Reports</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Benefits</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>99.9% Accuracy</li>
                <li>Eliminate Proxy Attendance</li>
                <li>Real-time Tracking</li>
                <li>Automated Reports</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>24/7 Technical Support</li>
                <li>Device Installation</li>
                <li>Training & Setup</li>
                <li>Maintenance Service</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
