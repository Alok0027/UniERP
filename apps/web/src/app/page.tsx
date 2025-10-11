import Link from 'next/link'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { Users, GraduationCap, UserCheck, Heart, BookOpen, Shield, Brain, BarChart3 } from 'lucide-react'

export default function Home() {
  const portals = [
    {
      title: 'Admin Portal',
      description: 'Complete administrative control and management',
      icon: Shield,
      href: 'http://localhost:3003',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      features: ['Student Management', 'Faculty Management', 'Academic Planning', 'Financial Oversight']
    },
    {
      title: 'Student Portal',
      description: 'Student services and academic resources',
      icon: GraduationCap,
      href: 'http://localhost:3001',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      features: ['Attendance Tracking', 'Fee Payment', 'Results & Grades', 'Library Services']
    },
    {
      title: 'Faculty Portal',
      description: 'Teaching tools and academic management',
      icon: UserCheck,
      href: 'http://localhost:3002',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      features: ['Timetable Management', 'Attendance Marking', 'Grade Entry', 'Student Analytics']
    },
    {
      title: 'Parent Portal',
      description: 'Monitor your child\'s academic progress',
      icon: Heart,
      href: 'http://localhost:3004',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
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
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">UniERP</h1>
            </div>
            <nav className="flex space-x-6">
              <Link href="#features" className="text-gray-600 hover:text-gray-900">Features</Link>
              <Link href="#portals" className="text-gray-600 hover:text-gray-900">Portals</Link>
              <Link href="#about" className="text-gray-600 hover:text-gray-900">About</Link>
              <Button variant="outline">Login</Button>
            </nav>
          </div>
        </div>
      </header>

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

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">20+</div>
              <div className="text-blue-100">Comprehensive Modules</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5</div>
              <div className="text-blue-100">Dedicated Portals</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-blue-100">Compliance Ready</div>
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
                <li><Link href="http://localhost:3003" className="hover:text-white">Admin Portal</Link></li>
                <li><Link href="http://localhost:3001" className="hover:text-white">Student Portal</Link></li>
                <li><Link href="http://localhost:3002" className="hover:text-white">Faculty Portal</Link></li>
                <li><Link href="http://localhost:3004" className="hover:text-white">Parent Portal</Link></li>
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
