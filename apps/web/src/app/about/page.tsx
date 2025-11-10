'use client'

import Link from 'next/link'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { Users, GraduationCap, Award, Shield, Brain, BarChart3, CheckCircle, ArrowRight, Star, Building, Globe, Heart } from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'
import { FAQAccordion } from '../../components/faq-accordion'

export default function AboutPage() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Intelligence',
      description: 'Advanced AI capabilities for exam proctoring, auto-grading, and predictive analytics'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-grade security with role-based access control and data encryption'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Comprehensive dashboards and reports for data-driven decision making'
    },
    {
      icon: CheckCircle,
      title: 'Compliance Ready',
      description: 'Built-in compliance features for Indian educational regulations and standards'
    }
  ]

  const stats = [
    { number: '6', label: 'Major Modules', description: 'Comprehensive coverage' },
    { number: '24', label: 'Components', description: 'Production-ready features' },
    { number: '4', label: 'User Portals', description: 'Role-based access' },
    { number: '100%', label: 'Cloud Ready', description: 'Modern architecture' }
  ]

  const team = [
    {
      name: 'Educational Technology',
      role: 'Core Focus',
      description: 'Specialized in Indian educational institution requirements'
    },
    {
      name: 'Modern Technology',
      role: 'Tech Stack',
      description: 'Built with Next.js 14, TypeScript, and modern frameworks'
    },
    {
      name: 'User Experience',
      role: 'Design Philosophy',
      description: 'Intuitive interfaces designed for educational workflows'
    }
  ]

  const companyStats = [
    { icon: Star, number: '500+', label: 'Schools Trust Us' },
    { icon: Building, number: '2M+', label: 'Students Served' },
    { icon: Globe, number: '25+', label: 'States Covered' },
    { icon: Heart, number: '99%', label: 'Customer Satisfaction' }
  ]

  const faqData = [
    {
      question: "What makes UniERP different from other school management systems?",
      answer: "UniERP is specifically designed for Indian educational institutions with deep understanding of local requirements, regulations, and workflows. We combine modern technology with AI-powered features and comprehensive modules that cover every aspect of school management."
    },
    {
      question: "Is UniERP suitable for all types of educational institutions?",
      answer: "Yes! UniERP is designed to serve K-12 schools, colleges, universities, coaching institutes, and other educational organizations. Our flexible architecture adapts to different institutional needs and sizes."
    },
    {
      question: "How secure is our data with UniERP?",
      answer: "We implement bank-grade security with 256-bit SSL encryption, role-based access control, regular security audits, and compliance with data protection regulations. Your institutional data is completely secure and private."
    },
    {
      question: "Do you provide training and support?",
      answer: "Absolutely! We provide comprehensive training for administrators, teachers, and staff. Our support team is available 24/7 to help with any questions or issues. We also offer onboarding assistance and regular check-ins."
    },
    {
      question: "Can UniERP integrate with our existing systems?",
      answer: "Yes, UniERP offers robust integration capabilities with existing systems including accounting software, learning management systems, and third-party applications through our API framework."
    },
    {
      question: "What is the implementation timeline?",
      answer: "Implementation typically takes 2-4 weeks depending on your institution's size and requirements. We provide a dedicated implementation team to ensure smooth transition with minimal disruption to your operations."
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
            About <span className="text-blue-600">UniERP®</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            India's leading Educational Resource Planning (ERP) system, designed specifically for Indian 
            educational institutions with deep understanding of academic workflows and modern technology.
          </p>

          {/* Company Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {companyStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-3xl font-medium text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-300 w-full max-w-4xl mx-auto mb-12"></div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              To revolutionize educational administration in India by providing a comprehensive, 
              AI-powered ERP solution that streamlines operations, enhances learning outcomes, 
              and empowers educational institutions to focus on what matters most - education.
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

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium mb-4">System Overview</h2>
            <p className="text-blue-100 text-lg">
              Comprehensive solution built for scale and performance
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-4 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-medium mb-2">{stat.number}</div>
                <div className="text-xl font-semibold mb-1">{stat.label}</div>
                <div className="text-blue-100 text-sm">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Built with Modern Technology</h2>
            <p className="text-lg text-gray-600">
              Leveraging cutting-edge technology stack for performance, security, and scalability
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {team.map((member, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-blue-600 font-normal">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Technology Stack</h2>
            <p className="text-lg text-gray-600">
              Modern, scalable, and maintainable technology choices
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <div className="text-2xl font-medium text-blue-600 mb-2">Next.js 14</div>
              <div className="text-gray-600">React Framework</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <div className="text-2xl font-medium text-blue-600 mb-2">TypeScript</div>
              <div className="text-gray-600">Type Safety</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <div className="text-2xl font-medium text-blue-600 mb-2">Tailwind CSS</div>
              <div className="text-gray-600">Modern Styling</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <div className="text-2xl font-medium text-blue-600 mb-2">Shadcn/ui</div>
              <div className="text-gray-600">Component Library</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">
              Common questions about UniERP® and our services
            </p>
          </div>
          
          <FAQAccordion items={faqData} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Transform Your Institution?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join the future of educational management with UniERP's comprehensive solution
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/login">
              <Button size="lg" variant="secondary" className="px-8">
                Try Demo Now
              </Button>
            </Link>
            <Link href="/#portals">
              <Button size="lg" variant="outline" className="px-8 text-white border-white hover:bg-white hover:text-blue-600">
                Explore Features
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
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/#features" className="hover:text-white">Features</Link></li>
                <li><Link href="/#portals" className="hover:text-white">Portals</Link></li>
                <li><Link href="/about" className="hover:text-white">About</Link></li>
                <li><Link href="/login" className="hover:text-white">Demo</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Portals</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/admin-portal/auth/signin" className="hover:text-white">Admin Portal</Link></li>
                <li><Link href="/faculty-portal/auth/signin" className="hover:text-white">Faculty Portal</Link></li>
                <li><Link href="/student-portal/auth/signin" className="hover:text-white">Student Portal</Link></li>
                <li><Link href="/parent-portal/auth/signin" className="hover:text-white">Parent Portal</Link></li>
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
