'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { Users, GraduationCap, BookOpen, Shield, Brain, BarChart3, CheckCircle, ArrowRight, Star, Award, Smartphone, Globe, Calendar, CreditCard, MessageSquare, FileText, UserCheck, Clock, TrendingUp, XCircle, Quote } from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'

export default function HomePage() {
  const trustedSchools = [
    { name: 'Progressive School', logo: '🏫' },
    { name: 'Nopany Institute of Healthcare Studies', logo: '🏥' },
    { name: 'SD Law College', logo: '⚖️' },
    { name: 'Bijoy Krishna Girls College', logo: '👩‍🎓' },
    { name: 'Nopany Management', logo: '📊' }
  ]

  const keyFeatures = [
    {
      title: 'Attendance Management',
      description: 'Biometric attendance, face detection, real-time parent notifications, and diverse analytical reports',
      image: '📊',
      color: 'bg-blue-50 border-blue-200'
    },
    {
      title: 'Report Card/Grade Sheet',
      description: 'Create graphical report cards in line with school formats, and analyse and compare students\' progress.',
      image: '📈',
      color: 'bg-orange-50 border-orange-200'
    },
    {
      title: 'Admission Management',
      description: 'Online forms and document uploads, Admission status tracking, Notification to parent',
      image: '🎓',
      color: 'bg-green-50 border-green-200'
    }
  ]

  const managementFeatures = [
    {
      title: 'Fees Management',
      description: 'Simplify online payments: set fees, track transactions, and automate reminders effortlessly.',
      image: '💳',
      color: 'bg-purple-50'
    },
    {
      title: 'Parent & Communication',
      description: 'Send circulars and updates instantly, whatsApp, SMS & Email -All in 1 click',
      image: '📱',
      color: 'bg-blue-50'
    }
  ]

  const adminFeatures = [
    {
      icon: Calendar,
      title: 'Simplify Daily School Administration',
      description: 'Handle routine tasks like attendance, fee collection, and report cards faster. Cut down manual work and let staff focus on what matters most—students.',
      color: 'bg-gradient-to-r from-blue-500 to-purple-500'
    },
    {
      icon: BookOpen,
      title: 'Assign and Track Homework Easily',
      description: 'Let teachers share assignments with students in just a few clicks. Parents get instant notifications, and students can submit homework online—keeping everyone on the same page.',
      color: 'bg-gradient-to-r from-orange-500 to-red-500'
    },
    {
      icon: TrendingUp,
      title: 'Use Data to Track and Support Student Progress',
      description: 'Access real-time reports on attendance, academics, and activities. Spot issues early and make informed decisions to help students do better.',
      color: 'bg-gradient-to-r from-green-500 to-teal-500'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left">
              <div className="mb-6">
                <span className="inline-block bg-green-100 text-green-800 text-sm font-normal px-3 py-1 rounded-full mb-4">
                  🏆 Government Of India Recognised, Award Winning
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-medium text-gray-900 mb-6 leading-tight">
                Government Of India Recognised,
                <br />
                Award Winning School Management
                <br />
                Software
              </h1>
              
              <h2 className="text-2xl lg:text-4xl font-medium text-blue-600 mb-6">
                Unified Platform for
                <br />
                <span className="text-blue-500">Streamlined</span>
                <br />
                <span className="text-blue-400">School</span>
              </h2>
              
              <p className="text-lg text-gray-600 mb-8 max-w-xl">
                Manage your school with ease using India's best school ERP – 
                Made for Indian schools. Admission, fees, attendance – all in one 
                place. Try it free!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button className="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-2">
                  <Smartphone className="h-5 w-5" />
                  App Store
                </Button>
                <Button className="bg-green-600 text-white px-6 py-3 rounded-lg flex items-center gap-2">
                  <Smartphone className="h-5 w-5" />
                  Google Play
                </Button>
                <Button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
                  GET STARTED
                </Button>
              </div>
            </div>

            {/* Right Content - Illustration */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 relative overflow-hidden">
                {/* Main illustration placeholder */}
                <div className="w-full h-80 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <GraduationCap className="h-16 w-16 text-white" />
                    </div>
                    <p className="text-gray-600">School Management Dashboard</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-6 w-6 text-blue-600" />
                    <div>
                      <div className="text-xs text-gray-500">Analytics</div>
                      <div className="font-medium text-blue-600">📊</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <div>
                      <div className="text-xs text-gray-500">Grow Your School</div>
                      <div className="font-medium text-green-600">Blossom Results</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute top-1/2 right-8 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-6 w-6 text-orange-600" />
                    <div>
                      <div className="text-xs text-gray-500">Track Attendance</div>
                      <div className="font-medium text-orange-600">Get real-time Insights</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-medium text-gray-900">What Our Users Are Saying</h2>
            <p className="text-lg text-gray-600 mt-2">Real feedback from schools using UniERP®</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[ 
              { name: 'Anita Sharma', role: 'Principal, Authpur National Model H. S. School', text: "UniERP® has completely transformed our school's operations. Its intuitive design and robust features help us manage every department efficiently.", org: 'Authpur National Model H. S. School' },
              { name: 'Amitabh Singh', role: 'Math Teacher, Maria’s Day School Ramrajatala', text: 'I love how easy it is to manage attendance and grades. Parents are also more engaged thanks to the communication tools.', org: "Maria's Day School Ramrajatala" },
              { name: 'Neha Gupta', role: "Parent, Maria’s Day School Ramrajatala", text: "I stay updated with my child's progress, homework, and attendance. It feels good to be involved and informed.", org: "Maria's Day School Ramrajatala" },
              { name: 'Manoj Tripathi', role: "Registrar, Maria's International School Boichi", text: 'The admission and registration system is very well-designed. Our work is faster and more organized.', org: "Maria's International School Boichi" },
              { name: 'Ravi Verma', role: 'Admin Officer, National Model School Sodepur', text: 'I can now handle student records, fee collection, and communication without any confusion. This ERP is truly a time-saver.', org: 'National Model School Sodepur' },
              { name: 'Pooja Desai', role: 'Operations Manager, Authpur National Model H. S. School', text: 'From transport to library management, UniERP® handles it all smoothly. Great platform!', org: 'Authpur National Model H. S. School' },
            ].map((t, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white flex items-center justify-center">
                    <Quote className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{t.name}</div>
                    <div className="text-sm text-gray-600 mb-3">{t.role}</div>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4">{t.text}</p>
                    <div className="text-xs text-gray-500">{t.org}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supercharge Comparison Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-medium text-gray-900">Supercharge Your School With UniERP®</h2>
            <p className="text-lg text-gray-600">Empower teachers, support students — all in one platform</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Left feature list */}
            <div className="space-y-5">
              {['Timetable Management','Library Management','Upload Assignments & Syllabus','Easy Parent Communication','Fees Management','Streamlined Administrative Tasks'].map((item) => (
                <div key={item} className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <span className="font-normal text-gray-800">{item}</span>
                </div>
              ))}
            </div>

            {/* Without card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="text-sm text-gray-500 mb-4">Without UniERP®</div>
              <div className="space-y-4">
                {['Manual','Generic','Old','Lost Information','Delayed','Inefficient'].map((l) => (
                  <div key={l} className="flex items-center gap-3">
                    <XCircle className="h-5 w-5 text-red-500" />
                    <span className="font-normal text-gray-800">{l}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* With card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="text-sm text-gray-500 mb-4">With UniERP®</div>
              <div className="space-y-4">
                {['Automated','Smart','Fast','Instant','Automated','Streamlined'].map((l, idx) => (
                  <div key={`${l}-${idx}`} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-normal text-gray-800">{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Showcase Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-medium">Leading the Way in School Management</h2>
            <p className="text-white/90">UniERP® makes school administration easy, ensuring maximum productivity and convenience at every step.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'Keep Parents Updated with Homework and Notices', color: 'from-yellow-400 to-orange-500' },
              { title: 'Smarter School Management Starts Here', color: 'from-blue-400 to-indigo-500' },
              { title: 'Make School Transport Safer and More Organised', color: 'from-purple-400 to-pink-500' },
            ].map((c, i) => (
              <div key={i} className="bg-white/95 text-gray-900 rounded-3xl p-6 shadow-xl">
                <div className={`w-full aspect-[9/16] rounded-2xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white font-medium mb-4`}>
                  <Smartphone className="h-10 w-10" />
                </div>
                <h3 className="font-semibold text-lg">{c.title}</h3>
                <div className="mt-3 flex gap-2">
                  {['Study','Manage','Manage','Manage'].map((tag, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Schools Section */}
      <section className="py-12 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8">
            {trustedSchools.map((school, index) => (
              <Card key={index} className="bg-white shadow-sm border border-gray-200 p-6 text-center min-w-[200px]">
                <div className="text-4xl mb-2">{school.logo}</div>
                <h3 className="font-semibold text-gray-900 text-sm">{school.name}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What You Can Do Section */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-blue-600 font-semibold mb-2">What You Can Do With UniERP®</h2>
            <h3 className="text-3xl font-medium text-gray-900 mb-4">Complete Web ERP & Mobile App For Schools</h3>
            <p className="text-lg text-gray-600">
              UniERP® : Simplify Management, increase admission
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {keyFeatures.map((feature, index) => (
              <Card key={index} className={`${feature.color} hover:shadow-lg transition-all duration-300`}>
                <CardContent className="p-8">
                  <div className="text-6xl mb-4">{feature.image}</div>
                  <h3 className="text-xl font-medium text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {managementFeatures.map((feature, index) => (
              <Card key={index} className={`${feature.color} border border-gray-200 hover:shadow-lg transition-all duration-300`}>
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="text-6xl">{feature.image}</div>
                    <div>
                      <h3 className="text-xl font-medium text-gray-900 mb-3">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Growing Your School Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-4">
                Growing Your School Is Challenging.
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                UniERP® <span className="text-sm">®</span> makes it easy.
              </p>
              
              <div className="space-y-8">
                {adminFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                      <div className={`w-full h-2 ${feature.color} rounded-full mt-3 opacity-20`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-100 to-pink-100 rounded-3xl p-8 relative overflow-hidden">
                <div className="w-full h-96 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <UserCheck className="h-16 w-16 text-white" />
                    </div>
                    <p className="text-gray-600">Modern School Administration</p>
                  </div>
                </div>
                
                {/* Floating tech elements */}
                <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-2">
                  <Brain className="h-8 w-8 text-purple-600" />
                </div>
                <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-2">
                  <Globe className="h-8 w-8 text-blue-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Transform Your School Management?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of schools already using UniERP® to streamline their operations and improve student outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold">
              Schedule Demo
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
                Government recognised, award-winning school management software designed specifically for Indian educational institutions.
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
                <li>Student Information System</li>
                <li>Academic Management</li>
                <li>Financial Management</li>
                <li>AI-Powered Analytics</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>24/7 WhatsApp Support</li>
                <li>Video Tutorials</li>
                <li>Training Programs</li>
                <li>Technical Documentation</li>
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
