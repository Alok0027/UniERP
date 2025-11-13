'use client'

import Link from 'next/link'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { 
  HelpCircle, BookOpen, Video, MessageCircle, Phone, Mail, 
  Clock, Users, FileText, Download, Search, Headphones,
  CheckCircle, ArrowRight, Star, Award, Globe, Zap
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'
import { motion } from 'framer-motion'

export default function SupportPage() {
  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const scaleIn = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: "easeOut" }
  }

  const supportOptions = [
    {
      icon: BookOpen,
      title: 'Help Documentation',
      description: 'Comprehensive guides and documentation for all UniERP features and modules.',
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600',
      action: 'Browse Docs',
      href: '/docs'
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Step-by-step video tutorials covering setup, configuration, and daily operations.',
      color: 'bg-purple-50 border-purple-200',
      iconColor: 'text-purple-600',
      action: 'Watch Videos',
      href: '/tutorials'
    },
    {
      icon: Headphones,
      title: '24/7 Live Support',
      description: 'Get instant help from our expert support team via chat, phone, or email.',
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600',
      action: 'Contact Support',
      href: '/contact'
    },
    {
      icon: Users,
      title: 'Training Programs',
      description: 'Comprehensive training sessions for administrators, teachers, and staff members.',
      color: 'bg-orange-50 border-orange-200',
      iconColor: 'text-orange-600',
      action: 'Schedule Training',
      href: '/training'
    }
  ]

  const quickHelp = [
    {
      icon: HelpCircle,
      title: 'Getting Started Guide',
      description: 'New to UniERP? Start here for a complete setup walkthrough.'
    },
    {
      icon: FileText,
      title: 'User Manuals',
      description: 'Detailed manuals for each module and user role.'
    },
    {
      icon: Download,
      title: 'Downloads',
      description: 'Mobile apps, desktop clients, and additional resources.'
    },
    {
      icon: Search,
      title: 'Knowledge Base',
      description: 'Search our extensive database of articles and solutions.'
    }
  ]

  const contactMethods = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our support team',
      detail: 'Available 24/7',
      action: 'Start Chat'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Speak directly with experts',
      detail: '+91-XXXX-XXXXXX',
      action: 'Call Now'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us your questions',
      detail: 'support@unierp.com',
      action: 'Send Email'
    }
  ]

  const stats = [
    { number: '99.9%', label: 'Uptime Guarantee', icon: CheckCircle },
    { number: '<2min', label: 'Average Response Time', icon: Clock },
    { number: '500+', label: 'Schools Supported', icon: Users },
    { number: '4.9/5', label: 'Support Rating', icon: Star }
  ]

  return (
    <div className="min-h-screen bg-white">
      <ModernNavbar />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            We're Here to Help
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Get the support you need to make the most of your UniERP experience. Our dedicated team is available 24/7 to assist you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold">
              Contact Support
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold">
              Browse Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">Support Options</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose the support method that works best for you
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {supportOptions.map((option, index) => (
              <Card key={index} className={`${option.color} border-2 hover:shadow-lg transition-all duration-300`}>
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 ${option.iconColor} bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm`}>
                    <option.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-gray-900">{option.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {option.description}
                  </p>
                  <Link href={option.href} className={`inline-flex items-center ${option.iconColor} hover:opacity-80 font-medium`}>
                    {option.action} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Help */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">Quick Help</h2>
            <p className="text-lg text-gray-600">
              Find answers to common questions and get started quickly
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {quickHelp.map((item, index) => (
              <Card key={index} className="bg-white hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 text-gray-900">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">Get in Touch</h2>
            <p className="text-lg text-gray-600">
              Multiple ways to reach our support team
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {contactMethods.map((method, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <method.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{method.title}</h3>
                  <p className="text-gray-600 mb-2">{method.description}</p>
                  <p className="text-blue-600 font-medium mb-6">{method.detail}</p>
                  <Button className="bg-blue-600 text-white hover:bg-blue-700">
                    {method.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Support Stats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">Support Excellence</h2>
            <p className="text-lg text-gray-600">
              Our commitment to providing outstanding support
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4 text-gray-900">Still Need Help?</h2>
          <p className="text-xl mb-8 text-gray-600">
            Our support team is standing by to assist you with any questions or issues.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold">
              Contact Support Team
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold">
              Schedule a Demo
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
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Complete AI-powered school management software designed specifically for Indian educational institutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Quick Access</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/admin-portal/auth/signin" className="hover:text-blue-400 transition-colors">Admin Portal</Link></li>
                <li><Link href="/student-portal/auth/signin" className="hover:text-blue-400 transition-colors">Student Portal</Link></li>
                <li><Link href="/faculty-portal/auth/signin" className="hover:text-blue-400 transition-colors">Faculty Portal</Link></li>
                <li><Link href="/parent-portal/auth/signin" className="hover:text-blue-400 transition-colors">Parent Portal</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/features" className="hover:text-blue-400 transition-colors">Student Information System</Link></li>
                <li><Link href="/features" className="hover:text-blue-400 transition-colors">Academic Management</Link></li>
                <li><Link href="/features" className="hover:text-blue-400 transition-colors">Financial Management</Link></li>
                <li><Link href="/features" className="hover:text-blue-400 transition-colors">AI-Powered Analytics</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/support" className="hover:text-blue-400 transition-colors">Help Documentation</Link></li>
                <li><Link href="/support" className="hover:text-blue-400 transition-colors">Video Tutorials</Link></li>
                <li><Link href="/support" className="hover:text-blue-400 transition-colors">24/7 Live Support</Link></li>
                <li><Link href="/support" className="hover:text-blue-400 transition-colors">Training Programs</Link></li>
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
              <Link href="/contact" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
