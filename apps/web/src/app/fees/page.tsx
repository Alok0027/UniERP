'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  Smartphone, FileText, BarChart3, Clock, CreditCard, Shield, 
  CheckCircle, Star, Users, Building, ArrowRight, GraduationCap,
  Zap, Cloud, Monitor, Bell, Receipt, Calculator
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'
import { FAQAccordion } from '../../components/faq-accordion'

export default function FeesPage() {
  const whyChooseStats = [
    { icon: Star, number: '4.5+', label: 'Average Ratings for Mobile Apps' },
    { icon: Building, number: '100+', label: 'Registered Schools' },
    { icon: Users, number: '50,000+', label: 'Active Users' }
  ]

  const featuresList = [
    {
      icon: Smartphone,
      title: 'Online Payments Anytime, Anywhere',
      description: 'Parents can pay anytime through mobile apps or web portals with UPI, cards, wallets, and net banking.'
    },
    {
      icon: Receipt,
      title: 'Instant Receipt Generation',
      description: 'Receipts are auto-generated instantly and shared with both parents and school records in real time.'
    },
    {
      icon: BarChart3,
      title: 'Centralized Fee Tracking',
      description: 'Manage tuition, transport, uniforms, books, hostel, canteen, and event fees in one dashboard.'
    },
    {
      icon: Clock,
      title: 'Automated Late Fee Calculation',
      description: 'Automatically apply late fees as per school policies, eliminating manual effort and errors.'
    },
    {
      icon: Shield,
      title: 'Secure & Transparent Payments',
      description: 'All transactions are processed via secure gateways with full compliance and 100% transparency.'
    }
  ]

  const flowSteps = [
    { title: 'Fee Structure Configuration', color: 'bg-purple-100 border-purple-300' },
    { title: 'Payment Gateway Integration', color: 'bg-pink-100 border-pink-300' },
    { title: 'Scholarship and Fee Concession', color: 'bg-red-100 border-red-300' },
    { title: 'Invoices and Receipts', color: 'bg-orange-100 border-orange-300' },
    { title: 'Notification Management', color: 'bg-yellow-100 border-yellow-300' }
  ]

  const benefitsForAll = [
    {
      title: 'Fee Tracking Made Easy',
      features: [
        {
          icon: Smartphone,
          title: 'Pay from Anywhere',
          description: 'School Fee, Transport Fee, Uniform Fee, Books Fee, Hostel, Canteen and Other Fees'
        },
        {
          icon: Clock,
          title: 'Real-Time Updates',
          description: 'Payment confirmations, receipts, and reminders are instantly available on mobile.'
        }
      ]
    }
  ]

  const howItWorks = [
    {
      icon: Zap,
      title: 'Seamless Integration',
      description: 'Works smoothly with your school ERP, accounting, and reporting systems.'
    },
    {
      icon: Cloud,
      title: 'Cloud-Based',
      description: 'All transactions stored securely in the cloud for easy access.'
    },
    {
      icon: Monitor,
      title: 'Powerful Dashboard',
      description: 'Admins can view pending, collected, and upcoming payments in a single dashboard.'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Number #1 Online Fees Management System for Schools & Colleges
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto">
            Managing fees should not be a stressful job. Offline fee collection creates queues, 
            errors, delays, and risks. Digital fee management ensures accuracy, transparency, and 
            convenience for everyone.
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
              <h2 className="text-3xl font-medium text-gray-900 mb-6">Why Schools Need Online Fee Collection</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Manual fee collection creates long queues, errors in receipts, delays in tracking pending payments, and 
                even risks in cash handling. Digital fee collection solves these issues by automating the entire process.
              </p>
            </div>

            {/* Right Side - Why Choose */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-medium text-gray-900 mb-6">Why choose UniERP®</h3>
              <p className="text-gray-600 mb-6">
                UniERP® is the most popular ERP software for Schools in India.
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-6">
                {whyChooseStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-6 w-6 text-blue-600 mr-2" />
                      <span className="text-2xl font-medium text-gray-900">{stat.number}</span>
                    </div>
                    <p className="text-xs text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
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
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - Flow Visualization */}
            <div className="relative">
              <div className="space-y-6">
                {flowSteps.map((step, index) => (
                  <div key={index} className="relative">
                    <div className={`${step.color} rounded-full p-6 border-2 text-center`}>
                      <div className="w-16 h-16 bg-white rounded-full mx-auto mb-3 flex items-center justify-center">
                        <Calculator className="h-8 w-8 text-gray-700" />
                      </div>
                      <h4 className="font-semibold text-gray-900 text-sm">{step.title}</h4>
                    </div>
                    {index < flowSteps.length - 1 && (
                      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-6 bg-gradient-to-b from-purple-300 to-pink-300"></div>
                    )}
                  </div>
                ))}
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
              Benefits of Top Digital Fees Management Software for Schools, Parents & Students
            </h2>
            <div className="border-t border-gray-300 w-full max-w-4xl mx-auto mb-12"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* For Schools & Colleges */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Schools & Colleges</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">For Schools & Colleges</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Faster collection, better transparency, and zero errors in financial records.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">Centralized Fee Tracking</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Track tuition, transport, hostel, uniform, and other fees in a single dashboard without juggling spreadsheets.</p>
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
                    <h4 className="font-normal text-gray-900">For Parents</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Pay from anywhere with instant receipts, multiple payment options, and reminders.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-normal text-gray-900">Reduced Administrative Burden</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Eliminate manual data entry and receipt management, allowing staff to focus on more impactful work.</p>
                </div>
              </div>
            </div>

            {/* For Students */}
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Students</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-purple-600" />
                    <h4 className="font-normal text-gray-900">For Students</h4>
                  </div>
                  <p className="text-gray-600 text-sm">No disruptions in learning due to late or unrecorded payments.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-purple-600" />
                    <h4 className="font-normal text-gray-900">Secure & Transparent Transactions</h4>
                  </div>
                  <p className="text-gray-600 text-sm">All payments are routed through secure gateways with auto-generated receipts for complete transparency.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Tracking Made Easy */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">Fee Tracking Made Easy</h2>
              
              <div className="space-y-6">
                {benefitsForAll[0].features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-5 w-5 text-blue-600" />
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
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 text-center">
                <div className="w-64 h-96 bg-white rounded-3xl shadow-xl mx-auto flex items-center justify-center border-8 border-gray-800">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Smartphone className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-gray-600 text-sm">Mobile Fee Payment App</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-purple-200 rounded-lg flex items-center justify-center">
                  <Receipt className="h-6 w-6 text-purple-600" />
                </div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-pink-200 rounded-lg flex items-center justify-center">
                  <CreditCard className="h-6 w-6 text-pink-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Online Fee Management Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Laptop Mockup */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-100 to-blue-50 rounded-3xl p-8">
                {/* Laptop Frame */}
                <div className="relative">
                  <div className="w-full h-80 bg-gray-800 rounded-t-2xl p-4">
                    <div className="w-full h-full bg-white rounded-lg shadow-inner flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                          <Monitor className="h-8 w-8 text-white" />
                        </div>
                        <p className="text-gray-600 text-sm">Fee Management Dashboard</p>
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
              <h2 className="text-3xl font-medium text-gray-900 mb-8">How Online Fee Management Works</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Seamless Integration</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Works smoothly with your school ERP, accounting, and reporting systems.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Cloud className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Cloud-Based</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">All transactions stored securely in the cloud for easy access.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Powerful Dashboard</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Admins can view pending, collected, and upcoming payments in a single dashboard.</p>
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
              Common questions about our online fees management system
            </p>
          </div>
          
          <FAQAccordion
            items={[
              {
                question: 'How secure are online fee payments?',
                answer:
                  'All transactions are processed through bank-grade secure payment gateways with 256-bit SSL encryption. We comply with PCI DSS standards and never store sensitive payment information on our servers.'
              },
              {
                question: 'What payment methods are supported?',
                answer:
                  'We support all major payment methods including UPI, Net Banking, Credit/Debit Cards, Digital Wallets (Paytm, PhonePe, Google Pay), and NEFT/RTGS transfers.'
              },
              {
                question: 'Can parents get instant receipts?',
                answer:
                  'Yes! Receipts are auto-generated instantly after successful payment and sent via SMS, Email, and WhatsApp to both parents and school administrators in real-time.'
              },
              {
                question: 'How does late fee calculation work?',
                answer:
                  "The system automatically calculates late fees based on your school's policies. You can set custom rules for different fee types, grace periods, and penalty amounts."
              },
              {
                question: 'Is there a mobile app for fee payments?',
                answer:
                  'Yes, we provide dedicated mobile apps for Android and iOS. Parents can pay fees, view payment history, download receipts, and get notifications on their mobile devices.'
              },
              {
                question: 'Can we track pending fees?',
                answer:
                  'Absolutely! The dashboard provides real-time tracking of all pending, overdue, and collected fees. You can send automated reminders and generate detailed reports by class, student, or fee type.'
              },
              {
                question: 'What happens if a payment fails?',
                answer:
                  'Failed payments are automatically retried and parents are notified immediately. The system maintains a log of all failed transactions and provides options for manual reconciliation.'
              },
              {
                question: 'Can we offer fee discounts or scholarships?',
                answer:
                  'Yes, the system supports flexible discount management, scholarship applications, fee concessions, and installment plans. All adjustments are automatically reflected in the fee structure.'
              }
            ]}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Digitize Your Fee Management?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join hundreds of schools using UniERP® for seamless, transparent, and efficient fee collection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold">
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
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                India's #1 online fees management system for schools and colleges.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Fee Management</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Online Payments</li>
                <li>Receipt Generation</li>
                <li>Late Fee Calculation</li>
                <li>Fee Tracking</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Mobile Apps</li>
                <li>Secure Payments</li>
                <li>Real-time Updates</li>
                <li>Dashboard Reports</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>24/7 WhatsApp Support</li>
                <li>Training & Setup</li>
                <li>Technical Help</li>
                <li>User Guides</li>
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
