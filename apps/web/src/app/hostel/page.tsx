'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  Building, Bed, Users, CreditCard, Calendar, Shield, 
  CheckCircle, Star, ArrowRight, GraduationCap,
  Zap, Cloud, Monitor, Key, UserCheck, Bell
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'
import { FAQAccordion } from '../../components/faq-accordion'

export default function HostelPage() {
  const whyChooseStats = [
    { icon: Star, number: '95%', label: 'Occupancy Rate' },
    { icon: Building, number: '150+', label: 'Hostels Managed' },
    { icon: Users, number: '15K+', label: 'Students Housed' }
  ]

  const featuresList = [
    {
      icon: Bed,
      title: 'Room Allocation Management',
      description: 'Intelligent room assignment based on preferences, availability, and compatibility matching for students.'
    },
    {
      icon: CreditCard,
      title: 'Hostel Fee Management',
      description: 'Automated fee calculation, collection, and tracking for room rent, mess charges, and additional services.'
    },
    {
      icon: Users,
      title: 'Student Management',
      description: 'Complete student profiles with room history, fee status, disciplinary records, and parent communication.'
    },
    {
      icon: Calendar,
      title: 'Maintenance Scheduling',
      description: 'Preventive maintenance scheduling, complaint management, and facility upkeep tracking.'
    },
    {
      icon: Shield,
      title: 'Security & Safety',
      description: 'Access control, visitor management, emergency protocols, and 24/7 security monitoring systems.'
    }
  ]

  const benefitsForAll = [
    {
      title: 'Complete Hostel Operations',
      features: [
        {
          icon: Key,
          title: 'Digital Room Keys',
          description: 'Smart card-based room access with digital key management and security tracking.'
        },
        {
          icon: Bell,
          title: 'Real-Time Alerts',
          description: 'Instant notifications for emergencies, maintenance issues, and important announcements.'
        }
      ]
    }
  ]

  const faqData = [
    {
      question: "How does room allocation work?",
      answer: "Our intelligent system considers student preferences, course requirements, compatibility factors, and room availability to automatically suggest optimal room assignments with manual override options."
    },
    {
      question: "Can parents track their child's hostel activities?",
      answer: "Yes! Parents receive regular updates about their child's hostel life including meal attendance, room status, fee payments, and any disciplinary matters through the parent portal."
    },
    {
      question: "How are hostel fees managed?",
      answer: "The system automatically calculates room rent, mess charges, laundry fees, and other services. Parents can pay online and receive instant receipts with detailed breakdowns."
    },
    {
      question: "What security features are included?",
      answer: "Comprehensive security includes RFID access control, visitor management, CCTV integration, emergency alert systems, and 24/7 monitoring with automated reporting."
    },
    {
      question: "How is maintenance handled?",
      answer: "Students can report issues through the app, maintenance staff receive automated work orders, and the system tracks completion status with preventive maintenance scheduling."
    },
    {
      question: "Can dietary requirements be managed?",
      answer: "Yes! The system tracks individual dietary preferences, allergies, and special requirements for mess management with customized meal planning and nutritional tracking."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-yellow-50 via-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Comprehensive Hostel Management System
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto">
            Streamline hostel operations with room allocation, fee tracking, and real-time management 
            for staff and parents. Complete solution for student accommodation management.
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
              <h2 className="text-3xl font-medium text-gray-900 mb-6">Why Schools Need Digital Hostel Management</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Managing student hostels involves complex operations including room allocation, fee collection, 
                maintenance, security, and parent communication. Digital systems streamline these processes, 
                improve efficiency, and enhance the overall hostel experience for students and parents.
              </p>
            </div>

            {/* Right Side - Why Choose */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-medium text-gray-900 mb-6">Why choose UniERP® Hostel Management</h3>
              <p className="text-gray-600 mb-6">
                Most comprehensive hostel management solution for educational institutions.
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-6">
                {whyChooseStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-6 w-6 text-yellow-600 mr-2" />
                      <span className="text-2xl font-medium text-gray-900">{stat.number}</span>
                    </div>
                    <p className="text-xs text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white">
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
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - Hostel Visualization */}
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-3xl p-8 text-center">
                <div className="w-full h-80 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <Building className="h-16 w-16 text-white" />
                    </div>
                    <p className="text-gray-600">Hostel Management System</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <Bed className="h-6 w-6 text-yellow-600" />
                    <div>
                      <div className="text-xs text-gray-500">Rooms</div>
                      <div className="font-medium text-yellow-600">Available</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <UserCheck className="h-6 w-6 text-green-600" />
                    <div>
                      <div className="text-xs text-gray-500">Occupancy</div>
                      <div className="font-medium text-green-600">95%</div>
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
              Benefits of Hostel Management Software for Schools, Students & Parents
            </h2>
            <div className="border-t border-gray-300 w-full max-w-4xl mx-auto mb-12"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* For Schools & Staff */}
            <div className="text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Schools & Staff</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-yellow-600" />
                    <h4 className="font-normal text-gray-900">Streamlined Operations</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Automate room allocation, fee collection, and maintenance scheduling for efficient hostel management.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-yellow-600" />
                    <h4 className="font-normal text-gray-900">Enhanced Security</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Digital access control, visitor management, and 24/7 monitoring for complete security oversight.</p>
                </div>
              </div>
            </div>

            {/* For Students */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Students</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">Comfortable Living</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Easy room requests, maintenance reporting, and digital services for a better hostel experience.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">Digital Convenience</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Mobile app access for room keys, fee payments, meal planning, and communication with hostel staff.</p>
                </div>
              </div>
            </div>

            {/* For Parents */}
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Parents</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-normal text-gray-900">Peace of Mind</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Real-time updates about their child's hostel life, safety, and well-being through the parent portal.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-normal text-gray-900">Transparent Communication</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Direct communication with hostel staff, fee transparency, and regular updates on hostel activities.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Hostel Operations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">Complete Hostel Operations</h2>
              
              <div className="space-y-6">
                {benefitsForAll[0].features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-5 w-5 text-yellow-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Mobile Mockup */}
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-3xl p-8 text-center">
                <div className="w-64 h-96 bg-white rounded-3xl shadow-xl mx-auto flex items-center justify-center border-8 border-gray-800">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Key className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-gray-600 text-sm">Student Hostel App</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-yellow-200 rounded-lg flex items-center justify-center">
                  <Bed className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-orange-200 rounded-lg flex items-center justify-center">
                  <Bell className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Laptop Mockup */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-100 to-yellow-50 rounded-3xl p-8">
                {/* Laptop Frame */}
                <div className="relative">
                  <div className="w-full h-80 bg-gray-800 rounded-t-2xl p-4">
                    <div className="w-full h-full bg-white rounded-lg shadow-inner flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                          <Monitor className="h-8 w-8 text-white" />
                        </div>
                        <p className="text-gray-600 text-sm">Hostel Management Dashboard</p>
                      </div>
                    </div>
                  </div>
                  {/* Laptop Base */}
                  <div className="w-full h-4 bg-gray-300 rounded-b-2xl"></div>
                  <div className="w-32 h-2 bg-gray-400 rounded-full mx-auto"></div>
                </div>
              </div>
            </div>

            {/* Right Side - How it Works */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">How Hostel Management Works</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Allocation</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Intelligent room assignment based on student preferences, compatibility, and availability optimization.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Cloud className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Centralized Management</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">All hostel operations managed from a single platform with real-time updates and reporting.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Security Integration</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Comprehensive security systems with access control, monitoring, and emergency response protocols.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">
              Common questions about hostel management systems
            </p>
          </div>
          
          <FAQAccordion items={faqData} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-600 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Modernize Your Hostel Management?</h2>
          <p className="text-xl mb-8 text-yellow-100">
            Join hundreds of schools using UniERP® for efficient, secure, and student-friendly hostel operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-yellow-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-yellow-600 px-8 py-3 rounded-lg font-semibold">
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
                <div className="w-8 h-8 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Comprehensive hostel management system for student accommodation and operations.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Hostel Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Room Allocation</li>
                <li>Fee Management</li>
                <li>Security Systems</li>
                <li>Maintenance Tracking</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Benefits</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Streamlined Operations</li>
                <li>Enhanced Security</li>
                <li>Student Satisfaction</li>
                <li>Parent Communication</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>System Setup</li>
                <li>Staff Training</li>
                <li>24/7 Support</li>
                <li>Security Integration</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
