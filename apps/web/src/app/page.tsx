'use client'

import Link from 'next/link'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import Image from 'next/image'
import { ArrowRight, Users, BookOpen, Calendar, Shield, Globe, Zap, BarChart3, CheckCircle, Clock, DollarSign, GraduationCap, FileText, Heart, MessageSquare, Star, UserCheck, Brain } from 'lucide-react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { ModernNavbar } from '../components/modern-navbar'
import { FAQAccordion } from '../components/faq-accordion'
import { motion } from 'framer-motion'

export default function Home() {
  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const scaleIn = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: "easeOut" }
  }

  const slideInLeft = {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  }

  const slideInRight = {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  }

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
      title: 'Fee Management',
      description: 'Automated fee collection, receipts, and financial reporting.',
      icon: DollarSign
    },
    {
      title: 'Attendance Tracking',
      description: 'Real-time attendance monitoring with biometric integration.',
      icon: Clock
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

  const faqs = [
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

      {/* Hero Section */}
      <motion.section 
        className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <motion.div 
            className="absolute top-10 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl"
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute top-32 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ 
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
          <motion.div 
            className="absolute bottom-10 left-1/2 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl"
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0.25, 0.45, 0.25]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div className="text-left" variants={slideInLeft}>
              <motion.h1 
                className="text-4xl lg:text-6xl font-medium text-gray-900 mb-6 leading-tight"
                variants={fadeInUp}
              >
                Best <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">AI School Management</span>
                <br />
                Software for Indian Schools
              </motion.h1>
              <motion.h2 
                className="text-2xl lg:text-3xl font-semibold text-blue-600 mb-6"
                variants={fadeInUp}
                transition={{ delay: 0.2 }}
              >
                UniERP<span className="text-purple-600">®</span>
              </motion.h2>
              <motion.p 
                className="text-lg text-gray-600 mb-8 max-w-xl"
                variants={fadeInUp}
                transition={{ delay: 0.4 }}
              >
                This ERP is designed to simplify school operations, improve communication,
                and ensure smooth administration—all in one platform.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 mb-8"
                variants={fadeInUp}
                transition={{ delay: 0.6 }}
              >
                <Link href="/demo">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg w-full sm:w-auto">
                      Get Started Free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/demo/live-demo">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button size="lg" variant="outline" className="px-8 py-3 rounded-lg border-gray-300 w-full sm:w-auto">
                      Watch Demo
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
              
              {/* Trust Indicators */}
              <motion.div 
                className="flex items-center gap-6 text-sm text-gray-600"
                variants={fadeInUp}
                transition={{ delay: 0.8 }}
              >
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-normal">4.9/5 Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>500+ Schools</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-500" />
                  <span>100% Secure</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Content - Lottie Animation */}
            <motion.div 
              className="relative"
              variants={slideInRight}
            >
              <div className="w-full max-w-lg mx-auto">
                <DotLottieReact
                  src="https://lottie.host/d4210416-988d-46f5-b846-dd4e4b13590f/trPhDwdn7N.lottie"
                  loop
                  autoplay
                  className="w-full h-auto"
                />
              </div>
              
              {/* Floating Stats Cards */}
              <motion.div 
                className="absolute top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border border-gray-100"
                animate={{ 
                  y: [0, -10, 0],
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">99.9%</div>
                    <div className="text-xs text-gray-500">Uptime</div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="absolute bottom-8 -right-4 bg-white rounded-lg shadow-lg p-3 border border-gray-100"
                animate={{ 
                  y: [0, 10, 0],
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">50K+</div>
                    <div className="text-xs text-gray-500">Users</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ERP Modules Section */}
      <motion.section 
        className="py-16 bg-white"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" variants={fadeInUp}>
            <h2 className="text-3xl font-bold mb-4 text-gray-900">ERP Modules</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A comprehensive ERP Module with user-friendly dashboards, easy navigation, and well-structured reports.
            </p>
          </motion.div>
          
          <motion.div 
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
          >
            {/* Assignment & Notices */}
            <motion.div variants={scaleIn}>
              <Card className="group bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center ring-1 ring-gray-200 p-2">
                      <Image src="/assignment.png" alt="Assignment & Notices" width={40} height={40} className="object-contain" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">Assignment & Notices</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        E-learning is basically online learning, which takes place through electronic media over the Internet.
                      </p>
                    </div>
                  </div>
                  <Link href="/modules/assignments" className="mt-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-normal">
                    Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Student Management */}
            <motion.div variants={scaleIn}>
              <Card className="group bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center ring-1 ring-gray-200 p-2">
                      <Image src="/business.png" alt="Student Management" width={40} height={40} className="object-contain" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">Student Management</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        The Student Management is one of the key modules of our ERP that helps you maintain records.
                      </p>
                    </div>
                  </div>
                  <Link href="/modules/students" className="mt-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-normal">
                    Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Attendance Management */}
            <motion.div variants={scaleIn}>
              <Card className="group bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center ring-1 ring-gray-200 p-2">
                      <Image src="/worksheet.png" alt="Attendance Management" width={40} height={40} className="object-contain" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">Attendance Management</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Attendance of any and every member directly associated with the school is of highest importance.
                      </p>
                    </div>
                  </div>
                  <Link href="/modules/attendance" className="mt-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-normal">
                    Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Online Classes */}
            <motion.div variants={scaleIn}>
              <Card className="group bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center ring-1 ring-gray-200 p-2">
                      <Image src="/online-learning.png" alt="Online Classes" width={40} height={40} className="object-contain" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">Online Classes</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        What has to be taught during the academic session is pivotal to be determined and tracked.
                      </p>
                    </div>
                  </div>
                  <Link href="/modules/classes" className="mt-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-normal">
                    Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Time-table Management */}
            <motion.div variants={scaleIn}>
              <Card className="group bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center ring-1 ring-gray-200 p-2">
                      <Image src="/job.png" alt="Time-table Management" width={40} height={40} className="object-contain" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">Time-table Management</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Automated scheduling system for classes, exams, and academic activities.
                      </p>
                    </div>
                  </div>
                  <Link href="/modules/timetable" className="mt-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-normal">
                    Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>

            {/* Employee Management */}
            <motion.div variants={scaleIn}>
              <Card className="group bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center ring-1 ring-gray-200 p-2">
                      <Image src="/recruitment.png" alt="Employee Management" width={40} height={40} className="object-contain" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">Employee Management</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Comprehensive HR management system for staff and faculty.
                      </p>
                    </div>
                  </div>
                  <Link href="/modules/employees" className="mt-6 inline-flex items-center text-blue-600 hover:text-blue-700 font-normal">
                    Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="py-16 bg-white"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="text-3xl font-medium mb-4 text-gray-900"
            variants={fadeInUp}
          >
            Ready to Transform Your School Management?
          </motion.h2>
          <motion.p 
            className="text-xl mb-8 text-gray-600"
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
          >
            Join 500+ schools already using UniERP to streamline their operations and improve student outcomes.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={fadeInUp}
            transition={{ delay: 0.4 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold">
                Schedule Demo
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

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
                <li><Link href="/features" className="hover:text-blue-400 transition-colors">Student Information System</Link></li>
                <li><Link href="/features" className="hover:text-blue-400 transition-colors">Academic Management</Link></li>
                <li><Link href="/features" className="hover:text-blue-400 transition-colors">Financial Management</Link></li>
                <li><Link href="/features" className="hover:text-blue-400 transition-colors">AI-Powered Analytics</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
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
