import { Button } from '@college-erp/ui'
import Link from 'next/link'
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
  Building,
  UserCheck,
  Trophy,
  Play,
  Download,
  Phone,
  Mail,
  Award,
  Target,
  Zap,
  Globe,
  Smartphone,
  Cloud,
  Database,
  Lock,
  TrendingUp,
  Monitor,
  Tablet,
  Clock,
  Heart,
  Camera,
  Bell,
  MessageSquare
} from 'lucide-react'

export default function CollegeManagementPage() {
  const features = [
    {
      icon: Users,
      title: "Student Lifecycle Management",
      description: "Complete management from admission to alumni engagement with comprehensive tracking, analytics, and personalized learning paths",
      link: "/services/college-management/student-lifecycle",
      details: [
        "Digital admission process with merit-based selection",
        "Comprehensive student profiles with academic history",
        "Parent and guardian information management",
        "Health records and emergency contact details",
        "Academic progress tracking with CBCS support",
        "Seamless alumni transition and engagement tracking"
      ]
    },
    {
      icon: Calendar,
      title: "Academic Planning & Scheduling",
      description: "Advanced semester planning, timetable management, and course scheduling with conflict resolution and resource optimization",
      link: "/services/college-management/academic-planning",
      details: [
        "Automated timetable generation with conflict resolution",
        "Semester and course planning with credit management",
        "Faculty workload distribution and optimization",
        "Classroom and lab resource allocation",
        "Elective subject management and student preferences",
        "Academic calendar management with event scheduling"
      ]
    },
    {
      icon: BookOpen,
      title: "Curriculum & CBCS Management",
      description: "Complete CBCS support with elective management, credit tracking, and outcome-based education implementation",
      link: "/services/college-management/curriculum-management",
      details: [
        "CBCS curriculum design and implementation",
        "Course outcome and program outcome mapping",
        "Elective subject management and student selection",
        "Credit transfer and lateral entry support",
        "Syllabus management with regular updates",
        "Assessment pattern configuration and tracking"
      ]
    },
    {
      icon: FileText,
      title: "Examination & Assessment System",
      description: "Comprehensive exam management with automated SGPA/CGPA calculation, online assessments, and detailed analytics",
      link: "/services/college-management/examination-system",
      details: [
        "Online and offline examination support",
        "Automated SGPA/CGPA calculation with CBCS",
        "Question bank management with difficulty levels",
        "Hall ticket generation and seating arrangements",
        "Result processing with grade moderation",
        "Performance analytics and trend analysis"
      ]
    },
    {
      icon: CreditCard,
      title: "Fee & Financial Management",
      description: "Multi-tier fee structures, scholarship management, and comprehensive financial tracking with automated billing",
      link: "/services/college-management/fee-management",
      details: [
        "Complex fee structures with multiple categories",
        "Scholarship and financial aid management",
        "Online payment integration with multiple gateways",
        "Automated fee reminders and penalty calculation",
        "Financial reporting and budget tracking",
        "Integration with accounting and audit systems"
      ]
    },
    {
      icon: Building,
      title: "Hostel & Transport Management",
      description: "Complete residential facility and transportation management with room allocation, mess management, and route optimization",
      link: "/services/college-management/hostel-transport",
      details: [
        "Room allocation with preferences and availability",
        "Mess management with menu planning and billing",
        "Visitor management and security tracking",
        "Transport route optimization and student tracking",
        "Maintenance request management and tracking",
        "Safety and security incident reporting"
      ]
    },
    {
      icon: UserCheck,
      title: "Faculty & Staff Management",
      description: "Comprehensive HR management with recruitment, performance tracking, payroll, and professional development",
      link: "/services/college-management/faculty-management",
      details: [
        "Faculty recruitment and onboarding process",
        "Performance evaluation and appraisal system",
        "Payroll management with statutory compliance",
        "Leave management and attendance tracking",
        "Professional development and training tracking",
        "Research and publication management"
      ]
    },
    {
      icon: Trophy,
      title: "Placement & Career Services",
      description: "Complete placement management with company relations, job matching, and career development tracking",
      link: "/services/college-management/placement-management",
      details: [
        "Company database and relationship management",
        "Job posting and application management",
        "Student skill assessment and career guidance",
        "Placement drive coordination and scheduling",
        "Offer management and acceptance tracking",
        "Alumni career progression and success tracking"
      ]
    }
  ]

  const benefits = [
    "Streamline admission processes with merit-based online applications",
    "Automate CBCS-compliant attendance and academic tracking",
    "Manage multiple departments and courses with integrated workflows",
    "Comprehensive hostel, transport, and campus facility management",
    "Generate automated compliance reports for UGC/AICTE/NAAC",
    "Enable seamless parent-student-faculty communication portals",
    "Advanced placement and career services management",
    "Research and publication tracking for faculty",
    "Financial aid and scholarship management system",
    "Real-time analytics and performance dashboards"
  ]

  const techStack = [
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description: "Scalable AWS/Azure hosting for large student populations"
    },
    {
      icon: Smartphone,
      title: "Mobile Applications",
      description: "Native apps for students, faculty, and parents"
    },
    {
      icon: Database,
      title: "Advanced Database",
      description: "PostgreSQL with optimized queries for complex operations"
    },
    {
      icon: Lock,
      title: "Enterprise Security",
      description: "Multi-layer security with role-based access control"
    }
  ]

  const pricing = [
    {
      name: "Standard",
      price: "₹8",
      period: "/student/month",
      description: "Perfect for colleges up to 2000 students",
      features: [
        "Complete Student Management",
        "CBCS Academic Management",
        "Basic Examination System",
        "Fee Management",
        "Faculty Management",
        "Email Support"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "₹12",
      period: "/student/month",
      description: "Ideal for large colleges up to 5000 students",
      features: [
        "All Standard features",
        "Advanced Analytics",
        "Placement Management",
        "Hostel & Transport",
        "Mobile Applications",
        "Phone Support",
        "Custom Reports"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For universities and multi-campus institutions",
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
      name: "Dr. Rajesh Kumar",
      role: "Principal, St. Xavier's College, Mumbai",
      content: "UniERP has revolutionized our college management. From admissions to placements, everything is now streamlined and efficient. The CBCS support is exceptional.",
      rating: 5
    },
    {
      name: "Prof. Anita Sharma",
      role: "Dean, Delhi College of Engineering",
      content: "The placement management module has transformed our career services. We've seen a 40% increase in placement rates since implementation.",
      rating: 5
    },
    {
      name: "Dr. Suresh Patel",
      role: "Registrar, Gujarat University",
      content: "The examination system with automated SGPA/CGPA calculation has saved us countless hours. The compliance reporting is a game-changer.",
      rating: 5
    }
  ]

  const faqs = [
    {
      question: "Does it support CBCS (Choice Based Credit System)?",
      answer: "Yes, our system is fully CBCS compliant with support for credit calculations, elective management, SGPA/CGPA calculations, and outcome-based education mapping."
    },
    {
      question: "Can it handle multiple departments and courses?",
      answer: "Absolutely. Our system is designed for complex college structures with multiple departments, courses, specializations, and inter-departmental electives."
    },
    {
      question: "What about UGC/AICTE compliance?",
      answer: "We provide automated compliance reporting for UGC, AICTE, and NAAC requirements including student-teacher ratios, infrastructure reports, and academic audits."
    },
    {
      question: "Is placement management included?",
      answer: "Yes, we include comprehensive placement management with company relations, job matching, placement drives, and career tracking features."
    },
    {
      question: "Can it handle hostel and transport management?",
      answer: "Yes, our system includes complete hostel management (room allocation, mess management) and transport management (route optimization, student tracking)."
    }
  ]

  const stats = [
    { number: "500+", label: "Colleges Using UniERP" },
    { number: "1M+", label: "Students Managed" },
    { number: "50K+", label: "Faculty Members" },
    { number: "99.9%", label: "System Uptime" }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-blue-100 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <Award className="h-8 w-8 text-purple-600 mr-2" />
                <span className="text-purple-600 font-semibold">Trusted by 500+ Colleges</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
                Complete College
                <span className="text-purple-600"> Management</span>
                <br />Solution
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Transform your college operations with our comprehensive ERP system designed 
                specifically for higher education. Manage academics, admissions, placements, 
                and campus operations with CBCS compliance and UGC/AICTE reporting.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/demo/college-management">
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 text-lg">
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
                <Link href="/resources/college-management-brochure.pdf">
                  <Button variant="ghost" className="px-8 py-3 text-lg">
                    <Download className="mr-2 h-5 w-5" />
                    Download Brochure
                  </Button>
                </Link>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  CBCS Compliant
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  UGC/AICTE Ready
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  Free Migration
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6">
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <Monitor className="h-16 w-16 text-purple-600 mx-auto mb-4" />
                    <p className="text-gray-600">College Dashboard Preview</p>
                    <Link href="/demo/college-dashboard">
                      <Button className="mt-4 bg-purple-600 hover:bg-purple-700 text-white">
                        View Live Demo
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-semibold">
                ⭐ 4.8/5 Rating
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-medium text-purple-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Complete College Management Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From admissions to alumni management, handle every aspect of college operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors">
                  <feature.icon className="h-6 w-6 text-purple-600 group-hover:text-white transition-colors" />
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
                  <Button variant="outline" className="w-full group-hover:bg-purple-600 group-hover:text-white group-hover:border-purple-600">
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
              Enterprise-Grade Technology
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built for scalability, security, and performance to handle large college operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {techStack.map((tech, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <tech.icon className="h-8 w-8 text-purple-600" />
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
                Why Choose Our College Management System?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Built specifically for Indian colleges with compliance to UGC, AICTE, and NEP 2020 guidelines. 
                Streamline operations and enhance educational quality.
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
                <Link href="/case-studies/college-management">
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                    View Case Studies
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">College Success Metrics</h3>
                <p className="text-gray-600 mb-6">See the impact on your college operations</p>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Placement Rate Increase:</span>
                    <span className="font-semibold text-green-600">40%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Administrative Efficiency:</span>
                    <span className="font-semibold text-green-600">60%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Student Satisfaction:</span>
                    <span className="font-semibold text-green-600">+45%</span>
                  </div>
                </div>
                <Link href="/roi-calculator">
                  <Button className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white">
                    Calculate Your ROI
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
              Transparent Pricing for Colleges
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your college size and requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((plan, index) => (
              <div key={index} className={`bg-white rounded-2xl shadow-lg border-2 p-8 relative ${plan.popular ? 'border-purple-500 scale-105' : 'border-gray-200'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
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
                  <Button className={`w-full ${plan.popular ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'}`}>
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
              What Colleges Say About Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by hundreds of colleges across India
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
              Get answers to common questions about our college management system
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
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                <Phone className="mr-2 h-4 w-4" />
                Schedule a Call
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
            Regulatory Compliance Made Easy
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Built-in compliance features for Indian educational regulations
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">UGC Compliance</h3>
              <p className="text-gray-600">Automated reporting for University Grants Commission requirements</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">AICTE Standards</h3>
              <p className="text-gray-600">Technical education compliance and accreditation support</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">NEP 2020</h3>
              <p className="text-gray-600">Aligned with National Education Policy guidelines</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Ready to Transform Your College?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of colleges already using UniERP to enhance their educational 
            operations and student outcomes. Start your free trial today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/demo/college-management">
              <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3 text-lg">
                <Phone className="mr-2 h-5 w-5" />
                Contact Sales
              </Button>
            </Link>
          </div>
          <div className="mt-8 flex items-center justify-center space-x-8 text-purple-100">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              CBCS Compliant
            </div>
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              Free Data Migration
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
