'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  FileText, BarChart3, TrendingUp, Award, Download, Share2, 
  CheckCircle, Star, Users, Building, ArrowRight, GraduationCap,
  Zap, Cloud, Monitor, Printer, Mail, Smartphone
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'
import { FAQAccordion } from '../../components/faq-accordion'

export default function ReportsPage() {
  const whyChooseStats = [
    { icon: Star, number: '100%', label: 'Digital Reports' },
    { icon: Building, number: '300+', label: 'Schools Using' },
    { icon: Users, number: '500K+', label: 'Report Cards Generated' }
  ]

  const featuresList = [
    {
      icon: FileText,
      title: 'Customizable Report Cards',
      description: 'Create digital report cards that match your school format with custom templates, grading systems, and layouts.'
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Advanced analytics to track student progress, identify learning gaps, and provide actionable insights.'
    },
    {
      icon: TrendingUp,
      title: 'Progress Tracking',
      description: 'Monitor student improvement over time with detailed progress charts and comparative analysis.'
    },
    {
      icon: Share2,
      title: 'Instant Sharing',
      description: 'Share report cards instantly with parents via email, SMS, WhatsApp, or through the parent portal.'
    },
    {
      icon: Award,
      title: 'Achievement Recognition',
      description: 'Highlight student achievements, awards, and milestones with visual badges and recognition systems.'
    }
  ]

  const benefitsForAll = [
    {
      title: 'Smart Report Generation',
      features: [
        {
          icon: Download,
          title: 'Multiple Formats',
          description: 'Generate reports in PDF, Excel, or custom formats suitable for printing or digital sharing.'
        },
        {
          icon: Mail,
          title: 'Automated Distribution',
          description: 'Automatically send report cards to parents via email with delivery confirmation and read receipts.'
        }
      ]
    }
  ]

  const howItWorks = [
    {
      icon: Zap,
      title: 'Quick Setup',
      description: 'Easy template creation with drag-and-drop interface to match your school\'s report card format.'
    },
    {
      icon: Cloud,
      title: 'Cloud Storage',
      description: 'All report cards are securely stored in the cloud with backup and version control.'
    },
    {
      icon: Monitor,
      title: 'Real-time Updates',
      description: 'Teachers can update grades and comments in real-time, instantly reflecting in report cards.'
    }
  ]

  const faqData = [
    {
      question: "Can we customize the report card format?",
      answer: "Yes! Our system offers complete customization including school logo, colors, grading scales, subject layouts, and comment sections to match your existing format."
    },
    {
      question: "How do parents receive report cards?",
      answer: "Report cards are automatically sent to parents via email, SMS, and WhatsApp. Parents can also access them anytime through the parent portal or mobile app."
    },
    {
      question: "Can we track student progress over time?",
      answer: "Absolutely! The system maintains complete academic history with progress charts, trend analysis, and comparative reports across terms and academic years."
    },
    {
      question: "Is bulk report generation possible?",
      answer: "Yes, you can generate report cards for entire classes, grades, or the whole school with a single click. The system processes them in the background."
    },
    {
      question: "Can teachers add comments and remarks?",
      answer: "Teachers can add personalized comments, subject-wise remarks, and behavioral observations. The system also suggests AI-powered comments based on performance."
    },
    {
      question: "Are report cards secure and tamper-proof?",
      answer: "All report cards are digitally signed and encrypted. Any unauthorized changes are tracked, and parents receive authentic copies directly from the system."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-purple-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Digital Progress Report Card Management System
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto">
            Transform traditional report cards into smart, digital, and customizable progress reports. 
            Save teacher time, provide clear insights to parents, and track student progress with advanced analytics.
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
              <h2 className="text-3xl font-medium text-gray-900 mb-6">Why Schools Need Digital Report Cards</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Traditional paper-based report cards are time-consuming to create, difficult to distribute, and lack 
                analytical insights. Digital report cards provide instant generation, easy sharing, progress tracking, 
                and detailed analytics for better educational outcomes.
              </p>
            </div>

            {/* Right Side - Why Choose */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-medium text-gray-900 mb-6">Why choose UniERP® Reports</h3>
              <p className="text-gray-600 mb-6">
                Most comprehensive digital report card solution for schools.
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-6">
                {whyChooseStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-6 w-6 text-purple-600 mr-2" />
                      <span className="text-2xl font-medium text-gray-900">{stat.number}</span>
                    </div>
                    <p className="text-xs text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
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
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - Report Card Visualization */}
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl p-8 text-center">
                <div className="w-full h-80 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <FileText className="h-16 w-16 text-white" />
                    </div>
                    <p className="text-gray-600">Digital Report Card</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <Award className="h-6 w-6 text-purple-600" />
                    <div>
                      <div className="text-xs text-gray-500">Grade</div>
                      <div className="font-medium text-purple-600">A+</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                    <div>
                      <div className="text-xs text-gray-500">Progress</div>
                      <div className="font-medium text-green-600">+15%</div>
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
              Benefits of Digital Report Card System
            </h2>
            <div className="border-t border-gray-300 w-full max-w-4xl mx-auto"></div>
          </div>
        </div>
      </section>

      {/* Smart Report Generation */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">Smart Report Generation</h2>
              
              <div className="space-y-6">
                {benefitsForAll[0].features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Generation Process */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8">
                <div className="w-full h-64 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Printer className="h-10 w-10 text-white" />
                    </div>
                    <p className="text-gray-600">Report Generation Engine</p>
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
            <h2 className="text-3xl font-medium text-gray-900 mb-8">How Digital Report Cards Work</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <item.icon className="h-8 w-8 text-purple-600" />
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
              Common questions about digital report card management
            </p>
          </div>
          
          <FAQAccordion items={faqData} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Go Digital with Report Cards?</h2>
          <p className="text-xl mb-8 text-purple-100">
            Join hundreds of schools using UniERP® for smart, efficient, and insightful report card management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3 rounded-lg font-semibold">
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
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Digital report card management system for modern educational institutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Report Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Custom Templates</li>
                <li>Progress Analytics</li>
                <li>Instant Sharing</li>
                <li>Digital Signatures</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Benefits</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Save Teacher Time</li>
                <li>Parent Insights</li>
                <li>Progress Tracking</li>
                <li>Eco-Friendly</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Template Design</li>
                <li>Training & Setup</li>
                <li>24/7 Support</li>
                <li>Data Migration</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
