'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  Clock, Calendar, Users, RefreshCw, Bell, Shield, 
  CheckCircle, Star, Building, ArrowRight, GraduationCap,
  Zap, Cloud, Monitor, BarChart3, Smartphone, FileText
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'
import { FAQAccordion } from '../../components/faq-accordion'

export default function TimetablePage() {
  const whyChooseStats = [
    { icon: Star, number: '100%', label: 'Automated Scheduling' },
    { icon: Building, number: '250+', label: 'Schools Using' },
    { icon: Users, number: '10K+', label: 'Teachers Managed' }
  ]

  const featuresList = [
    {
      icon: Calendar,
      title: 'Smart Timetable Generation',
      description: 'AI-powered automatic timetable creation that considers teacher availability, room capacity, and subject requirements.'
    },
    {
      icon: RefreshCw,
      title: 'Instant Substitution Management',
      description: 'Quick teacher substitution with automatic notifications to replacement teachers and affected classes.'
    },
    {
      icon: Bell,
      title: 'Real-Time Notifications',
      description: 'Instant alerts to teachers, students, and parents about schedule changes, substitutions, and updates.'
    },
    {
      icon: Users,
      title: 'Multi-User Access',
      description: 'Different access levels for administrators, teachers, and students with personalized timetable views.'
    },
    {
      icon: Shield,
      title: 'Conflict Resolution',
      description: 'Automatic detection and resolution of scheduling conflicts, room clashes, and teacher overlaps.'
    }
  ]

  const benefitsForAll = [
    {
      title: 'Digital Timetable Management',
      features: [
        {
          icon: Clock,
          title: 'Time-Saving Automation',
          description: 'Generate complete timetables in minutes instead of hours with intelligent scheduling algorithms.'
        },
        {
          icon: FileText,
          title: 'Easy Schedule Updates',
          description: 'Make instant changes to schedules with automatic propagation to all stakeholders.'
        }
      ]
    }
  ]

  const faqData = [
    {
      question: "How does automatic timetable generation work?",
      answer: "Our AI-powered system considers teacher availability, subject requirements, room capacity, and school policies to generate optimal timetables automatically, eliminating manual scheduling conflicts."
    },
    {
      question: "Can we handle teacher substitutions easily?",
      answer: "Yes! The system instantly finds available substitute teachers, sends notifications, and updates all affected schedules with just a few clicks."
    },
    {
      question: "What happens when there are schedule conflicts?",
      answer: "The system automatically detects conflicts like room double-booking or teacher overlaps and suggests alternative solutions before finalizing schedules."
    },
    {
      question: "Can parents and students see the timetable?",
      answer: "Absolutely! Students and parents can access personalized timetables through the mobile app or web portal with real-time updates and notifications."
    },
    {
      question: "Is it possible to create different timetables for different terms?",
      answer: "Yes, you can create multiple timetable templates for different academic terms, special events, or exam periods with easy switching between them."
    },
    {
      question: "How are schedule changes communicated?",
      answer: "All schedule changes are instantly communicated via SMS, email, WhatsApp, and push notifications to ensure everyone stays informed."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-orange-50 via-white to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Smart Timetable & Substitution Management System
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto">
            Digital timetable system for schools that prevents chaos, saves admin time, and ensures smooth learning 
            even with absences. Automated scheduling with intelligent substitution management.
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
              <h2 className="text-3xl font-medium text-gray-900 mb-6">Why Schools Need Digital Timetable Management</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Manual timetable creation is time-consuming, error-prone, and difficult to modify. Teacher absences 
                create chaos without proper substitution systems. Digital timetable management automates scheduling, 
                handles substitutions seamlessly, and keeps everyone informed in real-time.
              </p>
            </div>

            {/* Right Side - Why Choose */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-medium text-gray-900 mb-6">Why choose UniERP® Timetable</h3>
              <p className="text-gray-600 mb-6">
                Most intelligent timetable management solution for educational institutions.
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-6">
                {whyChooseStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-6 w-6 text-orange-600 mr-2" />
                      <span className="text-2xl font-medium text-gray-900">{stat.number}</span>
                    </div>
                    <p className="text-xs text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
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
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - Timetable Visualization */}
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-100 to-yellow-100 rounded-3xl p-8 text-center">
                <div className="w-full h-80 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <Calendar className="h-16 w-16 text-white" />
                    </div>
                    <p className="text-gray-600">Smart Timetable System</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <Clock className="h-6 w-6 text-orange-600" />
                    <div>
                      <div className="text-xs text-gray-500">Period</div>
                      <div className="font-medium text-orange-600">3rd</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <RefreshCw className="h-6 w-6 text-green-600" />
                    <div>
                      <div className="text-xs text-gray-500">Substitution</div>
                      <div className="font-medium text-green-600">Available</div>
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
              Benefits of Digital Timetable Management Software for Schools, Teachers & Students
            </h2>
            <div className="border-t border-gray-300 w-full max-w-4xl mx-auto mb-12"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* For Schools & Administrators */}
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Schools & Administrators</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-orange-600" />
                    <h4 className="font-normal text-gray-900">Automated Scheduling</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Generate optimal timetables in minutes with AI-powered conflict resolution and resource optimization.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-orange-600" />
                    <h4 className="font-normal text-gray-900">Reduced Administrative Work</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Eliminate manual scheduling errors and reduce time spent on timetable management by 90%.</p>
                </div>
              </div>
            </div>

            {/* For Teachers */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Teachers</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">Easy Substitution Management</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Quick substitution requests with automatic matching of available teachers and instant notifications.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">Personal Schedule Access</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Access personal timetables, room assignments, and schedule changes through mobile app or web portal.</p>
                </div>
              </div>
            </div>

            {/* For Students */}
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Students</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-normal text-gray-900">No Learning Disruption</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Seamless learning experience with minimal disruption during teacher absences and schedule changes.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-normal text-gray-900">Real-Time Updates</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Instant notifications about schedule changes, room changes, and teacher substitutions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Timetable Management */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">Digital Timetable Management</h2>
              
              <div className="space-y-6">
                {benefitsForAll[0].features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-5 w-5 text-orange-600" />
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
              <div className="bg-gradient-to-br from-orange-100 to-yellow-100 rounded-3xl p-8 text-center">
                <div className="w-64 h-96 bg-white rounded-3xl shadow-xl mx-auto flex items-center justify-center border-8 border-gray-800">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Smartphone className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-gray-600 text-sm">Mobile Timetable App</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-orange-200 rounded-lg flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-orange-600" />
                </div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-yellow-200 rounded-lg flex items-center justify-center">
                  <Bell className="h-6 w-6 text-yellow-600" />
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
              <div className="bg-gradient-to-br from-gray-100 to-orange-50 rounded-3xl p-8">
                {/* Laptop Frame */}
                <div className="relative">
                  <div className="w-full h-80 bg-gray-800 rounded-t-2xl p-4">
                    <div className="w-full h-full bg-white rounded-lg shadow-inner flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                          <Monitor className="h-8 w-8 text-white" />
                        </div>
                        <p className="text-gray-600 text-sm">Timetable Management Dashboard</p>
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
              <h2 className="text-3xl font-medium text-gray-900 mb-8">How Smart Timetable Management Works</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Intelligent Scheduling</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">AI-powered algorithms create optimal timetables considering all constraints and preferences automatically.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Cloud className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Cloud Synchronization</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">All timetable data synced in real-time across all devices and platforms for instant access.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Analytics Dashboard</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Monitor teacher workload, room utilization, and schedule efficiency with comprehensive analytics.</p>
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
              Common questions about timetable and substitution management
            </p>
          </div>
          
          <FAQAccordion items={faqData} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-yellow-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Automate Your Timetable Management?</h2>
          <p className="text-xl mb-8 text-orange-100">
            Join hundreds of schools using UniERP® for intelligent, automated, and efficient timetable management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-3 rounded-lg font-semibold">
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
                <div className="w-8 h-8 bg-gradient-to-r from-orange-600 to-yellow-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Smart timetable and substitution management system for educational institutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Timetable Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Automated Scheduling</li>
                <li>Substitution Management</li>
                <li>Conflict Resolution</li>
                <li>Real-time Updates</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Benefits</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Save Admin Time</li>
                <li>Reduce Conflicts</li>
                <li>Improve Efficiency</li>
                <li>Better Communication</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Setup & Training</li>
                <li>24/7 Support</li>
                <li>Custom Templates</li>
                <li>Data Migration</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
