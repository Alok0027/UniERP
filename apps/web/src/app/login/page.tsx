import Link from 'next/link'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { Users, GraduationCap, UserCheck, Heart, Shield, ArrowRight } from 'lucide-react'

export default function LoginPage() {
  const portals = [
    {
      title: 'Admin Portal',
      description: 'Complete administrative control and management',
      icon: Shield,
      href: '/admin-portal/auth/signin',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200 hover:border-purple-300',
      features: ['Student Management', 'Faculty Management', 'Academic Planning', 'Financial Oversight'],
      credentials: { username: 'admin', password: 'admin123' }
    },
    {
      title: 'Faculty Portal',
      description: 'Teaching staff access for academic management',
      icon: UserCheck,
      href: '/faculty-portal/auth/signin',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200 hover:border-blue-300',
      features: ['Timetable Management', 'Attendance Marking', 'Grade Entry', 'Student Analytics'],
      credentials: { username: 'faculty', password: 'faculty123' }
    },
    {
      title: 'Student Portal',
      description: 'Student services and academic resources',
      icon: GraduationCap,
      href: '/student-portal/auth/signin',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200 hover:border-green-300',
      features: ['Attendance Tracking', 'Fee Payment', 'Results & Grades', 'Library Services'],
      credentials: { username: 'student', password: 'student123' }
    },
    {
      title: 'Parent Portal',
      description: 'Monitor your child\'s academic progress',
      icon: Heart,
      href: '/parent-portal/auth/signin',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200 hover:border-orange-300',
      features: ['Academic Progress', 'Attendance Reports', 'Fee Status', 'Communication'],
      credentials: { username: 'parent', password: 'parent123' }
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-medium text-gray-900">UniERP</span>
            </Link>
            <nav className="flex space-x-6">
              <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">Home</Link>
              <Link href="/#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</Link>
              <Link href="/#portals" className="text-gray-600 hover:text-blue-600 transition-colors">Portals</Link>
              <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">About</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-medium text-gray-900 mb-6">
            Choose Your <span className="text-blue-600">Portal</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Access your dedicated portal with role-based features and functionality. 
            Each portal is designed specifically for your needs and responsibilities.
          </p>
        </div>
      </section>

      {/* Portals Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 max-w-6xl mx-auto">
            {portals.map((portal, index) => (
              <Card key={index} className={`hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-2 ${portal.borderColor}`}>
                <CardHeader className="text-center pb-4">
                  <div className={`w-20 h-20 ${portal.bgColor} rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <portal.icon className={`h-10 w-10 ${portal.color}`} />
                  </div>
                  <CardTitle className="text-2xl mb-2">{portal.title}</CardTitle>
                  <CardDescription className="text-base">{portal.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  {/* Features List */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {portal.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-center">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Demo Credentials */}
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm">Demo Credentials:</h4>
                    <div className="space-y-1 text-xs text-gray-600">
                      <div className="flex justify-between">
                        <span>Username:</span>
                        <code className="bg-white px-2 py-1 rounded border">{portal.credentials.username}</code>
                      </div>
                      <div className="flex justify-between">
                        <span>Password:</span>
                        <code className="bg-white px-2 py-1 rounded border">{portal.credentials.password}</code>
                      </div>
                    </div>
                  </div>

                  {/* Login Button */}
                  <Link href={portal.href} className="block">
                    <Button className="w-full text-base py-3" size="lg">
                      Access {portal.title}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Demo System Information</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              This is a fully functional demo of the UniERP system. You can explore all features 
              and functionality using the provided demo credentials.
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="text-center">
              <CardContent className="p-6">
                <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Secure Demo</h3>
                <p className="text-gray-600 text-sm">
                  All demo data is safe and isolated. Your interactions won't affect other users.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Full Features</h3>
                <p className="text-gray-600 text-sm">
                  Experience all 24 ERP components across 6 major modules with realistic data.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <GraduationCap className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Educational Focus</h3>
                <p className="text-gray-600 text-sm">
                  Designed specifically for Indian educational institutions and workflows.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Quick Access</h2>
          <p className="text-xl text-blue-100 mb-8">
            Jump directly to any portal or explore the system overview
          </p>
          <div className="flex justify-center space-x-4 flex-wrap gap-4">
            <Link href="/admin-portal/auth/signin">
              <Button variant="secondary" size="lg" className="px-6">
                Admin Login
              </Button>
            </Link>
            <Link href="/faculty-portal/auth/signin">
              <Button variant="secondary" size="lg" className="px-6">
                Faculty Login
              </Button>
            </Link>
            <Link href="/student-portal/auth/signin">
              <Button variant="secondary" size="lg" className="px-6">
                Student Login
              </Button>
            </Link>
            <Link href="/parent-portal/auth/signin">
              <Button variant="secondary" size="lg" className="px-6">
                Parent Login
              </Button>
            </Link>
          </div>
          <div className="mt-8">
            <Link href="/">
              <Button variant="outline" size="lg" className="px-8 text-white border-white hover:bg-white hover:text-blue-600">
                Back to Home
              </Button>
            </Link>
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
                <span className="text-lg font-medium">UniERP</span>
              </div>
              <p className="text-gray-400 text-sm">
                Complete ERP solution for educational institutions in India.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Login</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/admin-portal/auth/signin" className="hover:text-white">Admin Portal</Link></li>
                <li><Link href="/faculty-portal/auth/signin" className="hover:text-white">Faculty Portal</Link></li>
                <li><Link href="/student-portal/auth/signin" className="hover:text-white">Student Portal</Link></li>
                <li><Link href="/parent-portal/auth/signin" className="hover:text-white">Parent Portal</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>24 ERP Components</li>
                <li>6 Major Modules</li>
                <li>AI-Powered Features</li>
                <li>Modern UI/UX</li>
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
