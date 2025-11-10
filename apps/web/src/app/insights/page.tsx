'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  BarChart3, TrendingUp, PieChart, LineChart, Download, Share2, 
  CheckCircle, Star, Building, ArrowRight, GraduationCap,
  Zap, Cloud, Monitor, Brain, FileText, Calendar
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'
import { FAQAccordion } from '../../components/faq-accordion'

export default function InsightsPage() {
  const whyChooseStats = [
    { icon: Star, number: '50+', label: 'Report Types' },
    { icon: Building, number: '300+', label: 'Schools Using' },
    { icon: BarChart3, number: '1M+', label: 'Reports Generated' }
  ]

  const featuresList = [
    {
      icon: BarChart3,
      title: 'Advanced Analytics Dashboard',
      description: 'Comprehensive visual dashboards with charts, graphs, and KPIs for data-driven decision making.'
    },
    {
      icon: TrendingUp,
      title: 'Performance Tracking',
      description: 'Track student performance, teacher effectiveness, and institutional growth with trend analysis.'
    },
    {
      icon: Brain,
      title: 'AI-Powered Insights',
      description: 'Machine learning algorithms provide predictive analytics and intelligent recommendations.'
    },
    {
      icon: Download,
      title: 'Custom Report Builder',
      description: 'Create custom reports with drag-and-drop interface and export in multiple formats.'
    },
    {
      icon: Calendar,
      title: 'Automated Reporting',
      description: 'Schedule automated report generation and distribution to stakeholders via email.'
    }
  ]

  const benefitsForAll = [
    {
      title: 'Data-Driven Decision Making',
      features: [
        {
          icon: PieChart,
          title: 'Visual Analytics',
          description: 'Transform complex data into easy-to-understand charts, graphs, and visual representations.'
        },
        {
          icon: FileText,
          title: 'Comprehensive Reports',
          description: 'Generate detailed reports on academics, finance, attendance, and operational metrics.'
        }
      ]
    }
  ]

  const faqData = [
    {
      question: "What types of reports can be generated?",
      answer: "Our system generates 50+ types of reports including academic performance, attendance analysis, financial reports, teacher performance, student progress, fee collection, and custom analytical reports."
    },
    {
      question: "Can reports be customized for different stakeholders?",
      answer: "Yes! Create role-based reports for principals, teachers, parents, and board members with relevant data and appropriate access levels for each stakeholder group."
    },
    {
      question: "How does AI-powered analytics work?",
      answer: "Our AI algorithms analyze historical data to identify patterns, predict trends, flag at-risk students, and provide actionable insights for improving educational outcomes."
    },
    {
      question: "Can reports be scheduled and automated?",
      answer: "Absolutely! Set up automated report generation on daily, weekly, monthly, or custom schedules with automatic email distribution to relevant stakeholders."
    },
    {
      question: "What export formats are supported?",
      answer: "Reports can be exported in PDF, Excel, CSV, PowerPoint, and image formats. You can also share reports directly via email or generate shareable links."
    },
    {
      question: "How real-time is the data in reports?",
      answer: "All reports reflect real-time data with automatic updates. You can view live dashboards or generate reports with the most current information available."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Advanced Insightful Reports & Analytics System
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto">
            Turn scattered school data into meaningful insights with automated reports for better decision-making. 
            AI-powered analytics and comprehensive dashboards for educational excellence.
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
              <h2 className="text-3xl font-medium text-gray-900 mb-6">Why Schools Need Advanced Analytics</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Data-driven decision making is crucial for educational success. Traditional reporting methods are 
                time-consuming and lack insights. Advanced analytics transform raw data into actionable insights, 
                helping schools improve student outcomes, optimize resources, and enhance operational efficiency.
              </p>
            </div>

            {/* Right Side - Why Choose */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-medium text-gray-900 mb-6">Why choose UniERP® Analytics</h3>
              <p className="text-gray-600 mb-6">
                Most comprehensive analytics and reporting solution for educational institutions.
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-6">
                {whyChooseStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-6 w-6 text-indigo-600 mr-2" />
                      <span className="text-2xl font-medium text-gray-900">{stat.number}</span>
                    </div>
                    <p className="text-xs text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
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
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - Analytics Visualization */}
            <div className="relative">
              <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl p-8 text-center">
                <div className="w-full h-80 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <BarChart3 className="h-16 w-16 text-white" />
                    </div>
                    <p className="text-gray-600">Analytics Dashboard</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-indigo-600" />
                    <div>
                      <div className="text-xs text-gray-500">Growth</div>
                      <div className="font-medium text-indigo-600">+15%</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <PieChart className="h-6 w-6 text-purple-600" />
                    <div>
                      <div className="text-xs text-gray-500">Reports</div>
                      <div className="font-medium text-purple-600">Live</div>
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
              Benefits of Advanced Analytics Software for Schools, Teachers & Administrators
            </h2>
            <div className="border-t border-gray-300 w-full max-w-4xl mx-auto mb-12"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* For Schools & Administrators */}
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Schools & Administrators</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-indigo-600" />
                    <h4 className="font-normal text-gray-900">Strategic Decision Making</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Make informed decisions based on comprehensive data analysis and predictive insights.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-indigo-600" />
                    <h4 className="font-normal text-gray-900">Performance Monitoring</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Track institutional performance, identify trends, and measure progress against goals.</p>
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
                    <h4 className="font-normal text-gray-900">Student Progress Insights</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Identify struggling students early and track individual progress with detailed analytics.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">Teaching Effectiveness</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Analyze teaching methods effectiveness and get recommendations for improvement.</p>
                </div>
              </div>
            </div>

            {/* For Students & Parents */}
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Students & Parents</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-normal text-gray-900">Personalized Learning</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Receive personalized learning recommendations based on individual performance analytics.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-normal text-gray-900">Progress Transparency</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Access detailed progress reports and performance trends for better academic planning.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data-Driven Decision Making */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">Data-Driven Decision Making</h2>
              
              <div className="space-y-6">
                {benefitsForAll[0].features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-5 w-5 text-indigo-600" />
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
              <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl p-8 text-center">
                <div className="w-64 h-96 bg-white rounded-3xl shadow-xl mx-auto flex items-center justify-center border-8 border-gray-800">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <LineChart className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-gray-600 text-sm">Analytics Mobile App</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-indigo-200 rounded-lg flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-indigo-600" />
                </div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-purple-200 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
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
              <div className="bg-gradient-to-br from-gray-100 to-indigo-50 rounded-3xl p-8">
                {/* Laptop Frame */}
                <div className="relative">
                  <div className="w-full h-80 bg-gray-800 rounded-t-2xl p-4">
                    <div className="w-full h-full bg-white rounded-lg shadow-inner flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                          <Monitor className="h-8 w-8 text-white" />
                        </div>
                        <p className="text-gray-600 text-sm">Analytics Dashboard</p>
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
              <h2 className="text-3xl font-medium text-gray-900 mb-8">How Advanced Analytics Works</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Brain className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered Analysis</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Machine learning algorithms analyze patterns and provide predictive insights for better outcomes.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Cloud className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-Time Processing</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Data is processed in real-time with instant updates to dashboards and reports.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Share2 className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Automated Distribution</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Reports are automatically generated and distributed to stakeholders on schedule.</p>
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
              Common questions about analytics and reporting systems
            </p>
          </div>
          
          <FAQAccordion items={faqData} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Transform Data into Insights?</h2>
          <p className="text-xl mb-8 text-indigo-100">
            Join hundreds of schools using UniERP® for advanced analytics and data-driven decision making.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-indigo-600 px-8 py-3 rounded-lg font-semibold">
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
                <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Advanced analytics and reporting system for data-driven educational excellence.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Analytics Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Advanced Dashboards</li>
                <li>AI-Powered Insights</li>
                <li>Custom Reports</li>
                <li>Automated Distribution</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Benefits</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Data-Driven Decisions</li>
                <li>Performance Tracking</li>
                <li>Predictive Analytics</li>
                <li>Real-Time Insights</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Dashboard Setup</li>
                <li>Report Training</li>
                <li>24/7 Support</li>
                <li>Custom Analytics</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
