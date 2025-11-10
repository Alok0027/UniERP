import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  UserCheck, 
  ArrowRight, 
  CheckCircle,
  Users,
  Award,
  BarChart3,
  Calendar,
  BookOpen,
  Target,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Shield,
  Clock,
  Heart,
  GraduationCap,
  FileText,
  Settings
} from 'lucide-react'

export default function SchoolFacultyStaffPage() {
  const features = [
    {
      icon: Users,
      title: "Teacher Recruitment & Onboarding",
      description: "Comprehensive recruitment process with qualification verification, interview management, and structured onboarding programs",
      details: [
        "Streamlined teacher recruitment and application process",
        "Qualification verification and credential validation",
        "Interview scheduling and evaluation management",
        "Background check and reference verification",
        "Structured onboarding and orientation programs",
        "Probationary period tracking and evaluation"
      ]
    },
    {
      icon: Award,
      title: "Performance Management & Evaluation",
      description: "Advanced performance tracking with regular evaluations, goal setting, and professional growth planning",
      details: [
        "Regular performance evaluation and feedback system",
        "Goal setting and achievement tracking",
        "Classroom observation and teaching assessment",
        "Student feedback integration and analysis",
        "Peer review and collaborative evaluation",
        "Performance improvement planning and support"
      ]
    },
    {
      icon: BookOpen,
      title: "Professional Development & Training",
      description: "Comprehensive training programs with skill development, certification tracking, and career advancement support",
      details: [
        "Professional development program management",
        "Training workshop coordination and tracking",
        "Certification and credential management",
        "Skill assessment and competency development",
        "Career advancement planning and mentoring",
        "External training opportunity identification"
      ]
    },
    {
      icon: Calendar,
      title: "Attendance & Leave Management",
      description: "Advanced attendance tracking with leave management, substitute coordination, and workload optimization",
      details: [
        "Digital attendance tracking and monitoring",
        "Leave application and approval workflow",
        "Substitute teacher coordination and scheduling",
        "Workload distribution and optimization",
        "Overtime tracking and compensation management",
        "Holiday and vacation planning integration"
      ]
    },
    {
      icon: BarChart3,
      title: "HR Analytics & Reporting",
      description: "Comprehensive HR analytics with performance insights, retention analysis, and workforce planning",
      details: [
        "Teacher performance analytics and insights",
        "Retention analysis and turnover tracking",
        "Workforce planning and capacity analysis",
        "Salary and compensation benchmarking",
        "Professional development impact assessment",
        "HR compliance and regulatory reporting"
      ]
    },
    {
      icon: Shield,
      title: "Compliance & Documentation",
      description: "Complete compliance management with document tracking, regulatory requirements, and audit preparation",
      details: [
        "Regulatory compliance tracking and monitoring",
        "Document management and digital archiving",
        "Certification renewal and reminder system",
        "Audit preparation and compliance reporting",
        "Policy management and implementation tracking",
        "Legal requirement adherence and documentation"
      ]
    }
  ]

  const staffCategories = [
    {
      title: "Teaching Faculty",
      description: "Core academic teaching staff",
      features: ["Subject teachers", "Class coordinators", "Department heads", "Special educators"],
      icon: GraduationCap,
      color: "indigo"
    },
    {
      title: "Administrative Staff",
      description: "School administration and support",
      features: ["Principal/Vice Principal", "Administrative officers", "Office staff", "IT support"],
      icon: Settings,
      color: "blue"
    },
    {
      title: "Support Staff",
      description: "Operational and maintenance support",
      features: ["Lab assistants", "Library staff", "Maintenance", "Security"],
      icon: Users,
      color: "green"
    },
    {
      title: "Specialized Staff",
      description: "Specialized services and support",
      features: ["Counselors", "Nurses", "Sports coaches", "Activity coordinators"],
      icon: Heart,
      color: "purple"
    }
  ]

  const benefits = [
    {
      title: "Teacher Retention",
      description: "High teacher retention through professional development and support",
      icon: Heart,
      metric: "93%"
    },
    {
      title: "Performance Improvement",
      description: "Significant improvement in teaching effectiveness and student outcomes",
      icon: TrendingUp,
      metric: "85%"
    },
    {
      title: "Compliance Rate",
      description: "Perfect compliance with educational and regulatory requirements",
      icon: Shield,
      metric: "100%"
    },
    {
      title: "Administrative Efficiency",
      description: "Streamlined HR processes and administrative task automation",
      icon: Clock,
      metric: "78%"
    }
  ]

  const useCases = [
    {
      title: "Ryan International School Group",
      challenge: "Managing 5,000+ faculty across 135 schools with standardized HR processes, performance evaluation, and professional development",
      solution: "Implemented comprehensive HR management system with centralized recruitment, performance tracking, and training coordination",
      results: [
        "Streamlined HR management for 5,000+ faculty",
        "Improved teacher retention by 88%",
        "Enhanced performance evaluation efficiency by 85%",
        "Standardized professional development across all schools"
      ]
    },
    {
      title: "Amity International Schools",
      challenge: "Coordinating professional development and performance management for 3,000+ teachers across 25 schools with diverse curricula",
      solution: "Deployed integrated HR platform with performance analytics, training management, and career development tracking",
      results: [
        "Unified HR management across 25 schools",
        "Improved teacher performance by 82%",
        "Enhanced professional development participation by 90%",
        "Achieved 95% teacher satisfaction rate"
      ]
    },
    {
      title: "Delhi Public School Society",
      challenge: "Managing recruitment and retention challenges for 8,000+ faculty across 200+ schools with varying local requirements",
      solution: "Implemented scalable HR system with automated recruitment, performance management, and retention analytics",
      results: [
        "Efficient recruitment for 8,000+ faculty positions",
        "Reduced recruitment time by 70%",
        "Improved teacher retention by 85%",
        "Enhanced HR compliance across all schools"
      ]
    }
  ]

  const integrations = [
    { name: "Payroll Systems", description: "Integration with salary processing and compensation management" },
    { name: "Attendance Platforms", description: "Biometric and digital attendance tracking systems" },
    { name: "Training Platforms", description: "Professional development and online learning integration" },
    { name: "Performance Management", description: "Evaluation and goal tracking system integration" },
    { name: "Compliance Systems", description: "Regulatory compliance and certification tracking" },
    { name: "Communication Tools", description: "Staff communication and collaboration platforms" },
    { name: "Analytics Platforms", description: "HR analytics and workforce planning tools" },
    { name: "Document Management", description: "Digital document storage and management systems" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-6">
              <UserCheck className="h-8 w-8 text-indigo-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              K-12 Faculty & Staff
              <span className="block text-indigo-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform K-12 HR management with comprehensive recruitment, performance tracking, 
              and professional development systems. Achieve 93% retention with 85% performance improvement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3">
                <Link href="/demo/school-erp" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-3">
                <Link href="/contact">Schedule Demo</Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span>4.8/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span>HR Excellence</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-indigo-500" />
                <span>Teacher Success</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Complete HR Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive K-12 faculty and staff management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-1 mr-2 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staff Categories Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Staff Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete coverage of all K-12 educational and administrative positions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {staffCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className={`flex items-center justify-center w-12 h-12 bg-${category.color}-100 rounded-lg mb-4 mx-auto`}>
                  <category.icon className={`h-6 w-6 text-${category.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{category.title}</h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <ul className="space-y-2">
                  {category.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Measurable HR Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in teacher retention and performance
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-medium text-indigo-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Leading School Groups
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How major K-12 institutions have transformed their HR management
            </p>
          </div>
          
          <div className="space-y-12">
            {useCases.map((useCase, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-medium text-gray-900 mb-4">{useCase.title}</h3>
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-700 mb-2">Challenge:</h4>
                      <p className="text-gray-600">{useCase.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-2">Solution:</h4>
                      <p className="text-gray-600">{useCase.solution}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-4">Results:</h4>
                    <ul className="space-y-3">
                      {useCase.results.map((result, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                          <span className="text-gray-600">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive System Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with essential HR and educational management systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                <Zap className="h-6 w-6 text-indigo-500 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">{integration.name}</h4>
                  <p className="text-sm text-gray-600">{integration.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Empower Your Educational Team
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join leading schools that have transformed their HR management with comprehensive recruitment, performance tracking, and professional development systems
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-erp">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-indigo-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with HR Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
