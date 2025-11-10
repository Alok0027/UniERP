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
  Smartphone,
  Cloud,
  Zap,
  UserCheck,
  Bus,
  Home,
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
  Database,
  Lock,
  Globe
} from 'lucide-react'

export default function SchoolERPPage() {
  const features = [
    {
      icon: Users,
      title: "Student Lifecycle Management",
      description: "Complete management from admission to alumni engagement with comprehensive tracking, analytics, and personalized learning paths",
      link: "/services/school-erp/student-lifecycle",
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
      link: "/services/school-erp/academic-planning",
      details: [
        "Automated timetable generation with conflict resolution",
        "Semester and course planning with credit management",
        "Faculty workload distribution and optimization"
      ]
    },
    {
      icon: BookOpen,
      title: "Curriculum & Assessment Management", 
      description: "Complete curriculum support with assessment management, progress tracking, and outcome-based education implementation",
      link: "/services/school-erp/curriculum",
      details: [
        "NCERT curriculum design and implementation",
        "Course outcome and learning objective mapping",
        "Continuous assessment and evaluation tracking"
      ]
    },
    {
      icon: FileText,
      title: "Examination & Assessment System",
      description: "Comprehensive exam management with automated grade calculation, online assessments, and detailed analytics",
      link: "/services/school-erp/examination",
      details: [
        "Online and offline examination support",
        "Automated grade calculation with percentage system",
        "Question bank management with difficulty levels"
      ]
    },
    {
      icon: CreditCard,
      title: "Fee & Financial Management",
      description: "Multi-tier fee structures, scholarship management, and comprehensive financial tracking with automated reporting",
      link: "/services/school-erp/fee-management",
      details: [
        "Multi-tier fee structures with scholarship integration",
        "Online payment gateway with multiple options",
        "Financial reporting and budget management"
      ]
    },
    {
      icon: Bus,
      title: "Transport & Safety Management",
      description: "Complete transportation management with route optimization, vehicle tracking, and comprehensive safety protocols",
      link: "/services/school-erp/transport",
      details: [
        "GPS-enabled vehicle tracking and monitoring",
        "Route optimization and student pickup management",
        "Driver management and safety compliance"
      ]
    },
    {
      icon: UserCheck,
      title: "Faculty & Staff Management",
      description: "Comprehensive HR management with performance tracking, workload management, and professional development",
      link: "/services/school-erp/faculty-staff",
      details: [
        "Faculty recruitment and onboarding",
        "Performance evaluation and appraisal",
        "Professional development tracking"
      ]
    },
    {
      icon: Award,
      title: "Activities & Achievement Tracking",
      description: "Complete extracurricular management with event planning, achievement tracking, and student development monitoring",
      link: "/services/school-erp/activities",
      details: [
        "Sports and cultural event management",
        "Student achievement and award tracking",
        "Club and society activity coordination"
      ]
    }
  ]

  const benefits = [
    "Paperless school operations with digital records",
    "Real-time parent-teacher communication",
    "Automated fee collection and tracking",
    "Smart attendance with multiple options",
    "Comprehensive student performance tracking",
    "Mobile app for all stakeholders"
  ]

  const stats = [
    { number: "2000+", label: "Schools Using ERP" },
    { number: "800K+", label: "Students Active" },
    { number: "40K+", label: "Teachers Connected" },
    { number: "1.5M+", label: "Parents Engaged" }
  ]

  const modules = [
    {
      title: "Core Academic Modules",
      items: [
        "Student Information System",
        "Attendance Management",
        "Academic Planning",
        "Examination & Results",
        "Timetable Management",
        "Library Management"
      ]
    },
    {
      title: "Administrative Modules",
      items: [
        "Fee Management",
        "Transport Management",
        "Hostel Management",
        "Inventory Management",
        "HR & Payroll",
        "Communication System"
      ]
    },
    {
      title: "Advanced Features",
      items: [
        "Mobile Applications",
        "Parent Portal",
        "Online Learning",
        "Report Generation",
        "Data Analytics",
        "Security & Backup"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-blue-100 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <Award className="h-8 w-8 text-green-600 mr-2" />
                <span className="text-green-600 font-semibold">Complete ERP Solution</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
                All-in-One School
                <span className="text-green-600"> ERP</span>
                <br />System
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Transform your school with our comprehensive Enterprise Resource Planning system. 
                Integrate all school operations - from admissions to alumni - in one powerful, 
                user-friendly platform designed for modern education.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/demo/school-erp">
                  <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg">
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
                <Link href="/resources/school-erp-brochure.pdf">
                  <Button variant="ghost" className="px-8 py-3 text-lg">
                    <Download className="mr-2 h-5 w-5" />
                    Download Brochure
                  </Button>
                </Link>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  Complete Integration
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  Mobile Ready
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  Cloud Based
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6">
                <div className="aspect-video bg-gradient-to-br from-green-100 to-blue-100 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <Monitor className="h-16 w-16 text-green-600 mx-auto mb-4" />
                    <p className="text-gray-600">School ERP Dashboard</p>
                    <Link href="/demo/school-erp-dashboard">
                      <Button className="mt-4 bg-green-600 hover:bg-green-700 text-white">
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
                <div className="text-3xl md:text-4xl font-medium text-green-600 mb-2">{stat.number}</div>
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
              Complete School ERP Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything your school needs in one integrated platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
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
              Comprehensive ERP Modules
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Modular design allows you to choose what your school needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {modules.map((module, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{module.title}</h3>
                <ul className="space-y-2">
                  {module.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Modern Technology Stack
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built with cutting-edge technology for reliability and performance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Cloud className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Cloud-Based</h3>
              <p className="text-gray-600">Secure cloud hosting with 99.9% uptime guarantee</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Mobile Ready</h3>
              <p className="text-gray-600">Native mobile apps for iOS and Android</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure</h3>
              <p className="text-gray-600">Bank-grade security with data encryption</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast</h3>
              <p className="text-gray-600">Optimized performance for quick response times</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Why Choose Our School ERP?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Transform your school operations with our comprehensive ERP solution 
                designed specifically for Indian schools.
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
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-2xl">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg text-gray-700 mb-4">
                  "Our school has been transformed since implementing UniERP. Parents are happier, 
                  teachers are more efficient, and our administrative work has reduced significantly."
                </blockquote>
                <div className="text-sm text-gray-500">
                  - Mrs. Priya Sharma, Principal<br />
                  Modern Public School, Bangalore
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
            Affordable Pricing for Every School
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Flexible pricing plans designed to fit schools of all sizes
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Basic Plan</h3>
              <div className="text-3xl font-medium text-green-600 mb-4">₹5/student/month</div>
              <p className="text-gray-600">Perfect for small schools up to 500 students</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-green-500">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Professional</h3>
              <div className="text-3xl font-medium text-green-600 mb-4">₹3/student/month</div>
              <p className="text-gray-600">Ideal for medium schools up to 2000 students</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Enterprise</h3>
              <div className="text-3xl font-medium text-green-600 mb-4">Custom Pricing</div>
              <p className="text-gray-600">For large schools and multi-campus institutions</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Ready to Digitize Your School?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join thousands of schools already using UniERP to streamline their operations 
            and enhance educational quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 text-lg">
              Start Free Trial Now
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 text-lg">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
