import { Button } from '@college-erp/ui'
import Link from 'next/link'
import Image from 'next/image'
import { 
  GraduationCap, 
  Users, 
  Calendar, 
  BookOpen, 
  FileText, 
  CreditCard, 
  Shield, 
  BarChart3,
  CheckCircle,
  ArrowRight,
  Star,
  Play,
  Download,
  Phone,
  Mail,
  MapPin,
  Clock,
  Award,
  Target,
  Zap,
  Globe,
  Smartphone,
  Cloud,
  Database,
  Lock,
  TrendingUp,
  UserCheck,
  Bell,
  MessageSquare,
  Camera,
  Wifi,
  Monitor,
  Tablet
} from 'lucide-react'

export default function SchoolManagementPage() {
  const features = [
    {
      icon: Users,
      title: "Student Information System",
      description: "Complete student lifecycle management from admission to graduation with comprehensive profiles, document management, and academic tracking",
      link: "/services/school-management/student-information-system",
      details: [
        "Digital student profiles with photos and documents",
        "Parent and guardian information management",
        "Medical records and emergency contacts",
        "Academic history and performance tracking",
        "Disciplinary records and achievements",
        "Alumni database and career tracking"
      ]
    },
    {
      icon: Calendar,
      title: "Attendance Management",
      description: "Real-time attendance tracking with biometric integration, RFID cards, and mobile app support",
      link: "/services/school-management/attendance-management",
      details: [
        "Biometric fingerprint and facial recognition",
        "RFID card-based attendance system",
        "Mobile app for teachers and students",
        "Real-time parent notifications via SMS/email",
        "Automated absence alerts and reports",
        "Integration with academic performance tracking"
      ]
    },
    {
      icon: BookOpen,
      title: "Academic Management",
      description: "Comprehensive curriculum planning, lesson management, grade tracking, and academic progress monitoring",
      link: "/services/school-management/academic-management",
      details: [
        "Curriculum mapping and syllabus management",
        "Lesson plan creation and sharing",
        "Assignment submission and grading",
        "Grade book with weighted calculations",
        "Progress reports and parent portals",
        "Subject-wise performance analytics"
      ]
    },
    {
      icon: FileText,
      title: "Examination System",
      description: "End-to-end exam management with automated result processing, online exams, and comprehensive analytics",
      link: "/services/school-management/examination-system",
      details: [
        "Online and offline examination support",
        "Question bank management with difficulty levels",
        "Automated grading and result processing",
        "Hall ticket generation and seat allocation",
        "Result publishing with grade calculations",
        "Performance analytics and trend analysis"
      ]
    },
    {
      icon: CreditCard,
      title: "Fee Management",
      description: "Comprehensive fee collection system with multiple payment gateways, installment plans, and automated reminders",
      link: "/services/school-management/fee-management",
      details: [
        "Online payment via UPI, cards, and net banking",
        "Flexible fee structures and installment plans",
        "Automated fee reminders and notifications",
        "Scholarship and discount management",
        "Fee collection reports and analytics",
        "Integration with accounting systems"
      ]
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Advanced security features with role-based access control, data encryption, and comprehensive audit trails",
      link: "/services/school-management/security-compliance",
      details: [
        "Multi-factor authentication and SSO",
        "Role-based access control (RBAC)",
        "Data encryption and secure backups",
        "Comprehensive audit logs and monitoring",
        "GDPR and data privacy compliance",
        "Security incident management"
      ]
    },
    {
      icon: BarChart3,
      title: "Analytics & Reports",
      description: "Real-time dashboards, customizable reports, and AI-powered insights for data-driven decision making",
      link: "/services/school-management/analytics-reports",
      details: [
        "Real-time performance dashboards",
        "Custom report builder with drag-drop interface",
        "Student performance analytics and predictions",
        "Financial reports and budget tracking",
        "Attendance and behavioral analytics",
        "Export capabilities (PDF, Excel, CSV)"
      ]
    },
    {
      icon: GraduationCap,
      title: "Library Management",
      description: "Digital library system with book tracking, e-resources, automated cataloging, and reading analytics",
      link: "/services/school-management/library-management",
      details: [
        "Digital cataloging with ISBN scanning",
        "Book issuance and return tracking",
        "E-book and digital resource access",
        "Fine calculation and payment integration",
        "Reading analytics and recommendations",
        "Inventory management and procurement"
      ]
    }
  ]

  const benefits = [
    "Reduce administrative workload by 50% with automation",
    "Improve parent-teacher communication with real-time updates",
    "Automate fee collection and tracking with multiple payment options",
    "Real-time student performance monitoring and analytics",
    "Paperless operations with digital records and cloud storage",
    "Enhanced security with role-based access and data encryption",
    "Mobile accessibility for all stakeholders",
    "Comprehensive reporting and analytics dashboard",
    "Integration with existing school systems",
    "24/7 technical support and training"
  ]

  const techStack = [
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description: "AWS/Azure cloud hosting with 99.9% uptime guarantee"
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Native iOS and Android apps for all user roles"
    },
    {
      icon: Database,
      title: "Secure Database",
      description: "PostgreSQL with encrypted data storage and backups"
    },
    {
      icon: Lock,
      title: "Security",
      description: "Bank-grade security with SSL encryption and MFA"
    }
  ]

  const pricing = [
    {
      name: "Starter",
      price: "₹3",
      period: "/student/month",
      description: "Perfect for small schools (up to 300 students)",
      features: [
        "Student Information System",
        "Basic Attendance Management",
        "Fee Collection",
        "Parent Communication",
        "Basic Reports",
        "Email Support"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "₹5",
      period: "/student/month",
      description: "Ideal for medium schools (up to 1000 students)",
      features: [
        "All Starter features",
        "Advanced Analytics",
        "Examination System",
        "Library Management",
        "Mobile Apps",
        "Phone Support",
        "Custom Reports"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For large schools and multi-campus institutions",
      features: [
        "All Professional features",
        "Multi-campus support",
        "Advanced Security",
        "API Integration",
        "Custom Development",
        "Dedicated Support",
        "On-site Training"
      ],
      popular: false
    }
  ]

  const testimonials = [
    {
      name: "Dr. Priya Sharma",
      role: "Principal, Delhi Public School",
      image: "/testimonials/priya-sharma.jpg",
      content: "UniERP has transformed how we manage our school. The system is intuitive, comprehensive, and has significantly reduced our administrative burden. Parent satisfaction has increased by 40%.",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      role: "IT Head, Ryan International School",
      image: "/testimonials/rajesh-kumar.jpg", 
      content: "The technical support and implementation process was seamless. Our teachers adapted to the system quickly, and we've seen a 60% reduction in paperwork.",
      rating: 5
    },
    {
      name: "Meera Patel",
      role: "Administrator, Kendriya Vidyalaya",
      image: "/testimonials/meera-patel.jpg",
      content: "The fee management and parent communication features are outstanding. We've eliminated manual fee collection completely and parents love the real-time updates.",
      rating: 5
    }
  ]

  const faqs = [
    {
      question: "How long does implementation take?",
      answer: "Typical implementation takes 2-4 weeks depending on school size and data migration requirements. We provide comprehensive training and support throughout the process."
    },
    {
      question: "Is data migration included?",
      answer: "Yes, we provide free data migration from your existing systems including student records, fee data, and academic information."
    },
    {
      question: "What about mobile access?",
      answer: "We provide native mobile apps for iOS and Android, plus a responsive web interface that works perfectly on all devices."
    },
    {
      question: "How secure is our data?",
      answer: "We use bank-grade security with SSL encryption, regular backups, and comply with all data protection regulations including GDPR."
    },
    {
      question: "Do you provide training?",
      answer: "Yes, we provide comprehensive training for all users including administrators, teachers, and support staff. Online and on-site training options available."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <Award className="h-8 w-8 text-blue-600 mr-2" />
                <span className="text-blue-600 font-semibold">Trusted by 2000+ Schools</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
                Complete School
                <span className="text-blue-600"> Management</span>
                <br />Solution
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Transform your school operations with our comprehensive ERP system. 
                Manage students, staff, academics, finances, and more - all in one powerful platform 
                designed specifically for Indian schools.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/demo/school-management">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/demo/schedule">
                  <Button variant="outline" className="px-8 py-3 text-lg">
                    <Play className="mr-2 h-5 w-5" />
                    Watch Demo
                  </Button>
                </Link>
                <Link href="/resources/school-management-brochure.pdf">
                  <Button variant="ghost" className="px-8 py-3 text-lg">
                    <Download className="mr-2 h-5 w-5" />
                    Download Brochure
                  </Button>
                </Link>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  Free Setup & Migration
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  24/7 Support
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  No Setup Fee
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6">
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <Monitor className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600">Interactive Dashboard Preview</p>
                    <Link href="/demo/dashboard">
                      <Button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white">
                        View Live Demo
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-semibold">
                ⭐ 4.9/5 Rating
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-medium text-blue-600 mb-2">2000+</div>
              <div className="text-gray-600">Schools Using UniERP</div>
            </div>
            <div>
              <div className="text-4xl font-medium text-blue-600 mb-2">800K+</div>
              <div className="text-gray-600">Students Managed</div>
            </div>
            <div>
              <div className="text-4xl font-medium text-blue-600 mb-2">40K+</div>
              <div className="text-gray-600">Teachers Connected</div>
            </div>
            <div>
              <div className="text-4xl font-medium text-blue-600 mb-2">99.9%</div>
              <div className="text-gray-600">System Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Complete School Management Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to run your school efficiently in one integrated platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <feature.icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <div className="space-y-2 mb-4">
                  {feature.details.slice(0, 3).map((detail, detailIndex) => (
                    <div key={detailIndex} className="flex items-center text-sm text-gray-500">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      {detail}
                    </div>
                  ))}
                </div>
                <Link href={feature.link}>
                  <Button variant="outline" className="w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Built with Modern Technology
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Reliable, secure, and scalable technology stack for your school's future
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {techStack.map((tech, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <tech.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{tech.title}</h3>
                <p className="text-gray-600">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Why Choose Our School Management System?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Transform your school administration with modern technology that saves time, 
                reduces costs, and improves educational outcomes.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/case-studies/school-management">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    View Case Studies
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">ROI Calculator</h3>
                <p className="text-gray-600 mb-6">See how much you can save with UniERP</p>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Administrative Time Saved:</span>
                    <span className="font-semibold text-green-600">50%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Paper Cost Reduction:</span>
                    <span className="font-semibold text-green-600">80%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Parent Satisfaction:</span>
                    <span className="font-semibold text-green-600">+40%</span>
                  </div>
                </div>
                <Link href="/roi-calculator">
                  <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white">
                    Calculate Your Savings
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your school size and requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((plan, index) => (
              <div key={index} className={`bg-white rounded-2xl shadow-lg border-2 p-8 relative ${plan.popular ? 'border-blue-500 scale-105' : 'border-gray-200'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-medium text-gray-900 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center mb-2">
                    <span className="text-4xl font-medium text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 ml-1">{plan.period}</span>
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href={`/signup?plan=${plan.name.toLowerCase()}`}>
                  <Button className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'}`}>
                    Get Started
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              What Schools Say About Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by thousands of schools across India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-6">"{testimonial.content}"</blockquote>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                    <UserCheck className="h-6 w-6 text-gray-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Get answers to common questions about our school management system
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Still have questions?</p>
            <Link href="/contact">
              <Button variant="outline" className="mr-4">
                <Mail className="mr-2 h-4 w-4" />
                Contact Support
              </Button>
            </Link>
            <Link href="/demo/schedule">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Phone className="mr-2 h-4 w-4" />
                Schedule a Call
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Ready to Transform Your School?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of schools already using UniERP to streamline their operations 
            and improve educational outcomes. Start your free trial today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/demo/school-management">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 text-lg">
                <Phone className="mr-2 h-5 w-5" />
                Contact Sales
              </Button>
            </Link>
          </div>
          <div className="mt-8 flex items-center justify-center space-x-8 text-blue-100">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              Free Setup & Migration
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              30-Day Money Back Guarantee
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              24/7 Support
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
