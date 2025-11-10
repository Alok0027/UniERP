'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  MessageSquare, Mail, Phone, Bell, Send, Users, 
  CheckCircle, Star, Building, ArrowRight, GraduationCap,
  Zap, Cloud, Monitor, Smartphone, Globe, Megaphone
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'
import { FAQAccordion } from '../../components/faq-accordion'

export default function CommunicationPage() {
  const whyChooseStats = [
    { icon: Star, number: '99%', label: 'Delivery Rate' },
    { icon: Building, number: '400+', label: 'Schools Using' },
    { icon: Users, number: '100K+', label: 'Messages Sent Daily' }
  ]

  const featuresList = [
    {
      icon: MessageSquare,
      title: 'Multi-Channel Communication',
      description: 'Send messages via SMS, WhatsApp, Email, and push notifications from a single platform.'
    },
    {
      icon: Users,
      title: 'Targeted Messaging',
      description: 'Send messages to specific groups like classes, parents, teachers, or individual recipients.'
    },
    {
      icon: Bell,
      title: 'Emergency Alerts',
      description: 'Instant emergency notifications with priority delivery to ensure critical information reaches everyone.'
    },
    {
      icon: Send,
      title: 'Automated Notifications',
      description: 'Set up automated messages for attendance, fees, events, and important school announcements.'
    },
    {
      icon: Globe,
      title: 'Multi-Language Support',
      description: 'Send messages in multiple languages to accommodate diverse parent and student communities.'
    }
  ]

  const benefitsForAll = [
    {
      title: 'Seamless School Communication',
      features: [
        {
          icon: Megaphone,
          title: 'Broadcast Messaging',
          description: 'Send announcements, circulars, and updates to entire school community or specific groups instantly.'
        },
        {
          icon: Phone,
          title: 'Two-Way Communication',
          description: 'Enable parents and students to reply and interact with school staff through the platform.'
        }
      ]
    }
  ]

  const faqData = [
    {
      question: "What communication channels are supported?",
      answer: "Our platform supports SMS, WhatsApp, Email, push notifications, and in-app messaging. You can send messages through single or multiple channels simultaneously for maximum reach."
    },
    {
      question: "Can we send messages in different languages?",
      answer: "Yes! The system supports multiple languages including Hindi, English, and regional languages. Messages can be automatically translated or sent in the recipient's preferred language."
    },
    {
      question: "How do emergency alerts work?",
      answer: "Emergency alerts are given highest priority with instant delivery across all channels. The system can send location-based alerts, weather warnings, and critical school announcements immediately."
    },
    {
      question: "Can parents reply to school messages?",
      answer: "Absolutely! Parents can reply to messages, send queries, and communicate directly with teachers and administrators through the two-way communication system."
    },
    {
      question: "How are message delivery rates tracked?",
      answer: "The system provides detailed delivery reports showing sent, delivered, read, and failed messages with timestamps. You can track engagement and follow up on undelivered messages."
    },
    {
      question: "Can we schedule messages in advance?",
      answer: "Yes! Schedule messages for future delivery, set up recurring announcements, and create automated message sequences for events, holidays, and important dates."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-pink-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Advanced Communication Management System
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto">
            Easy School Communication with SMS, WhatsApp, Email & App Notification Integration. 
            Connect with parents, students, and staff through multiple channels seamlessly.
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
              <h2 className="text-3xl font-medium text-gray-900 mb-6">Why Schools Need Integrated Communication</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Effective communication is vital for school success. Traditional methods like notice boards and 
                phone calls are inefficient and don't guarantee message delivery. Integrated communication systems 
                ensure instant, reliable, and trackable messaging across multiple channels.
              </p>
            </div>

            {/* Right Side - Why Choose */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-medium text-gray-900 mb-6">Why choose UniERP® Communication</h3>
              <p className="text-gray-600 mb-6">
                Most reliable and comprehensive communication solution for schools.
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-6">
                {whyChooseStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-6 w-6 text-pink-600 mr-2" />
                      <span className="text-2xl font-medium text-gray-900">{stat.number}</span>
                    </div>
                    <p className="text-xs text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              <Button className="w-full bg-pink-600 hover:bg-pink-700 text-white">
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
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - Communication Visualization */}
            <div className="relative">
              <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl p-8 text-center">
                <div className="w-full h-80 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-pink-500 to-purple-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <MessageSquare className="h-16 w-16 text-white" />
                    </div>
                    <p className="text-gray-600">Communication Hub</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <Mail className="h-6 w-6 text-pink-600" />
                    <div>
                      <div className="text-xs text-gray-500">Email</div>
                      <div className="font-medium text-pink-600">Sent</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <Bell className="h-6 w-6 text-green-600" />
                    <div>
                      <div className="text-xs text-gray-500">WhatsApp</div>
                      <div className="font-medium text-green-600">Delivered</div>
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
              Benefits of Communication Management Software for Schools, Teachers & Parents
            </h2>
            <div className="border-t border-gray-300 w-full max-w-4xl mx-auto mb-12"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* For Schools & Teachers */}
            <div className="text-center">
              <div className="w-12 h-12 bg-pink-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Schools & Teachers</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-pink-600" />
                    <h4 className="font-normal text-gray-900">Instant Communication</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Send announcements, updates, and important information to entire school community instantly.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-pink-600" />
                    <h4 className="font-normal text-gray-900">Delivery Tracking</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Track message delivery, read receipts, and engagement rates for all communications.</p>
                </div>
              </div>
            </div>

            {/* For Parents */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Parents</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">Stay Informed</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Receive timely updates about their child's education, school events, and important announcements.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">Easy Communication</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Communicate directly with teachers and school administration through their preferred channels.</p>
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
                    <h4 className="font-normal text-gray-900">Never Miss Updates</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Receive important announcements, schedule changes, and academic updates directly on their devices.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-normal text-gray-900">Interactive Learning</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Participate in discussions, receive homework notifications, and stay connected with classmates.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless School Communication */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">Seamless School Communication</h2>
              
              <div className="space-y-6">
                {benefitsForAll[0].features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-5 w-5 text-pink-600" />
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
              <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl p-8 text-center">
                <div className="w-64 h-96 bg-white rounded-3xl shadow-xl mx-auto flex items-center justify-center border-8 border-gray-800">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Smartphone className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-gray-600 text-sm">Communication App</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-pink-200 rounded-lg flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-pink-600" />
                </div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-purple-200 rounded-lg flex items-center justify-center">
                  <Send className="h-6 w-6 text-purple-600" />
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
              <div className="bg-gradient-to-br from-gray-100 to-pink-50 rounded-3xl p-8">
                {/* Laptop Frame */}
                <div className="relative">
                  <div className="w-full h-80 bg-gray-800 rounded-t-2xl p-4">
                    <div className="w-full h-full bg-white rounded-lg shadow-inner flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                          <Monitor className="h-8 w-8 text-white" />
                        </div>
                        <p className="text-gray-600 text-sm">Communication Dashboard</p>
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
              <h2 className="text-3xl font-medium text-gray-900 mb-8">How Communication Management Works</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="h-5 w-5 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Multi-Channel Delivery</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Send messages simultaneously across SMS, WhatsApp, Email, and push notifications for maximum reach.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Cloud className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Cloud-Based Platform</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Reliable cloud infrastructure ensures 99% uptime and instant message delivery worldwide.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Delivery Analytics</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Track delivery rates, read receipts, and engagement metrics with detailed reporting and analytics.</p>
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
              Common questions about communication management systems
            </p>
          </div>
          
          <FAQAccordion items={faqData} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Transform School Communication?</h2>
          <p className="text-xl mb-8 text-pink-100">
            Join hundreds of schools using UniERP® for seamless, reliable, and effective communication.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-pink-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-pink-600 px-8 py-3 rounded-lg font-semibold">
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
                <div className="w-8 h-8 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Advanced communication management system for seamless school-parent-student connectivity.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Communication Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Multi-Channel Messaging</li>
                <li>Emergency Alerts</li>
                <li>Automated Notifications</li>
                <li>Two-Way Communication</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Benefits</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Instant Delivery</li>
                <li>99% Uptime</li>
                <li>Multi-Language Support</li>
                <li>Delivery Tracking</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Platform Setup</li>
                <li>Message Templates</li>
                <li>24/7 Support</li>
                <li>Integration Help</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
