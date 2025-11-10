'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  CreditCard, UserCheck, FileText, Clock, Bus, BarChart3, 
  Users, Building, MessageSquare, BookOpen, GraduationCap, 
  Home, Calendar, Briefcase, Camera, Activity, Smartphone,
  Library, UserPlus, Brain, Shield, CheckCircle, ArrowRight,
  Star, Award, Globe, TrendingUp, Zap, Target
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'

export default function FeaturesPage() {
  const coreFeatures = [
    {
      icon: CreditCard,
      title: 'Fees Management System',
      description: 'A smart and transparent fee collection system for schools and colleges that eliminates errors, reduces delays, and builds parent trust.',
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600',
      route: '/fees'
    },
    {
      icon: UserCheck,
      title: 'Biometric Attendance Management',
      description: 'Automated attendance for students, teachers, and staff using biometrics for accuracy, security, and transparency.',
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600',
      route: '/attendance'
    },
    {
      icon: FileText,
      title: 'Progress Report Card Management',
      description: 'Smarter, digital, and customizable report cards for schools to save teacher time and give parents clear insights.',
      color: 'bg-purple-50 border-purple-200',
      iconColor: 'text-purple-600',
      route: '/reports'
    },
    {
      icon: Clock,
      title: 'Timetable & Substitution Management',
      description: 'Digital timetable system for schools that prevents chaos, saves admin time, and ensures smooth learning even with absences.',
      color: 'bg-orange-50 border-orange-200',
      iconColor: 'text-orange-600',
      route: '/timetable'
    },
    {
      icon: Bus,
      title: 'Transport & GPS Tracking',
      description: 'A safe, transparent, and efficient school transport system with live GPS tracking for parents and smart tools for admins.',
      color: 'bg-cyan-50 border-cyan-200',
      iconColor: 'text-cyan-600',
      route: '/transport'
    },
    {
      icon: BarChart3,
      title: 'Insightful Reports',
      description: 'Turn scattered school data into meaningful insights with automated reports for better decision-making.',
      color: 'bg-indigo-50 border-indigo-200',
      iconColor: 'text-indigo-600',
      route: '/insights'
    },
    {
      icon: Users,
      title: 'Employee & Payroll Management',
      description: 'A complete HR & Payroll solution for schools that automates staff management, attendance, payroll, and compliance.',
      color: 'bg-red-50 border-red-200',
      iconColor: 'text-red-600',
      route: '/payroll'
    },
    {
      icon: Building,
      title: 'Hostel Management',
      description: 'Streamline hostel operations with room allocation, fee tracking, and real-time management for staff and parents.',
      color: 'bg-yellow-50 border-yellow-200',
      iconColor: 'text-yellow-600',
      route: '/hostel'
    },
    {
      icon: MessageSquare,
      title: 'Communication Management',
      description: 'Easy School Communication with SMS, WhatsApp, Email & AppNotification Integration.',
      color: 'bg-pink-50 border-pink-200',
      iconColor: 'text-pink-600',
      route: '/communication'
    }
  ]

  const additionalFeatures = [
    {
      icon: BookOpen,
      title: 'Online Classes',
      description: 'Conduct live and recorded online classes seamlessly for students anywhere.',
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600'
    },
    {
      icon: GraduationCap,
      title: 'Alumni Management System',
      description: 'Alumni Management System for Schools & Colleges',
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600'
    },
    {
      icon: Home,
      title: 'Training & Placement Management',
      description: 'Training & Placement Management System for Schools & Colleges',
      color: 'bg-purple-50 border-purple-200',
      iconColor: 'text-purple-600'
    },
    {
      icon: Calendar,
      title: 'Research & Project Management System',
      description: 'Best Research & Project Management System for Colleges',
      color: 'bg-orange-50 border-orange-200',
      iconColor: 'text-orange-600'
    },
    {
      icon: Briefcase,
      title: 'Academic Management System',
      description: 'Complete Academic Management System for Schools & Colleges',
      color: 'bg-cyan-50 border-cyan-200',
      iconColor: 'text-cyan-600'
    },
    {
      icon: Camera,
      title: 'Photo & Video Sharing',
      description: 'Best Photo & Video Sharing App for Pre-Schools',
      color: 'bg-indigo-50 border-indigo-200',
      iconColor: 'text-indigo-600'
    },
    {
      icon: Activity,
      title: 'Daily Activity Management',
      description: 'Best Daily Activity Management for Schools',
      color: 'bg-red-50 border-red-200',
      iconColor: 'text-red-600'
    },
    {
      icon: Smartphone,
      title: 'Dedicated Mobile Apps',
      description: 'Provide parents, teachers & students with dedicated mobile apps for smooth school operations.',
      color: 'bg-yellow-50 border-yellow-200',
      iconColor: 'text-yellow-600'
    },
    {
      icon: Library,
      title: 'Library & Inventory Tracking',
      description: 'Easily manage library books, stationery, and other inventory with automated tracking.',
      color: 'bg-pink-50 border-pink-200',
      iconColor: 'text-pink-600'
    },
    {
      icon: UserPlus,
      title: 'Online Admission Management',
      description: 'Simplify student admissions online with forms, approvals, and automated notifications.',
      color: 'bg-teal-50 border-teal-200',
      iconColor: 'text-teal-600'
    }
  ]

  const aiFeatures = [
    {
      icon: Brain,
      title: 'AI-Powered Analytics',
      description: 'Advanced machine learning algorithms provide predictive insights for student performance, attendance patterns, and academic outcomes.',
      benefits: ['Predictive student performance analysis', 'Automated risk identification', 'Personalized learning recommendations']
    },
    {
      icon: Shield,
      title: 'Smart Security & Compliance',
      description: 'AI-driven security monitoring and automated compliance reporting for Indian educational standards.',
      benefits: ['Real-time threat detection', 'Automated NAAC/UGC reporting', 'Smart access control']
    },
    {
      icon: Target,
      title: 'Intelligent Automation',
      description: 'Smart automation of routine tasks using AI to reduce manual work and improve efficiency.',
      benefits: ['Auto-generated timetables', 'Smart fee reminders', 'Intelligent report generation']
    }
  ]

  const stats = [
    { number: '500+', label: 'Schools Trust Us', icon: Award },
    { number: '50,000+', label: 'Daily Active Users', icon: Users },
    { number: '24', label: 'Complete Modules', icon: CheckCircle },
    { number: '99.9%', label: 'Uptime Guarantee', icon: Shield }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <span className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-lg font-semibold mb-4">
              Comprehensive School Management
            </span>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-medium text-gray-900 mb-6 leading-tight">
            Best Features of India's
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Smartest AI School ERP
            </span>
          </h1>
          
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {coreFeatures.map((feature, index) => {
              const hasRoute = feature.route;
              
              if (hasRoute) {
                return (
                  <Link key={index} href={feature.route}>
                    <Card className="bg-white hover:shadow-lg transition-all duration-300 border border-gray-200 cursor-pointer hover:scale-105">
                      <CardContent className="p-6">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${feature.color.replace('border-', 'bg-').replace('50', '100')}`}>
                          <feature.icon className={`h-5 w-5 ${feature.iconColor}`} />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                        <div className={`mt-4 flex items-center ${feature.iconColor} text-sm font-normal`}>
                          Learn More <ArrowRight className="ml-1 h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              }
              
              return (
                <Card key={index} className="bg-white hover:shadow-lg transition-all duration-300 border border-gray-200">
                  <CardContent className="p-6">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${feature.color.replace('border-', 'bg-').replace('50', '100')}`}>
                      <feature.icon className={`h-5 w-5 ${feature.iconColor}`} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>


      {/* Additional Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {additionalFeatures.map((feature, index) => (
              <Card key={index} className="bg-white hover:shadow-lg transition-all duration-300 border border-gray-200">
                <CardContent className="p-6">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${feature.color.replace('border-', 'bg-').replace('50', '100')}`}>
                    <feature.icon className={`h-5 w-5 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-medium mb-6">Why Schools Choose UniERP®?</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-400 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Built for Indian Schools</h3>
                    <p className="text-blue-100 text-sm">Designed specifically for CBSE, ICSE, IB, and State Board institutions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-400 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">24/7 WhatsApp Support</h3>
                    <p className="text-blue-100 text-sm">Instant help and support whenever you need it</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-400 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Mobile-First Approach</h3>
                    <p className="text-blue-100 text-sm">Dedicated apps for parents, teachers, and students</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-400 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">AI-Powered Insights</h3>
                    <p className="text-blue-100 text-sm">Smart analytics and predictive intelligence</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-xl font-medium mb-6">Ready to Get Started?</h3>
              <p className="text-blue-100 mb-6">
                Join 500+ schools already using UniERP® to transform their operations
              </p>
              <div className="space-y-4">
                <Button className="w-full bg-white text-blue-600 hover:bg-gray-100 font-semibold">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" className="w-full border-white text-white hover:bg-white hover:text-blue-600 font-semibold">
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                India's smartest AI-powered school management software designed for modern educational institutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Student Management</li>
                <li>Fee Collection</li>
                <li>Attendance Tracking</li>
                <li>AI Analytics</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Solutions</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>K-12 Schools</li>
                <li>Colleges & Universities</li>
                <li>Training Institutes</li>
                <li>Coaching Centers</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>24/7 WhatsApp Support</li>
                <li>Training & Onboarding</li>
                <li>Technical Documentation</li>
                <li>Video Tutorials</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              &copy; 2024 UniERP. All rights reserved. Made in India for Indian Schools.
            </p>
            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Privacy Policy</Link>
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Terms of Service</Link>
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
