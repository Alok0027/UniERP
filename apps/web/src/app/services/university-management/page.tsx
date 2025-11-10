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
  Globe,
  Database,
  Zap,
  Play,
  Download,
  Phone,
  Mail,
  Award,
  Target,
  TrendingUp,
  Monitor,
  Tablet,
  Clock,
  Heart,
  Camera,
  Bell,
  MessageSquare,
  Smartphone,
  Cloud,
  Lock
} from 'lucide-react'

export default function UniversityManagementPage() {
  const features = [
    {
      icon: Users,
      title: "Student Lifecycle Management",
      description: "Complete management from admission to alumni engagement with comprehensive tracking, analytics, and personalized learning paths",
      link: "/services/university-management/student-lifecycle",
      details: [
        "Digital admission process with merit-based selection",
        "Comprehensive student profiles with academic history", 
        "Parent and guardian information management"
      ]
    },
    {
      icon: Calendar,
      title: "Academic Planning & Scheduling",
      description: "Advanced semester planning, timetable management, and course scheduling with conflict resolution and resource optimization",
      link: "/services/university-management/academic-planning",
      details: [
        "Automated timetable generation with conflict resolution",
        "Semester and course planning with credit management",
        "Faculty workload distribution and optimization"
      ]
    },
    {
      icon: BookOpen,
      title: "Curriculum & CBCS Management", 
      description: "Complete CBCS support with elective management, credit tracking, and outcome-based education implementation",
      link: "/services/university-management/curriculum",
      details: [
        "CBCS curriculum design and implementation",
        "Course outcome and program outcome mapping",
        "Elective subject management and student selection"
      ]
    },
    {
      icon: FileText,
      title: "Examination & Assessment System",
      description: "Comprehensive exam management with automated SGPA/CGPA calculation, online assessments, and detailed analytics",
      link: "/services/university-management/examination",
      details: [
        "Online and offline examination support",
        "Automated SGPA/CGPA calculation with CBCS",
        "Question bank management with difficulty levels"
      ]
    },
    {
      icon: CreditCard,
      title: "Fee & Financial Management",
      description: "Multi-tier fee structures, scholarship management, and comprehensive financial tracking with automated reporting",
      link: "/services/university-management/fee-management",
      details: [
        "Multi-tier fee structures with scholarship integration",
        "Online payment gateway with multiple options",
        "Financial reporting and budget management"
      ]
    },
    {
      icon: Building,
      title: "Hostel & Transport Management",
      description: "Complete residential facility and transportation management with room allocation, mess management, and route optimization",
      link: "/services/university-management/hostel-transport",
      details: [
        "Hostel room allocation and management",
        "Transport route optimization and tracking",
        "Mess management with meal planning"
      ]
    },
    {
      icon: UserCheck,
      title: "Faculty & Staff Management",
      description: "Comprehensive HR management with performance tracking, workload management, and professional development",
      link: "/services/university-management/faculty-staff",
      details: [
        "Faculty recruitment and onboarding",
        "Performance evaluation and appraisal",
        "Professional development tracking"
      ]
    },
    {
      icon: Trophy,
      title: "Placement & Career Services",
      description: "Complete placement management with company partnerships, job tracking, career guidance, and alumni networking",
      link: "/services/university-management/placement",
      details: [
        "Company partnership and recruitment drives",
        "Student career guidance and counseling",
        "Alumni network and mentorship programs"
      ]
    },
    {
      icon: Database,
      title: "Advanced Analytics & BI",
      description: "Enterprise-grade business intelligence, predictive analytics, and institutional research capabilities",
      link: "/services/university-management/analytics",
      details: [
        "Real-time institutional dashboards and KPI tracking",
        "Predictive analytics for student success and retention",
        "Financial analytics and budget optimization",
        "Research impact analysis and trend identification",
        "Custom report builder with advanced visualization",
        "Data warehouse and ETL pipeline management"
      ]
    },
    {
      icon: Globe,
      title: "International Programs & Partnerships",
      description: "Comprehensive management of global partnerships, exchange programs, and international student services",
      link: "/services/university-management/international-programs",
      details: [
        "International partnership and MOU management",
        "Student exchange program coordination",
        "International student admission and visa tracking",
        "Global mobility and study abroad programs",
        "Cross-border collaboration and joint degree programs",
        "Cultural integration and support services"
      ]
    },
    {
      icon: UserCheck,
      title: "Faculty Excellence & Development",
      description: "Advanced faculty management with research tracking, performance evaluation, and professional development",
      link: "/services/university-management/faculty-excellence",
      details: [
        "Faculty recruitment and onboarding automation",
        "Research output tracking and impact measurement",
        "Performance evaluation with multi-dimensional criteria",
        "Professional development and training management",
        "Sabbatical and leave management system",
        "Faculty recognition and awards tracking"
      ]
    },
    {
      icon: Trophy,
      title: "Rankings & Reputation Management",
      description: "Strategic management of university rankings, reputation building, and continuous improvement initiatives",
      link: "/services/university-management/rankings",
      details: [
        "NIRF ranking data collection and optimization",
        "QS World University Rankings preparation",
        "THE World University Rankings compliance",
        "Subject-specific ranking management and tracking",
        "Reputation monitoring and improvement strategies",
        "Benchmark analysis and competitive intelligence"
      ]
    },
    {
      icon: Shield,
      title: "Enterprise Security & Governance",
      description: "Advanced security framework with governance, risk management, and compliance for large-scale operations",
      link: "/services/university-management/security-governance",
      details: [
        "Multi-layer security architecture and access control",
        "Data governance and privacy compliance (GDPR, FERPA)",
        "Risk management and business continuity planning",
        "Audit trails and compliance monitoring",
        "Identity and access management (IAM) system",
        "Cybersecurity incident response and management"
      ]
    }
  ]

  const benefits = [
    "Centralized management across multiple campuses and locations",
    "Advanced research and publication tracking with impact analysis",
    "International student and program management with visa tracking",
    "Comprehensive accreditation support for NAAC, NBA, NIRF rankings",
    "Real-time analytics and institutional research capabilities",
    "Scalable architecture supporting millions of student records",
    "Enterprise-grade security and data governance framework",
    "Global partnership and collaboration management",
    "Faculty excellence tracking and professional development",
    "Automated compliance reporting and quality assurance"
  ]

  const techStack = [
    {
      icon: Cloud,
      title: "Enterprise Cloud",
      description: "Scalable cloud infrastructure supporting millions of users"
    },
    {
      icon: Database,
      title: "Big Data Analytics",
      description: "Advanced data warehousing and business intelligence"
    },
    {
      icon: Lock,
      title: "Enterprise Security",
      description: "Multi-layer security with advanced threat protection"
    },
    {
      icon: Globe,
      title: "Global Accessibility",
      description: "Multi-language, multi-timezone support worldwide"
    }
  ]

  const pricing = [
    {
      name: "University Standard",
      price: "₹15",
      period: "/student/month",
      description: "For universities up to 10,000 students",
      features: [
        "Multi-Campus Management",
        "Student Lifecycle Management",
        "Basic Research Tracking",
        "Standard Analytics",
        "Email Support",
        "Mobile Applications"
      ],
      popular: false
    },
    {
      name: "University Professional",
      price: "₹25",
      period: "/student/month",
      description: "For large universities up to 50,000 students",
      features: [
        "All Standard features",
        "Advanced Research Management",
        "International Programs",
        "Accreditation Support",
        "Advanced Analytics & BI",
        "Priority Support",
        "Custom Integrations"
      ],
      popular: true
    },
    {
      name: "University Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For mega universities and multi-university systems",
      features: [
        "All Professional features",
        "Unlimited campuses",
        "Advanced Security & Governance",
        "Custom Development",
        "Dedicated Account Manager",
        "24/7 Premium Support",
        "On-site Implementation"
      ],
      popular: false
    }
  ]

  const testimonials = [
    {
      name: "Prof. Dr. Anita Sharma",
      role: "Vice Chancellor, Jawaharlal Nehru University",
      content: "UniERP has enabled us to manage our multi-campus university efficiently. The research management and international programs modules are exceptional. Our NIRF ranking improved significantly.",
      rating: 5
    },
    {
      name: "Dr. Rajesh Gupta",
      role: "Registrar, University of Mumbai",
      content: "The scalability and performance of UniERP is remarkable. Managing over 300,000 students across multiple affiliated colleges has never been easier.",
      rating: 5
    },
    {
      name: "Prof. Meera Krishnan",
      role: "Pro-Vice Chancellor, Anna University",
      content: "The accreditation support and analytics capabilities have transformed our institutional research. NAAC preparation became seamless with automated documentation.",
      rating: 5
    }
  ]

  const faqs = [
    {
      question: "Can it handle multiple campuses and affiliated colleges?",
      answer: "Yes, our system is designed for complex university structures with unlimited campuses, affiliated colleges, and departments with centralized administration and campus-specific customizations."
    },
    {
      question: "What about research and publication management?",
      answer: "We provide comprehensive research lifecycle management including project tracking, funding management, publication records, impact analysis, and intellectual property management."
    },
    {
      question: "Does it support international students and programs?",
      answer: "Absolutely. We include visa tracking, international partnership management, exchange programs, global mobility, and multi-language support for international operations."
    },
    {
      question: "How does it help with university rankings?",
      answer: "Our system automates data collection for NIRF, QS, THE rankings, provides benchmark analysis, tracks improvement initiatives, and generates ranking-specific reports."
    },
    {
      question: "What about data security for large-scale operations?",
      answer: "We provide enterprise-grade security with multi-layer architecture, data governance, privacy compliance, risk management, and cybersecurity incident response."
    }
  ]

  const stats = [
    { number: "100+", label: "Universities Served" },
    { number: "5M+", label: "Students Managed" },
    { number: "200K+", label: "Faculty & Staff" },
    { number: "50+", label: "Countries Supported" }
  ]

  const modules = [
    "Admission & Enrollment Management",
    "Academic Program Management",
    "Research & Innovation Tracking",
    "Faculty & Staff Management",
    "Financial Management & Budgeting",
    "Student Services & Support",
    "Alumni & Development",
    "Compliance & Accreditation",
    "International Affairs",
    "Campus Operations",
    "Library & Digital Resources",
    "Examination & Assessment"
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50 to-purple-100 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <Award className="h-8 w-8 text-indigo-600 mr-2" />
                <span className="text-indigo-600 font-semibold">Trusted by 100+ Universities</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
                Enterprise University
                <span className="text-indigo-600"> Management</span>
                <br />System
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Transform your university operations with our enterprise-grade ERP system. 
                Manage multi-campus environments, research activities, international programs, 
                and rankings with advanced analytics and global scalability.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/demo/university-management">
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 text-lg">
                    Request Demo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/demo/schedule">
                  <Button variant="outline" className="px-8 py-3 text-lg">
                    <Play className="mr-2 h-5 w-5" />
                    Watch Demo
                  </Button>
                </Link>
                <Link href="/resources/university-management-brochure.pdf">
                  <Button variant="ghost" className="px-8 py-3 text-lg">
                    <Download className="mr-2 h-5 w-5" />
                    Download Brochure
                  </Button>
                </Link>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  Multi-Campus Ready
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  NIRF Compliant
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  Global Scale
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6">
                <div className="aspect-video bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <Monitor className="h-16 w-16 text-indigo-600 mx-auto mb-4" />
                    <p className="text-gray-600">University Analytics Dashboard</p>
                    <Link href="/demo/university-dashboard">
                      <Button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white">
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
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-medium text-indigo-600 mb-2">{stat.number}</div>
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
              Enterprise University Management
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solution designed for the complexity of modern universities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.slice(0, 8).map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
                
                <div className="space-y-2 mb-4">
                  {feature.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-xs text-gray-600">{detail}</span>
                    </div>
                  ))}
                </div>
                
                <Link href={feature.link} className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-normal text-sm">
                  Learn More <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Complete University Operations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              All modules integrated into one powerful platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => (
              <div key={index} className="flex items-center p-4 bg-white rounded-lg shadow-md border border-gray-100">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-gray-700 font-normal">{module}</span>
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
                Built for University Scale
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Handle the complexity of university operations with advanced features 
                designed for large-scale educational institutions.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-2xl">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg text-gray-700 mb-4">
                  "UniERP has enabled us to manage our multi-campus university efficiently. 
                  The research management and international programs modules are exceptional."
                </blockquote>
                <div className="text-sm text-gray-500">
                  - Prof. Dr. Anita Sharma, Vice Chancellor<br />
                  Jawaharlal Nehru University, Delhi
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Enterprise-Grade Technology
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built with modern technology stack for scalability, security, and performance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">High Performance</h3>
              <p className="text-gray-600">Optimized for handling millions of records and concurrent users</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Bank-Grade Security</h3>
              <p className="text-gray-600">Advanced encryption, audit trails, and compliance features</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Advanced Analytics</h3>
              <p className="text-gray-600">AI-powered insights and predictive analytics for decision making</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Transform Your University Operations
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join leading universities worldwide that trust UniERP for their 
            comprehensive management needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-3 text-lg">
              Schedule Consultation
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-indigo-600 px-8 py-3 text-lg">
              View Case Studies
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
