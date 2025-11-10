import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  UserCheck, 
  ArrowRight, 
  CheckCircle,
  Users,
  Award,
  BarChart3,
  Clock,
  Target,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Brain,
  Globe,
  Settings,
  Database,
  BookOpen,
  Shield,
  Calendar,
  FileText,
  Briefcase
} from 'lucide-react'

export default function FacultyStaffPage() {
  const features = [
    {
      icon: Users,
      title: "Faculty Lifecycle Management",
      description: "Complete faculty journey from recruitment to retirement with comprehensive profile and career tracking",
      details: [
        "Digital recruitment and onboarding process automation",
        "Comprehensive faculty profile with academic credentials",
        "Career progression tracking and promotion management",
        "Sabbatical and leave management with workflow approval",
        "Retirement planning and emeritus faculty support",
        "Faculty mobility and exchange program coordination"
      ]
    },
    {
      icon: BarChart3,
      title: "Performance & Evaluation System",
      description: "Multi-dimensional performance evaluation with research tracking, teaching assessment, and service recognition",
      details: [
        "360-degree performance evaluation with peer review",
        "Research output tracking and impact measurement",
        "Teaching effectiveness assessment and student feedback",
        "Service contribution evaluation and recognition",
        "Goal setting and achievement tracking system",
        "Performance improvement plans and mentoring support"
      ]
    },
    {
      icon: BookOpen,
      title: "Research & Publication Management",
      description: "Comprehensive research lifecycle management with publication tracking, funding, and collaboration support",
      details: [
        "Research project management and milestone tracking",
        "Publication database with impact factor analysis",
        "Grant and funding application management",
        "Research collaboration and partnership tracking",
        "Intellectual property and patent management",
        "Research ethics and compliance monitoring"
      ]
    },
    {
      icon: Calendar,
      title: "Workload & Schedule Management",
      description: "Intelligent workload distribution with teaching assignments, research time allocation, and service balance",
      details: [
        "Teaching load calculation and course assignment",
        "Research time allocation and project scheduling",
        "Administrative service and committee assignment",
        "Work-life balance monitoring and optimization",
        "Flexible scheduling and remote work support",
        "Workload equity analysis and redistribution"
      ]
    },
    {
      icon: Award,
      title: "Professional Development & Training",
      description: "Comprehensive faculty development with training programs, skill enhancement, and career advancement support",
      details: [
        "Professional development program management",
        "Skill assessment and training need identification",
        "Conference and workshop participation tracking",
        "Certification and continuing education management",
        "Leadership development and succession planning",
        "Faculty exchange and visiting scholar programs"
      ]
    },
    {
      icon: Shield,
      title: "Compliance & Governance",
      description: "Complete compliance management with regulatory adherence, policy enforcement, and governance support",
      details: [
        "Regulatory compliance tracking and reporting",
        "Policy adherence monitoring and enforcement",
        "Ethics and conduct management system",
        "Grievance handling and resolution process",
        "Legal compliance and documentation management",
        "Audit trail and governance reporting"
      ]
    }
  ]

  const hrCategories = [
    {
      title: "Faculty Management",
      description: "Complete faculty lifecycle and career management",
      features: ["Recruitment", "Performance", "Research tracking", "Development"],
      icon: Users,
      color: "indigo"
    },
    {
      title: "Staff Administration",
      description: "Administrative and support staff management",
      features: ["HR processes", "Payroll", "Benefits", "Compliance"],
      icon: Briefcase,
      color: "blue"
    },
    {
      title: "Performance Tracking",
      description: "Multi-dimensional performance evaluation",
      features: ["Teaching", "Research", "Service", "Goals"],
      icon: BarChart3,
      color: "green"
    },
    {
      title: "Development Programs",
      description: "Professional growth and skill enhancement",
      features: ["Training", "Conferences", "Certifications", "Leadership"],
      icon: BookOpen,
      color: "purple"
    }
  ]

  const benefits = [
    {
      title: "92% Faculty Satisfaction",
      description: "High faculty satisfaction with comprehensive support and development",
      icon: Award,
      metric: "92%"
    },
    {
      title: "65% Time Savings",
      description: "Significant time savings in HR processes and administration",
      icon: Clock,
      metric: "65%"
    },
    {
      title: "Research Productivity",
      description: "Increased research output and publication quality",
      icon: TrendingUp,
      metric: "85%"
    },
    {
      title: "Retention Rate",
      description: "Excellent faculty retention with career development support",
      icon: Target,
      metric: "94%"
    }
  ]

  const useCases = [
    {
      title: "Indian Institute of Science (IISc) Bangalore",
      challenge: "Managing 500+ faculty members with diverse research portfolios, international collaborations, and complex performance evaluation requirements",
      solution: "Implemented comprehensive faculty management system with research tracking, performance evaluation, and international collaboration support",
      results: [
        "Streamlined management for 500+ faculty",
        "Improved research productivity by 75%",
        "Enhanced faculty satisfaction by 80%",
        "Reduced administrative overhead by 60%"
      ]
    },
    {
      title: "Jawaharlal Nehru University",
      challenge: "Coordinating faculty development across 15+ schools with diverse academic disciplines and international faculty exchange programs",
      solution: "Deployed integrated faculty development platform with multi-disciplinary support, exchange program management, and career tracking",
      results: [
        "Unified development across 15+ schools",
        "Improved faculty mobility by 90%",
        "Enhanced professional development participation by 70%",
        "Streamlined performance evaluation process"
      ]
    },
    {
      title: "University of Hyderabad",
      challenge: "Managing complex workload distribution for 800+ faculty with teaching, research, and administrative responsibilities across multiple campuses",
      solution: "Implemented intelligent workload management with automated assignment, equity analysis, and performance optimization",
      results: [
        "Optimized workload for 800+ faculty",
        "Achieved 95% workload equity",
        "Improved work-life balance satisfaction by 65%",
        "Enhanced teaching quality by 50%"
      ]
    }
  ]

  const integrations = [
    { name: "Academic Management Systems", description: "Integration with course management and academic planning" },
    { name: "Research Management Platforms", description: "Research project and publication tracking systems" },
    { name: "Payroll & Benefits", description: "HR payroll and employee benefits management" },
    { name: "Performance Management", description: "360-degree feedback and evaluation systems" },
    { name: "Learning Management", description: "Professional development and training platforms" },
    { name: "Communication Systems", description: "Faculty communication and collaboration tools" },
    { name: "Analytics Platforms", description: "HR analytics and workforce intelligence" },
    { name: "Compliance Systems", description: "Regulatory compliance and governance management" }
  ]

  const facultyFeatures = [
    "Complete faculty lifecycle management",
    "Multi-dimensional performance evaluation",
    "Research and publication tracking",
    "Intelligent workload distribution",
    "Professional development programs",
    "Compliance and governance support",
    "International collaboration management",
    "Career progression and succession planning"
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
              University Faculty & Staff
              <span className="block text-indigo-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your university's human resource management with comprehensive faculty development, 
              performance tracking, and research support. Achieve 92% faculty satisfaction with 65% time savings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3">
                <Link href="/demo/university-management" className="flex items-center">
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
                <span>Faculty Focused</span>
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

      {/* Faculty Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Advanced Faculty Features
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive faculty management capabilities for modern university operations
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {facultyFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="space-y-6">
                <div className="text-center">
                  <h4 className="font-semibold text-gray-900 mb-2">Faculty Excellence Metrics</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Brain className="h-12 w-12 text-indigo-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Faculty Satisfaction:</span>
                        <span className="font-semibold text-indigo-600">92%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Time Savings:</span>
                        <span className="font-semibold text-green-600">65%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Research Productivity:</span>
                        <span className="font-semibold text-purple-600">85%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Retention Rate:</span>
                        <span className="font-semibold text-orange-600">94%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HR Categories Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive HR Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete support for all aspects of university human resource management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {hrCategories.map((category, index) => (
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
              Quantifiable improvements in faculty satisfaction and organizational efficiency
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
              Success Stories from Premier Universities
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
            Join leading universities that have transformed their faculty management with comprehensive HR solutions and professional development support
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/university-management">Start Free 30-Day Trial</Link>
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
