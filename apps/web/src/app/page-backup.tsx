'use client'

import Link from 'next/link'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import Image from 'next/image'
import { ArrowRight, Users, BookOpen, Calendar, Shield, Globe, Zap, BarChart3, CheckCircle, Clock, DollarSign, GraduationCap, FileText, Heart, MessageSquare, Star, UserCheck, Brain, Play, Award, TrendingUp, Target } from 'lucide-react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { ModernNavbar } from '../components/modern-navbar'
import { FAQAccordion } from '../components/faq-accordion'

export default function Home() {
  const courseCategories = [
    {
      title: 'Student Management',
      description: 'Complete student lifecycle management from admission to graduation.',
      icon: Users,
      color: 'bg-blue-500',
      courses: '12+ Modules'
    },
    {
      title: 'Academic Planning',
      description: 'Curriculum design, course scheduling, and academic calendar management.',
      icon: BookOpen,
      color: 'bg-green-500',
      courses: '8+ Modules'
    },
    {
      title: 'Assessment & Grading',
      description: 'Comprehensive examination system with automated grading and reports.',
      icon: Award,
      color: 'bg-purple-500',
      courses: '6+ Modules'
    },
    {
      title: 'Analytics & Reports',
      description: 'Advanced analytics dashboard with real-time insights and reporting.',
      icon: TrendingUp,
      color: 'bg-orange-500',
      courses: '10+ Reports'
    }
  ]

  const featuredCourses = [
    {
      title: 'Complete Student Information System',
      description: 'Master student data management from admission to alumni tracking.',
      instructor: 'ERP Expert Team',
      duration: '6 weeks',
      students: '1,250+',
      rating: 4.9,
      price: 'Free',
      image: '/course1.jpg'
    },
    {
      title: 'Academic Management Mastery',
      description: 'Learn advanced academic planning and curriculum management.',
      instructor: 'Academic Director',
      duration: '4 weeks', 
      students: '850+',
      rating: 4.8,
      price: 'Free',
      image: '/course2.jpg'
    },
    {
      title: 'Digital Assessment & Grading',
      description: 'Modern examination systems and automated grading techniques.',
      instructor: 'Assessment Specialist',
      duration: '3 weeks',
      students: '650+', 
      rating: 4.9,
      price: 'Free',
      image: '/course3.jpg'
    }
  ]

  const testimonials = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Principal, Delhi Public School',
      message: 'UniERP has transformed our school management completely. The automation and insights are incredible.',
      avatar: '/avatar1.jpg',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      role: 'Academic Director, Modern Academy',
      message: 'Best ERP system for educational institutions. User-friendly and feature-rich.',
      avatar: '/avatar2.jpg',
      rating: 5
    },
    {
      name: 'Prof. Amit Patel',
      role: 'IT Head, Tech University',
      message: 'Seamless integration and excellent support. Highly recommended for colleges.',
      avatar: '/avatar3.jpg',
      rating: 5
    }
  ]

  const benefits = [
    'Streamline admissions to graduation',
    'Automate academic processes',
    'Connect all stakeholders',
    'Real-time analytics dashboard',
    'Mobile app for everyone',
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
      <section className="py-20 lg:py-32 bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            {/* Main Heading */}
            <h1 className="text-5xl lg:text-7xl font-normal text-white mb-8 leading-tight">
              Raise the Bar on Your
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-medium">
                Educational Experience
              </span>
            </h1>
            
            {/* Subheading */}
            <p className="text-xl lg:text-2xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed">
              UniERP® is particularly beneficial for educational institutions who may have complex requirements 
              such as multi-campus management, diverse academic programs, and comprehensive stakeholder communication.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Link href="/demo">
                <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 px-12 py-4 rounded-full text-lg font-normal shadow-2xl">
                  GET STARTED
                  <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-12 py-4 rounded-full text-lg font-normal"
              >
                <Play className="mr-3 h-6 w-6" />
                Watch Demo
              </Button>
            </div>
            
            {/* Video/Demo Section */}
            <div className="max-w-5xl mx-auto">
              <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
                <div className="aspect-video bg-gradient-to-br from-blue-800 to-purple-800 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <Play className="h-20 w-20 text-white mx-auto mb-4 opacity-80" />
                    <p className="text-white text-lg">Experience UniERP® in Action</p>
                    <p className="text-blue-200 text-sm mt-2">See how 500+ schools are transforming education</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-normal text-gray-900 mb-6">
              About our next level <span className="text-blue-600">ERP System</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              UniERP® is designed to meet the unique requirements of students, teachers, parents, and academic institutions 
              with comprehensive modules for complete educational management.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="space-y-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-blue-600" />
                    </div>
                    <span className="text-lg text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-12">
                <Link href="/demo">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full">
                    Create Account
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 shadow-xl">
                <div className="aspect-square bg-white rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <GraduationCap className="h-24 w-24 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-normal text-gray-900 mb-2">Complete ERP Solution</h3>
                    <p className="text-gray-600">All-in-one platform for educational excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center gap-6 text-sm text-gray-600 animate-fade-in-up animation-delay-800">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-medium">4.9/5 Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>500+ Schools</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-500" />
                  <span>100% Secure</span>
                </div>
              </div>
            </div>

            {/* Right Content - Lottie Animation */}
            <div className="relative animate-fade-in-left animation-delay-1000">
              <div className="w-full max-w-lg mx-auto">
                <DotLottieReact
                  src="https://lottie.host/d4210416-988d-46f5-b846-dd4e4b13590f/trPhDwdn7N.lottie"
                  loop
                  autoplay
                  className="w-full h-auto"
                />
              </div>
              
              {/* Floating Stats Cards */}
              <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 border border-gray-100 animate-float">
                <div className="text-xs text-gray-500 mb-1">Student Engagement</div>
                <div className="text-lg font-medium text-green-600">19.46%</div>
                <div className="text-xs text-gray-400">↗ Engagement Rate</div>
              </div>
              
              <div className="absolute bottom-8 left-4 bg-white rounded-lg shadow-lg p-3 border border-gray-100 animate-float animation-delay-1000">
                <div className="text-xs text-gray-500 mb-1">Active Students</div>
                <div className="text-lg font-medium text-blue-600">26,807</div>
                <div className="text-xs text-gray-400">Online Now</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is School Management Software Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-medium text-gray-900 mb-8">What is School Management Software?</h2>
          
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p className="text-lg">
              A School Management Software is a complete digital system that helps schools handle all daily tasks — from admissions to attendance, 
              fees, exams, and reports — in one simple platform.
            </p>
            
            <p>
              It connects teachers, parents, students, and administrators through a single dashboard, making school operations smooth, transparent, 
              and paper-free.
            </p>
            
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
              <p className="mb-4">
                With <span className="font-medium text-blue-600">UniERP®</span>, schools can:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Why Choose UniERP® School Management Software?</h2>
            <p className="text-lg text-gray-600 max-w-4xl">
              Our ERP is designed for Indian schools. Whether you are a CBSE, ICSE, IB, or State Board 
              institution, UniERP® adapts to your needs.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 bg-white border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-2 text-gray-900">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
