'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  Users, DollarSign, Calendar, FileText, Calculator, Shield, 
  CheckCircle, Star, Building, ArrowRight, GraduationCap,
  Zap, Cloud, Monitor, Clock, UserCheck, CreditCard
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'
import { FAQAccordion } from '../../components/faq-accordion'

export default function PayrollPage() {
  const whyChooseStats = [
    { icon: Star, number: '100%', label: 'Compliance Rate' },
    { icon: Building, number: '200+', label: 'Schools Using' },
    { icon: Users, number: '25K+', label: 'Employees Managed' }
  ]

  const featuresList = [
    {
      icon: Calculator,
      title: 'Automated Payroll Processing',
      description: 'Intelligent payroll calculation with tax deductions, allowances, and compliance with labor laws.'
    },
    {
      icon: UserCheck,
      title: 'Employee Self-Service Portal',
      description: 'Employees can view payslips, apply for leaves, update personal information, and access HR documents.'
    },
    {
      icon: Calendar,
      title: 'Leave Management System',
      description: 'Comprehensive leave tracking with approval workflows, leave balance management, and calendar integration.'
    },
    {
      icon: FileText,
      title: 'Document Management',
      description: 'Digital storage of employee documents, contracts, certificates, and performance records.'
    },
    {
      icon: Shield,
      title: 'Compliance & Reporting',
      description: 'Automated compliance with labor laws, tax regulations, and statutory reporting requirements.'
    }
  ]

  const benefitsForAll = [
    {
      title: 'Complete HR & Payroll Solution',
      features: [
        {
          icon: DollarSign,
          title: 'Payroll Automation',
          description: 'Automate salary calculations, tax deductions, and statutory compliance with error-free processing.'
        },
        {
          icon: Clock,
          title: 'Time & Attendance',
          description: 'Integrated time tracking with biometric systems for accurate attendance and overtime calculations.'
        }
      ]
    }
  ]

  const faqData = [
    {
      question: "How does automated payroll calculation work?",
      answer: "Our system automatically calculates salaries based on attendance, overtime, allowances, and deductions. It handles tax calculations, PF, ESI, and other statutory deductions according to current regulations."
    },
    {
      question: "Is the system compliant with Indian labor laws?",
      answer: "Yes! The system is fully compliant with Indian labor laws including PF Act, ESI Act, Bonus Act, and Income Tax regulations. It automatically updates with regulatory changes."
    },
    {
      question: "Can employees access their payslips online?",
      answer: "Absolutely! Employees have access to a self-service portal where they can view and download payslips, tax statements, leave balances, and update personal information."
    },
    {
      question: "How is leave management handled?",
      answer: "The system tracks all types of leaves (casual, sick, earned) with approval workflows. Managers can approve/reject leaves, and the system automatically updates leave balances and payroll."
    },
    {
      question: "What reports are available for HR management?",
      answer: "Generate comprehensive reports including payroll summaries, attendance reports, leave analysis, tax statements, statutory compliance reports, and employee performance metrics."
    },
    {
      question: "How secure is employee data?",
      answer: "All employee data is encrypted and stored securely with role-based access controls. The system complies with data protection regulations and maintains audit trails for all activities."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-red-50 via-white to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Complete Employee & Payroll Management System
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto">
            A complete HR & Payroll solution for schools that automates staff management, attendance, 
            payroll, and compliance. Streamline your human resource operations with intelligent automation.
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
              <h2 className="text-3xl font-medium text-gray-900 mb-6">Why Schools Need Automated HR & Payroll</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Manual HR and payroll processes are time-consuming, error-prone, and difficult to manage for 
                growing educational institutions. Automated systems ensure accuracy, compliance, and efficiency 
                while reducing administrative burden and improving employee satisfaction.
              </p>
            </div>

            {/* Right Side - Why Choose */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-medium text-gray-900 mb-6">Why choose UniERP® HR & Payroll</h3>
              <p className="text-gray-600 mb-6">
                Most comprehensive HR and payroll solution for educational institutions.
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-6">
                {whyChooseStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-6 w-6 text-red-600 mr-2" />
                      <span className="text-2xl font-medium text-gray-900">{stat.number}</span>
                    </div>
                    <p className="text-xs text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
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
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - HR System Visualization */}
            <div className="relative">
              <div className="bg-gradient-to-br from-red-100 to-pink-100 rounded-3xl p-8 text-center">
                <div className="w-full h-80 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <Users className="h-16 w-16 text-white" />
                    </div>
                    <p className="text-gray-600">HR Management System</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-6 w-6 text-red-600" />
                    <div>
                      <div className="text-xs text-gray-500">Payroll</div>
                      <div className="font-medium text-red-600">Active</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-6 w-6 text-green-600" />
                    <div>
                      <div className="text-xs text-gray-500">Leaves</div>
                      <div className="font-medium text-green-600">Approved</div>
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
              Benefits of HR & Payroll Management Software for Schools, HR Teams & Employees
            </h2>
            <div className="border-t border-gray-300 w-full max-w-4xl mx-auto mb-12"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* For Schools & HR Teams */}
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Schools & HR Teams</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-red-600" />
                    <h4 className="font-normal text-gray-900">Automated Compliance</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Ensure 100% compliance with labor laws, tax regulations, and statutory requirements automatically.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-red-600" />
                    <h4 className="font-normal text-gray-900">Reduced Administrative Work</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Eliminate manual payroll calculations and paperwork with automated processing and digital workflows.</p>
                </div>
              </div>
            </div>

            {/* For Employees */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Employees</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">Self-Service Portal</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Access payslips, apply for leaves, update information, and view employment details anytime.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">Transparent Payroll</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Clear breakdown of salary components, deductions, and tax calculations with detailed payslips.</p>
                </div>
              </div>
            </div>

            {/* For Management */}
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Management</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-normal text-gray-900">Cost Control</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Better budget planning with detailed payroll analytics and cost tracking across departments.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-normal text-gray-900">Strategic Insights</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Data-driven insights on employee performance, attendance patterns, and HR metrics for better decisions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete HR & Payroll Solution */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">Complete HR & Payroll Solution</h2>
              
              <div className="space-y-6">
                {benefitsForAll[0].features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-5 w-5 text-red-600" />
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
              <div className="bg-gradient-to-br from-red-100 to-pink-100 rounded-3xl p-8 text-center">
                <div className="w-64 h-96 bg-white rounded-3xl shadow-xl mx-auto flex items-center justify-center border-8 border-gray-800">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <CreditCard className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-gray-600 text-sm">Employee Self-Service App</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-red-200 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-red-600" />
                </div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-pink-200 rounded-lg flex items-center justify-center">
                  <FileText className="h-6 w-6 text-pink-600" />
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
              <div className="bg-gradient-to-br from-gray-100 to-red-50 rounded-3xl p-8">
                {/* Laptop Frame */}
                <div className="relative">
                  <div className="w-full h-80 bg-gray-800 rounded-t-2xl p-4">
                    <div className="w-full h-full bg-white rounded-lg shadow-inner flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                          <Monitor className="h-8 w-8 text-white" />
                        </div>
                        <p className="text-gray-600 text-sm">HR Management Dashboard</p>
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
              <h2 className="text-3xl font-medium text-gray-900 mb-8">How HR & Payroll Management Works</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Automated Processing</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Intelligent automation handles payroll calculations, tax deductions, and compliance requirements.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Cloud className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Cloud-Based Security</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">All employee data is securely stored in the cloud with bank-grade encryption and access controls.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Compliance Management</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Automatic updates for regulatory changes and compliance reporting for all statutory requirements.</p>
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
              Common questions about HR and payroll management systems
            </p>
          </div>
          
          <FAQAccordion items={faqData} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Streamline Your HR & Payroll?</h2>
          <p className="text-xl mb-8 text-red-100">
            Join hundreds of schools using UniERP® for efficient, compliant, and automated HR management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600 px-8 py-3 rounded-lg font-semibold">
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
                <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-pink-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Complete HR and payroll management system for educational institutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">HR Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Automated Payroll</li>
                <li>Leave Management</li>
                <li>Employee Self-Service</li>
                <li>Compliance Management</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Benefits</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>100% Compliance</li>
                <li>Reduced Admin Work</li>
                <li>Employee Satisfaction</li>
                <li>Cost Control</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>System Setup</li>
                <li>Payroll Training</li>
                <li>24/7 Support</li>
                <li>Compliance Updates</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
