import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Users, 
  ArrowRight, 
  CheckCircle,
  UserCheck,
  TrendingUp,
  Award,
  Calendar,
  BookOpen,
  BarChart3,
  Clock,
  Target,
  Star,
  Zap,
  Play,
  Phone,
  GraduationCap,
  FileText,
  Settings,
  Shield
} from 'lucide-react'

export default function FacultyManagementPage() {
  const features = [
    {
      icon: UserCheck,
      title: "Smart Recruitment & Onboarding",
      description: "Comprehensive recruitment process with automated screening, interview management, and digital onboarding",
      details: [
        "AI-powered resume screening and candidate matching",
        "Automated interview scheduling and coordination",
        "Digital offer letter generation and acceptance",
        "Comprehensive background verification process",
        "Structured onboarding with document management",
        "Probation period tracking and evaluation"
      ]
    },
    {
      icon: BarChart3,
      title: "Performance Management System",
      description: "360-degree performance evaluation with goal setting, continuous feedback, and development planning",
      details: [
        "Multi-dimensional performance assessment framework",
        "Goal setting and OKR (Objectives and Key Results) tracking",
        "Peer review and student feedback integration",
        "Continuous performance monitoring and alerts",
        "Performance improvement plan (PIP) management",
        "Annual appraisal automation with analytics"
      ]
    },
    {
      icon: BookOpen,
      title: "Professional Development & Training",
      description: "Comprehensive faculty development with training programs, certification tracking, and career progression",
      details: [
        "Training need identification and program planning",
        "Internal and external training coordination",
        "Professional certification and license tracking",
        "Conference and workshop attendance management",
        "Research publication and patent tracking",
        "Career progression pathway planning"
      ]
    },
    {
      icon: Calendar,
      title: "Workload & Schedule Management",
      description: "Intelligent workload distribution with teaching assignments, research allocation, and administrative duties",
      details: [
        "Teaching load calculation and optimization",
        "Research project allocation and tracking",
        "Administrative duty assignment and rotation",
        "Leave management with substitute arrangements",
        "Overtime and compensation tracking",
        "Faculty availability and preference management"
      ]
    },
    {
      icon: Award,
      title: "Recognition & Rewards System",
      description: "Comprehensive recognition program with awards, incentives, and achievement tracking",
      details: [
        "Teaching excellence award nominations",
        "Research achievement recognition system",
        "Student feedback-based appreciation",
        "Peer nomination and recognition programs",
        "Performance-based incentive calculation",
        "Long service and milestone recognition"
      ]
    },
    {
      icon: Settings,
      title: "Administrative & Compliance Management",
      description: "Complete administrative support with compliance tracking, documentation, and regulatory requirements",
      details: [
        "Regulatory compliance monitoring (UGC, AICTE)",
        "Faculty qualification verification and updates",
        "Mandatory training and certification compliance",
        "Document management and archival system",
        "Grievance handling and resolution tracking",
        "Exit interview and knowledge transfer process"
      ]
    }
  ]

  const staffCategories = [
    {
      title: "Teaching Faculty",
      description: "Academic staff including professors, associate professors, and assistant professors",
      features: ["Academic qualifications", "Teaching assignments", "Research activities", "Student mentoring"],
      icon: GraduationCap,
      color: "indigo"
    },
    {
      title: "Administrative Staff",
      description: "Non-teaching staff supporting college operations and administration",
      features: ["Administrative roles", "Support functions", "Process management", "Student services"],
      icon: FileText,
      color: "blue"
    },
    {
      title: "Technical Staff",
      description: "Laboratory technicians, IT support, and specialized technical personnel",
      features: ["Lab management", "Equipment maintenance", "Technical support", "Safety compliance"],
      icon: Settings,
      color: "green"
    },
    {
      title: "Support Staff",
      description: "Maintenance, security, and other essential support personnel",
      features: ["Facility maintenance", "Security services", "Housekeeping", "Transport services"],
      icon: Shield,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "90% Retention Rate",
      description: "Improved faculty retention through comprehensive support and development",
      icon: Target,
      metric: "90%"
    },
    {
      title: "75% Time Savings",
      description: "Reduced administrative workload through automation and digital processes",
      icon: Clock,
      metric: "75%"
    },
    {
      title: "Performance Improvement",
      description: "Enhanced faculty performance through structured evaluation and development",
      icon: TrendingUp,
      metric: "35%"
    },
    {
      title: "Satisfaction Score",
      description: "High faculty satisfaction through transparent and fair management practices",
      icon: Award,
      metric: "4.6/5"
    }
  ]

  const useCases = [
    {
      title: "Indian Institute of Science (IISc)",
      challenge: "Managing 500+ faculty members across diverse departments with complex research requirements and international collaborations",
      solution: "Implemented comprehensive faculty management system with research tracking, international collaboration support, and performance analytics",
      results: [
        "Streamlined management of 500+ faculty members",
        "Improved research collaboration tracking by 60%",
        "Enhanced faculty satisfaction scores by 40%",
        "Reduced administrative workload by 70%"
      ]
    },
    {
      title: "Tata Institute of Social Sciences",
      challenge: "Coordinating faculty development across multiple campuses with diverse academic programs and social research initiatives",
      solution: "Deployed integrated faculty development platform with multi-campus coordination and specialized program tracking",
      results: [
        "Unified faculty development across 4 campuses",
        "Increased professional development participation by 50%",
        "Improved teaching quality ratings by 30%",
        "Enhanced research output by 45%"
      ]
    },
    {
      title: "Ashoka University",
      challenge: "Managing international faculty recruitment and retention with complex visa requirements and cultural integration",
      solution: "Implemented specialized international faculty management with visa tracking, cultural integration, and global collaboration tools",
      results: [
        "Successfully managed 40% international faculty",
        "Improved international faculty retention by 35%",
        "Streamlined visa and compliance processes",
        "Enhanced global research collaborations by 60%"
      ]
    }
  ]

  const integrations = [
    { name: "HRMS Systems", description: "Integration with existing HR management and payroll systems" },
    { name: "Academic Management", description: "Seamless integration with academic planning and curriculum systems" },
    { name: "Research Platforms", description: "Integration with research management and publication tracking" },
    { name: "Learning Management", description: "LMS integration for faculty training and development programs" },
    { name: "Government Portals", description: "UGC, AICTE, and regulatory compliance integration" },
    { name: "Communication Tools", description: "Email, messaging, and collaboration platform integration" },
    { name: "Document Management", description: "Digital document storage and workflow management" },
    { name: "Analytics Platforms", description: "Advanced analytics and reporting integration" }
  ]

  const developmentPrograms = [
    "Teaching methodology and pedagogy training",
    "Research skills and grant writing workshops",
    "Technology integration and digital literacy",
    "Leadership and administrative skills development",
    "Industry collaboration and consulting opportunities",
    "International exchange and sabbatical programs",
    "Professional certification and continuing education",
    "Mentorship and coaching programs"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-6">
              <Users className="h-8 w-8 text-indigo-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Faculty & Staff
              <span className="block text-indigo-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your college's human resource management with comprehensive faculty development, performance tracking, 
              and administrative excellence. Achieve 90% retention rates with 75% reduction in administrative workload.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3">
                <Link href="/demo/college-management" className="flex items-center">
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
                <Award className="h-5 w-5 text-indigo-500" />
                <span>UGC Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span>GDPR Secure</span>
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
              Complete Faculty Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive faculty and staff management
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

      {/* Professional Development Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Professional Development Programs
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive faculty development with structured training programs and career advancement opportunities
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {developmentPrograms.map((program, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{program}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="space-y-6">
                <div className="text-center">
                  <h4 className="font-semibold text-gray-900 mb-2">Faculty Development Metrics</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <BookOpen className="h-12 w-12 text-indigo-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Training Participation:</span>
                        <span className="font-semibold text-indigo-600">87%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Skill Improvement:</span>
                        <span className="font-semibold text-green-600">4.3/5</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Career Advancement:</span>
                        <span className="font-semibold text-blue-600">65%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Satisfaction Score:</span>
                        <span className="font-semibold text-purple-600">4.6/5</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Staff Categories Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Staff Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete management for all types of college personnel
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {staffCategories.map((category, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Measurable HR Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in faculty satisfaction and operational efficiency
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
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
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Premier Institutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading universities have transformed their faculty management
            </p>
          </div>
          
          <div className="space-y-12">
            {useCases.map((useCase, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive System Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with essential HR and academic systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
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
            Empower Your Faculty Excellence
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have transformed their faculty management and achieved exceptional retention and satisfaction rates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/college-management">Start Free 30-Day Trial</Link>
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
