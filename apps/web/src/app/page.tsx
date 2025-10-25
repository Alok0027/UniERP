import Link from 'next/link'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Header } from '@college-erp/ui'
import { Users, GraduationCap, UserCheck, Heart, BookOpen, Shield, Brain, BarChart3, FileText, Eye, Award, CreditCard, MessageSquare, Fingerprint, FolderOpen, Zap } from 'lucide-react'

export default function Home() {
  const portals = [
    {
      title: 'Admin Portal',
      description: 'Complete administrative control and management',
      icon: Shield,
      href: '/admin-portal/auth/signin',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      features: ['Student Management', 'Faculty Management', 'Academic Planning', 'Financial Oversight']
    },
    {
      title: 'Faculty Portal',
      description: 'Teaching tools and academic management',
      icon: UserCheck,
      href: '/faculty-portal/auth/signin',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      features: ['Timetable Management', 'Attendance Marking', 'Grade Entry', 'Student Analytics']
    },
    {
      title: 'Student Portal',
      description: 'Student services and academic resources',
      icon: GraduationCap,
      href: '/student-portal/auth/signin',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      features: ['Attendance Tracking', 'Fee Payment', 'Results & Grades', 'Library Services']
    },
    {
      title: 'Parent Portal',
      description: 'Monitor your child\'s academic progress',
      icon: Heart,
      href: '/parent-portal/auth/signin',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      features: ['Academic Progress', 'Attendance Reports', 'Fee Status', 'Communication']
    }
  ]

  const features = [
    {
      title: '20 Comprehensive Modules',
      description: 'Complete ERP solution covering all aspects of educational institution management',
      icon: BookOpen
    },
    {
      title: 'AI-Powered Insights',
      description: 'Advanced analytics and predictive insights for better decision making',
      icon: Brain
    },
    {
      title: 'Real-time Analytics',
      description: 'Live dashboards and reporting for instant visibility into operations',
      icon: BarChart3
    },
    {
      title: 'Multi-Portal Architecture',
      description: 'Dedicated interfaces for different user roles and responsibilities',
      icon: Users
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Beautiful Header */}
      <Header 
        title="UniERP"
        showSearch={true}
        notificationCount={3}
        userName="Guest User"
      >
        <nav className="flex space-x-4">
          <Link href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</Link>
          <Link href="#portals" className="text-gray-600 hover:text-blue-600 transition-colors">Portals</Link>
          <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">About</Link>
          <Link href="/pwa-demo" className="text-gray-600 hover:text-blue-600 transition-colors">PWA Demo</Link>
          <Link href="/login">
            <Button variant="outline" className="ml-2">Login</Button>
          </Link>
        </nav>
      </Header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Complete ERP Solution for
            <span className="text-blue-600"> Educational Institutions</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Streamline your college operations with our comprehensive 20-module ERP system. 
            Built for Indian educational institutions with AI-powered insights and modern technology.
          </p>
          <div className="flex justify-center space-x-4">
            <Button size="lg" className="px-8">
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="px-8">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose UniERP?</h2>
            <p className="text-lg text-gray-600">
              Built specifically for Indian educational institutions with modern technology
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <feature.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portals Section */}
      <section id="portals" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Access Your Portal</h2>
            <p className="text-lg text-gray-600">
              Dedicated interfaces designed for different user roles
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {portals.map((portal, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 ${portal.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <portal.icon className={`h-8 w-8 ${portal.color}`} />
                  </div>
                  <CardTitle className="text-xl">{portal.title}</CardTitle>
                  <CardDescription>{portal.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {portal.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={portal.href} target="_blank">
                    <Button className="w-full">
                      Access Portal
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance & Regulatory Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Compliance & Regulatory Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive regulatory compliance management with automated reporting, 
              audit trails, data privacy controls, and accreditation tracking for Indian educational institutions.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">NAAC/UGC Reports</h3>
              <p className="text-gray-600 text-sm mb-4">
                Automated compliance reporting with progress tracking and regulatory submissions
              </p>
              <div className="flex items-center text-green-600 text-sm font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Production Ready
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Eye className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Audit Trail System</h3>
              <p className="text-gray-600 text-sm mb-4">
                Comprehensive logging and security monitoring with real-time alerts
              </p>
              <div className="flex items-center text-green-600 text-sm font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Production Ready
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Data Privacy Controls</h3>
              <p className="text-gray-600 text-sm mb-4">
                GDPR-compliant data protection with consent management and privacy requests
              </p>
              <div className="flex items-center text-green-600 text-sm font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Production Ready
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Accreditation Tracking</h3>
              <p className="text-gray-600 text-sm mb-4">
                Monitor accreditation status with metrics, benchmarking, and timeline management
              </p>
              <div className="flex items-center text-green-600 text-sm font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Production Ready
              </div>
            </div>
          </div>

          {/* Compliance Features Grid */}
          <div className="grid gap-8 md:grid-cols-2 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Regulatory Compliance</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">NAAC Grade A++ Ready</h4>
                    <p className="text-gray-600 text-sm">Complete Self Study Report automation with 7 criteria tracking</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">UGC Compliance</h4>
                    <p className="text-gray-600 text-sm">Annual reporting and mandatory disclosure automation</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">AICTE & NBA</h4>
                    <p className="text-gray-600 text-sm">Technical education accreditation and outcome-based education</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Security & Privacy</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Complete Audit Trail</h4>
                    <p className="text-gray-600 text-sm">Every action logged with user, timestamp, and IP tracking</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">GDPR Compliance</h4>
                    <p className="text-gray-600 text-sm">Data subject rights, consent management, and privacy controls</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Security Monitoring</h4>
                    <p className="text-gray-600 text-sm">Real-time alerts, threat detection, and incident response</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-white rounded-2xl shadow-xl p-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Experience Complete Compliance Management
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Explore our comprehensive compliance and regulatory management system 
              with real-time dashboards, automated reporting, and industry benchmarking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/admin-portal/compliance">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                  <Shield className="mr-2 h-5 w-5" />
                  Explore Compliance Suite
                </Button>
              </Link>
              <Link href="/admin-portal/modules">
                <Button size="lg" variant="outline" className="px-8 py-3">
                  <Eye className="mr-2 h-5 w-5" />
                  View All Modules
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Components Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Integration Components
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced technical integrations for payment processing, messaging, biometric authentication, 
              document management, and automated report generation.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <CreditCard className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Payment Gateway</h3>
              <p className="text-gray-600 text-sm mb-4">
                Multi-provider payment integration with Razorpay, PayU, PhonePe support and transaction management
              </p>
              <div className="flex items-center text-green-600 text-sm font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Production Ready
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">SMS/Email Service</h3>
              <p className="text-gray-600 text-sm mb-4">
                Bulk messaging system with templates, campaigns, and multi-provider support
              </p>
              <div className="flex items-center text-green-600 text-sm font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Production Ready
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Fingerprint className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Biometric Integration</h3>
              <p className="text-gray-600 text-sm mb-4">
                Hardware interface for fingerprint, face, iris scanners with attendance tracking
              </p>
              <div className="flex items-center text-green-600 text-sm font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Production Ready
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <FolderOpen className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Document Management</h3>
              <p className="text-gray-600 text-sm mb-4">
                File upload, processing system with version control and permission management
              </p>
              <div className="flex items-center text-green-600 text-sm font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Production Ready
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Report Generation</h3>
              <p className="text-gray-600 text-sm mb-4">
                PDF/Excel export functionality with templates and automated scheduling
              </p>
              <div className="flex items-center text-green-600 text-sm font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Production Ready
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-2 border-dashed border-gray-200">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">More Integrations</h3>
              <p className="text-gray-600 text-sm mb-4">
                Additional integrations available in the full system
              </p>
              <div className="flex items-center text-gray-500 text-sm font-medium">
                <div className="w-2 h-2 bg-gray-400 rounded-full mr-2"></div>
                Coming Soon
              </div>
            </div>
          </div>

          {/* Integration Features Grid */}
          <div className="grid gap-8 md:grid-cols-2 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Payment & Financial</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Multi-Gateway Support</h4>
                    <p className="text-gray-600 text-sm">Razorpay, PayU, PhonePe with automatic failover</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Real-time Tracking</h4>
                    <p className="text-gray-600 text-sm">Transaction monitoring with instant notifications</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Analytics Dashboard</h4>
                    <p className="text-gray-600 text-sm">Success rates, volume tracking, settlement monitoring</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Communication & Security</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Bulk Messaging</h4>
                    <p className="text-gray-600 text-sm">SMS/Email campaigns with template management</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Biometric Security</h4>
                    <p className="text-gray-600 text-sm">Multi-modal authentication with device management</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Document Security</h4>
                    <p className="text-gray-600 text-sm">Version control, permissions, and audit trails</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-white rounded-2xl shadow-xl p-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Explore Integration Components
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Experience our comprehensive integration suite with payment processing, 
              messaging services, biometric authentication, and automated reporting.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/admin-portal/modules">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                  <Zap className="mr-2 h-5 w-5" />
                  View Integration Suite
                </Button>
              </Link>
              <Link href="/admin-portal/compliance">
                <Button size="lg" variant="outline" className="px-8 py-3">
                  <Shield className="mr-2 h-5 w-5" />
                  Compliance Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">33+</div>
              <div className="text-blue-100">Production Components</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">8</div>
              <div className="text-blue-100">Major Modules</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-blue-100">Integration Ready</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Support Available</div>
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
                <GraduationCap className="h-6 w-6 text-blue-400 mr-2" />
                <span className="text-lg font-bold">UniERP</span>
              </div>
              <p className="text-gray-400 text-sm">
                Complete ERP solution for educational institutions in India.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Portals</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/admin-portal/auth/signin" className="hover:text-white">Admin Portal</Link></li>
                <li><Link href="/student-portal/auth/signin" className="hover:text-white">Student Portal</Link></li>
                <li><Link href="/faculty-portal/auth/signin" className="hover:text-white">Faculty Portal</Link></li>
                <li><Link href="/parent-portal/auth/signin" className="hover:text-white">Parent Portal</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Student Management</li>
                <li>Academic Planning</li>
                <li>Financial Management</li>
                <li>AI Analytics</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Documentation</li>
                <li>Help Center</li>
                <li>Contact Support</li>
                <li>Training</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 UniERP. All rights reserved. Built for Indian Educational Institutions.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
