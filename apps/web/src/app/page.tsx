'use client'

import Link from 'next/link'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import Image from 'next/image'
import { ArrowRight, Users, BookOpen, Calendar, Shield, Globe, Zap, BarChart3, CheckCircle, Clock, DollarSign, GraduationCap, FileText, Heart, MessageSquare, Star, UserCheck, Brain, Play } from 'lucide-react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { ModernNavbar } from '../components/modern-navbar'
import { FAQAccordion } from '../components/faq-accordion'

export default function Home() {
  const features = [
    {
      title: 'Digital Admissions',
      description: 'Collect forms, verify documents, and generate merit lists online.',
      icon: Users
    },
    {
      title: 'Academic Management',
      description: 'Comprehensive academic planning, curriculum management, and progress tracking.',
      icon: BookOpen
    },
    {
      title: 'Attendance Automation',
      description: 'Biometric, RFID, or mobile app-based attendance with instant parent alerts.',
      icon: CheckCircle
    },
    {
      title: 'Exam & Report Cards',
      description: 'Generate marksheets and progress reports instantly.',
      icon: FileText
    },
    {
      title: 'Parent App',
      description: 'Real-time updates on homework, notices, and child performance.',
      icon: Heart
    },
    {
      title: 'Communication Hub',
      description: 'Seamless communication between teachers, students, and parents.',
      icon: MessageSquare
    }
  ]

  const benefits = [
    'Streamline admissions to attendance',
    'Automate academic processes and reports',
    'Connect teachers, parents, students',
    'Real-time analytics dashboard',
    'Mobile app for all users',
    'Compliance with Indian regulations'
  ]

  const faqData = [
    {
      question: "What makes UniERP® different from other school management systems?",
      answer: "UniERP® is specifically designed for Indian schools with features like multi-board support (CBSE, ICSE, IB, State Board), integrated WhatsApp communication, mobile apps for all stakeholders, and compliance with Indian educational regulations."
    },
    {
      question: "Is there 24/7 support available?",
      answer: "Yes, we provide 24/7 WhatsApp support for instant help. Our dedicated support team is always available to assist you with any queries or technical issues you might face."
    },
    {
      question: "Can the system be customized for our school's specific needs?",
      answer: "Absolutely! UniERP® offers highly customizable modules that can be tailored to your institution's unique requirements. Whether you need specific report formats, custom workflows, or additional features, we can adapt the system accordingly."
    },
    {
      question: "How secure is our school data?",
      answer: "Data security is our top priority. We use bank-grade encryption, regular security audits, automated backups, and comply with data protection regulations. Your school's data is stored securely with guaranteed uptime."
    },
    {
      question: "Do you provide mobile apps for parents and students?",
      answer: "Yes, we provide dedicated mobile apps for Android and iOS platforms. Parents can track their child's attendance, fees, academic progress, and receive real-time notifications. Students can access assignments, results, and school announcements."
    },
    {
      question: "What is the implementation timeline?",
      answer: "Implementation typically takes 2-4 weeks depending on your school's size and requirements. This includes data migration, staff training, system configuration, and testing. We provide comprehensive training and ongoing support throughout the process."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section - Hopedu Style */}
      <section className="relative bg-white pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-64 h-64 bg-cyan-100 rounded-full opacity-30"></div>
          <div className="absolute bottom-20 left-10 w-48 h-48 bg-blue-100 rounded-full opacity-40"></div>
          {/* Dotted Pattern */}
          <div className="absolute top-32 left-1/3 w-32 h-32 opacity-20">
            <div className="grid grid-cols-8 gap-2">
              {Array.from({ length: 64 }).map((_, i) => (
                <div key={i} className="w-1 h-1 bg-cyan-400 rounded-full"></div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="text-left space-y-8">
              <div className="space-y-6">
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                  The best college management platform.
                </p>
                
                <h1 className="text-5xl lg:text-6xl font-normal text-gray-900 leading-tight">
                  Raise the Bar<br />
                  on Your <span className="text-cyan-400">e-Learning</span><br />
                  Experience.
                </h1>
                
                <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
                  e-learning particularly beneficial for adult learners who may have other 
                  commitments such as work or family responsibilities.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Button 
                  size="lg" 
                  className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-lg font-medium"
                >
                  GET START
                </Button>
                
                <Button 
                  size="lg" 
                  variant="ghost" 
                  className="text-cyan-400 hover:text-cyan-500 p-4"
                >
                  <Play className="h-6 w-6" />
                </Button>
              </div>

              {/* Student Stats */}
              <div className="flex items-center gap-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-normal text-gray-900 mb-1">15k</div>
                  <div className="text-sm text-gray-600 uppercase tracking-wide">STUDENTS</div>
                </div>
                
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 border-2 border-white"></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative z-10">
                {/* Main Hero Image Placeholder */}
                <div className="w-full h-96 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-3xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg">
                      <GraduationCap className="h-16 w-16 text-cyan-400" />
                    </div>
                    <p className="text-gray-600 font-medium">Student Learning Platform</p>
                  </div>
                </div>
              </div>

              {/* Floating Chat Card */}
              <div className="absolute bottom-8 right-8 bg-white rounded-2xl shadow-xl p-4 border border-gray-100 max-w-xs">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                    <MessageSquare className="h-5 w-5 text-cyan-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 text-sm">Chat up with your mentor.</h4>
                    <p className="text-xs text-gray-500 mt-1">Find your mentor by one click.</p>
                  </div>
                </div>
              </div>

              {/* Floating Notification */}
              <div className="absolute top-8 right-4 bg-white rounded-xl shadow-lg p-3 border border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs font-medium text-gray-700">Hurrrrra!</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">You reached your goal!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Logos Section (Horizontal Marquee) */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Static fallback on small screens */}
          <div className="flex md:hidden justify-center items-center gap-10 opacity-70">
            <div className="text-xl font-medium text-gray-400">CBSE</div>
            <div className="text-xl font-medium text-gray-400">ICSE</div>
            <div className="text-xl font-medium text-gray-400">IB</div>
            <div className="text-xl font-medium text-gray-400">STATE</div>
            <div className="text-xl font-medium text-gray-400">NCERT</div>
          </div>

          {/* Left-to-right marquee on md+ screens */}
          <div className="hidden md:block overflow-hidden">
            <div className="relative">
              {/* Track (duplicated for seamless loop) */}
              <div className="flex items-center gap-20 whitespace-nowrap will-change-transform animate-marquee px-8">
                <div className="px-6 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-2xl font-medium text-gray-500">CBSE</div>
                <div className="px-6 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-2xl font-medium text-gray-500">ICSE</div>
                <div className="px-6 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-2xl font-medium text-gray-500">IB</div>
                <div className="px-6 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-2xl font-medium text-gray-500">STATE</div>
                <div className="px-6 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-2xl font-medium text-gray-500">NCERT</div>
                {/* duplicate */}
                <div className="px-6 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-2xl font-medium text-gray-500">CBSE</div>
                <div className="px-6 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-2xl font-medium text-gray-500">ICSE</div>
                <div className="px-6 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-2xl font-medium text-gray-500">IB</div>
                <div className="px-6 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-2xl font-medium text-gray-500">STATE</div>
                <div className="px-6 py-2 bg-white rounded-full shadow-sm border border-gray-200 text-2xl font-medium text-gray-500">NCERT</div>
              </div>
            </div>
          </div>
        </div>

        {/* Local keyframes for marquee */}
        <style jsx>{`
          @keyframes marquee {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0%); }
          }
          .animate-marquee {
            animation: marquee 18s linear infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .animate-marquee { animation: none; transform: none; }
          }
        `}</style>
      </section>

      {/* About Section - Hopedu Style */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                  About Us
                </p>
                
                <h2 className="text-4xl lg:text-5xl font-normal text-gray-900 leading-tight">
                  About our next level<br />
                  e-Course.
                </h2>
                
                <p className="text-lg text-gray-600 leading-relaxed">
                  e-learning allows learners to access course materials and complete 
                  assignments at their own pace and on their own schedule. This is 
                  particularly beneficial for adult learners.
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <UserCheck className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Creat Account</h3>
                    <p className="text-gray-600">
                      e-learning eliminates the need for classroom settings, which can 
                      be expensive to main tain.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Get Certification</h3>
                    <p className="text-gray-600">
                      e-learning can be accessed from anywhere with an internet 
                      connection, making it ideal for learners.
                    </p>
                  </div>
                </div>
              </div>

              <Button 
                size="lg" 
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-lg font-medium"
              >
                GET START
              </Button>
            </div>

            {/* Right Content - Image with Floating Card */}
            <div className="relative">
              <div className="relative z-10">
                {/* Main Image Placeholder */}
                <div className="w-full h-96 bg-gray-100 rounded-3xl overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                    <div className="text-center">
                      <BookOpen className="h-16 w-16 text-gray-500 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium">Online Learning</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Card */}
              <div className="absolute bottom-8 left-8 bg-cyan-400 rounded-2xl p-6 text-white max-w-xs shadow-xl">
                <div className="text-xs uppercase tracking-wide mb-2 opacity-90">TRENDING</div>
                <h3 className="text-xl font-bold mb-2">MASTER BOOKS</h3>
                <p className="text-xs opacity-90 mb-4">Lorem Ipsum</p>
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full"></div>
              </div>

              {/* Side Text */}
              <div className="absolute right-0 top-1/2 transform -translate-y-1/2 rotate-90 origin-center">
                <span className="text-cyan-400 font-medium text-sm tracking-widest">100% Online Courses</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Course Categories Style */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-gray-600 uppercase tracking-wide mb-4">
              All courses categories
            </p>
            <h2 className="text-4xl lg:text-5xl font-normal text-gray-900 mb-8">
              Courses categories
            </h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className={`group bg-white rounded-3xl p-8 text-center transition-all duration-300 hover:shadow-xl ${
                  index === 3 ? 'border-2 border-cyan-400' : 'border border-gray-100'
                } hover:border-cyan-400`}
              >
                <div className="mb-6">
                  <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <feature.icon className={`h-12 w-12 ${
                      index === 3 ? 'text-cyan-400' : 'text-gray-600'
                    } group-hover:text-cyan-400 transition-colors`} />
                  </div>
                </div>
                
                <h3 className="text-xl font-medium text-gray-900 mb-4 group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ERP Modules Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-medium mb-4 text-gray-900">ERP Modules</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A comprehensive ERP Module with user-friendly dashboards, easy navigation, and well-structured reports.
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Assignment & Notices */}
            <Card className="group bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center ring-1 ring-gray-200 p-2">
                    <Image src="/assignment.png" alt="Assignment & Notices" width={40} height={40} className="object-contain" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-medium mb-2">Assignment & Notices</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      E-learning is basically online learning, which takes place through electronic media over the Internet.
                    </p>
                  </div>
                </div>
                <Link href="/modules/assignments" className="mt-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
                  Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </CardContent>
            </Card>

            {/* Student Management */}
            <Card className="group bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center ring-1 ring-gray-200 p-2">
                    <Image src="/business.png" alt="Student Management" width={40} height={40} className="object-contain" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-medium mb-2">Student Management</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      The Student Management is one of the key modules of our ERP that helps you maintain records.
                    </p>
                  </div>
                </div>
                <Link href="/modules/students" className="mt-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
                  Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </CardContent>
            </Card>

            {/* Attendance Management */}
            <Card className="group bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center ring-1 ring-gray-200 p-2">
                    <Image src="/worksheet.png" alt="Attendance Management" width={40} height={40} className="object-contain" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-medium mb-2">Attendance Management</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Attendance of any and every member directly associated with the school is of highest importance.
                    </p>
                  </div>
                </div>
                <Link href="/modules/attendance" className="mt-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
                  Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </CardContent>
            </Card>

            {/* Online Classes */}
            <Card className="group bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center ring-1 ring-gray-200 p-2">
                    <Image src="/online-learning.png" alt="Online Classes" width={40} height={40} className="object-contain" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-medium mb-2">Online Classes</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      What has to be taught during the academic session is pivotal to be determined and tracked.
                    </p>
                  </div>
                </div>
                <Link href="/modules/classes" className="mt-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
                  Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </CardContent>
            </Card>


            {/* Time-table Management */}
            <Card className="group bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center ring-1 ring-gray-200 p-2">
                    <Image src="/job.png" alt="Time-table Management" width={40} height={40} className="object-contain" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-medium mb-2">Time-table Management</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Automated scheduling system for classes, exams, and academic activities.
                    </p>
                  </div>
                </div>
                <Link href="/modules/timetable" className="mt-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
                  Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </CardContent>
            </Card>


            {/* Employee Management */}
            <Card className="group bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center ring-1 ring-gray-200 p-2">
                    <Image src="/recruitment.png" alt="Employee Management" width={40} height={40} className="object-contain" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-medium mb-2">Employee Management</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Comprehensive HR management system for staff and faculty.
                    </p>
                  </div>
                </div>
                <Link href="/modules/employees" className="mt-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
                  Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Portals Section */}
      <section id="portals" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Access Your Portal</h2>
            <p className="text-lg text-gray-600">
              Dedicated interfaces designed for different user roles
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-purple-50 border-purple-200">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Admin Portal</CardTitle>
                <CardDescription>Complete administrative control and management</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="text-sm text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mr-2"></div>
                    Student Management
                  </li>
                  <li className="text-sm text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mr-2"></div>
                    Faculty Management
                  </li>
                  <li className="text-sm text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mr-2"></div>
                    Academic Planning
                  </li>
                </ul>
                <Link href="/admin-portal/auth/signin">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Access Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-blue-50 border-blue-200">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserCheck className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Faculty Portal</CardTitle>
                <CardDescription>Teaching tools and academic management</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="text-sm text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                    Timetable Management
                  </li>
                  <li className="text-sm text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                    Attendance Marking
                  </li>
                  <li className="text-sm text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                    Grade Entry
                  </li>
                </ul>
                <Link href="/faculty-portal/auth/signin">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Access Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-green-50 border-green-200">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-xl">Student Portal</CardTitle>
                <CardDescription>Student services and academic resources</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="text-sm text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mr-2"></div>
                    Attendance Tracking
                  </li>
                  <li className="text-sm text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mr-2"></div>
                    Fee Payment
                  </li>
                  <li className="text-sm text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mr-2"></div>
                    Results & Grades
                  </li>
                </ul>
                <Link href="/student-portal/auth/signin">
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    Access Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-orange-50 border-orange-200">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle className="text-xl">Parent Portal</CardTitle>
                <CardDescription>Monitor your child's academic progress</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="text-sm text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mr-2"></div>
                    Academic Progress
                  </li>
                  <li className="text-sm text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mr-2"></div>
                    Attendance Reports
                  </li>
                  <li className="text-sm text-gray-600 flex items-center">
                    <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mr-2"></div>
                    Fee Status
                  </li>
                </ul>
                <Link href="/parent-portal/auth/signin">
                  <Button className="w-full bg-orange-600 hover:bg-orange-700">
                    Access Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Smart ERP Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-6">Smart ERP for Modern Schools</h2>
              <p className="text-lg text-gray-600 mb-8">
                Our ERP is designed to simplify school operations, improve communication, and 
                ensure smooth administration—all in one platform.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full mr-3">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">24/7 WhatsApp support for instant help</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full mr-3">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">Highly customizable modules for unique needs</span>
                </div>
              </div>
              
              <p className="text-gray-600 mb-8">
                Trusted by reputed schools with 50,000+ daily users and 20,000+ app downloads.
              </p>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                    <span className="font-medium text-gray-900">100+ Schools</span>
                  </div>
                  <p className="text-sm text-gray-600">Reputed schools across Kolkata and beyond</p>
                </div>
                
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="h-6 w-6 text-purple-600" />
                    <span className="font-medium text-gray-900">50000+ Users</span>
                  </div>
                  <p className="text-sm text-gray-600">Daily active users</p>
                </div>
                
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Shield className="h-6 w-6 text-green-600" />
                    <span className="font-medium text-gray-900">20,000+ Downloads</span>
                  </div>
                  <p className="text-sm text-gray-600">App downloads on Android & iOS</p>
                </div>
                
                <div className="bg-yellow-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Star className="h-6 w-6 text-yellow-600" />
                    <span className="font-medium text-gray-900">4.5★ Ratings</span>
                  </div>
                  <p className="text-sm text-gray-600">Rated in Play Store & App Store</p>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">24/7 WhatsApp Support</h3>
                    <p className="text-gray-600 text-sm">Always available when you need help</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-purple-50 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Brain className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Highly Customizable ERP</h3>
                    <p className="text-gray-600 text-sm">As per institution's unique needs</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-green-50 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Shield className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Secure & Reliable</h3>
                    <p className="text-gray-600 text-sm">Data protection and uptime guaranteed</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-900 text-white rounded-xl p-6">
                <h3 className="font-medium mb-4">Why Schools in India Trust UniERP®</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Our ERP helps schools streamline academic and administrative tasks, enhance 
                  communication between teachers, parents, and students, and save valuable time.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Real-time reports and customizable dashboards</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Dedicated modules for academics, fees, and attendance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-sm">Seamless communication through WhatsApp & mobile app</span>
                  </div>
                </div>
                <p className="text-gray-400 text-xs mt-4">
                  Trusted by reputed schools across Kolkata and beyond, with 50,000+ daily users 
                  and 20,000+ app downloads.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section - Hopedu Style */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-gray-600 uppercase tracking-wide mb-4">
              Testimonial
            </p>
            <h2 className="text-4xl lg:text-5xl font-normal text-gray-900 mb-8">
              We care about our customers
            </h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {/* Testimonial 1 */}
            <div className="text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-red-400 to-pink-500 mx-auto mb-6"></div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">Shilu ki joe</h3>
              <p className="text-sm text-gray-600 mb-4">CEO @Nexon</p>
              <div className="flex justify-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                One of the biggest advantages of e-learning platforms is their ability to 
                personalize the learning experience. By using advanced algorithms.
              </p>
            </div>

            {/* Testimonial 2 - Featured */}
            <div className="text-center relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4">
                <div className="w-16 h-8 bg-cyan-400 rounded-full"></div>
              </div>
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 mx-auto mb-6"></div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">Hannah Stinson</h3>
              <p className="text-sm text-gray-600 mb-4">CEO @Hopedu</p>
              <div className="flex justify-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                e-learning platforms offer a wide range of courses and programs covering various 
                topics, from programming and IT to business and marketing.
              </p>
            </div>

            {/* Testimonial 3 */}
            <div className="text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-400 to-cyan-500 mx-auto mb-6"></div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">Nishat de mariya</h3>
              <p className="text-sm text-gray-600 mb-4">CEO @Solarian</p>
              <div className="flex justify-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Benefit of e-learning platforms is the ability to learn at your own pace. With 
                traditional classroom-based learning, individuals are often.
              </p>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center mt-12 gap-2">
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">
              Get answers to common questions about UniERP® School Management Software
            </p>
          </div>
          
          <FAQAccordion items={faqData} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4 text-gray-900">Ready to Transform Your School Management?</h2>
          <p className="text-xl mb-8 text-gray-600">
            Join 500+ schools already using UniERP to streamline their operations and improve student outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-3 rounded-lg font-medium">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-medium">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4 text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-3xl font-medium text-blue-600 mb-2">500+</div>
              <div className="text-gray-600 font-medium">Schools Trust Us</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-3xl font-medium text-green-600 mb-2">24</div>
              <div className="text-gray-600 font-medium">Complete Modules</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-3xl font-medium text-purple-600 mb-2">99.9%</div>
              <div className="text-gray-600 font-medium">Uptime Guarantee</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-3xl font-medium text-orange-600 mb-2">24/7</div>
              <div className="text-gray-600 font-medium">Expert Support</div>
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
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Complete AI-powered school management software designed specifically for Indian educational institutions.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-4 text-white">Quick Access</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/admin-portal/auth/signin" className="hover:text-blue-400 transition-colors">Admin Portal</Link></li>
                <li><Link href="/student-portal/auth/signin" className="hover:text-blue-400 transition-colors">Student Portal</Link></li>
                <li><Link href="/faculty-portal/auth/signin" className="hover:text-blue-400 transition-colors">Faculty Portal</Link></li>
                <li><Link href="/parent-portal/auth/signin" className="hover:text-blue-400 transition-colors">Parent Portal</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4 text-white">Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/features" className="hover:text-blue-400 transition-colors">Student Information System</Link></li>
                <li><Link href="/features" className="hover:text-blue-400 transition-colors">Academic Management</Link></li>
                <li><Link href="/features" className="hover:text-blue-400 transition-colors">Financial Management</Link></li>
                <li><Link href="/features" className="hover:text-blue-400 transition-colors">AI-Powered Analytics</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/support" className="hover:text-blue-400 transition-colors">Help Documentation</Link></li>
                <li><Link href="/support" className="hover:text-blue-400 transition-colors">Video Tutorials</Link></li>
                <li><Link href="/support" className="hover:text-blue-400 transition-colors">24/7 Live Support</Link></li>
                <li><Link href="/support" className="hover:text-blue-400 transition-colors">Training Programs</Link></li>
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
              <Link href="/contact" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
