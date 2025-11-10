import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Briefcase, 
  ArrowRight, 
  CheckCircle,
  Building,
  Users,
  TrendingUp,
  Target,
  Award,
  Calendar,
  BookOpen,
  BarChart3,
  Clock,
  Star,
  Zap,
  Play,
  Phone,
  GraduationCap,
  FileText,
  Settings,
  Globe
} from 'lucide-react'

export default function PlacementManagementPage() {
  const features = [
    {
      icon: Building,
      title: "Employer Relationship Management",
      description: "Comprehensive employer database with relationship tracking, communication management, and partnership development",
      details: [
        "Corporate partner database with detailed profiles",
        "Relationship tracking and communication history",
        "Partnership agreement and MOU management",
        "Industry visit and campus tour coordination",
        "Corporate social responsibility program integration",
        "Alumni network leveraging for industry connections"
      ]
    },
    {
      icon: Users,
      title: "Student Career Development",
      description: "Complete career preparation with skill assessment, training programs, and personalized career guidance",
      details: [
        "Career aptitude testing and skill assessment",
        "Personalized career counseling and guidance",
        "Resume building and interview preparation",
        "Soft skills and communication training",
        "Industry-specific certification programs",
        "Mock interview and group discussion sessions"
      ]
    },
    {
      icon: Calendar,
      title: "Placement Drive Management",
      description: "End-to-end placement drive coordination with scheduling, logistics, and candidate management",
      details: [
        "Placement drive scheduling and coordination",
        "Company presentation and interaction management",
        "Online and offline interview coordination",
        "Candidate registration and eligibility tracking",
        "Real-time status updates and notifications",
        "Multi-round selection process management"
      ]
    },
    {
      icon: Target,
      title: "Job Matching & Recommendations",
      description: "AI-powered job matching with skill-based recommendations and career pathway suggestions",
      details: [
        "AI-driven job matching based on skills and interests",
        "Personalized job recommendations and alerts",
        "Career pathway analysis and suggestions",
        "Industry trend analysis and opportunity mapping",
        "Salary benchmarking and negotiation guidance",
        "Alternative career option exploration"
      ]
    },
    {
      icon: BarChart3,
      title: "Placement Analytics & Reporting",
      description: "Comprehensive analytics with placement statistics, trend analysis, and performance tracking",
      details: [
        "Real-time placement statistics and dashboards",
        "Department-wise and program-wise analytics",
        "Salary trend analysis and benchmarking",
        "Employer feedback and satisfaction tracking",
        "Alumni career progression monitoring",
        "Industry-wise placement distribution analysis"
      ]
    },
    {
      icon: Globe,
      title: "Industry Integration & Partnerships",
      description: "Strategic industry partnerships with internship coordination, project collaboration, and knowledge exchange",
      details: [
        "Industry internship program management",
        "Live project collaboration with companies",
        "Guest lecture and expert session coordination",
        "Industry mentorship program facilitation",
        "Startup incubation and entrepreneurship support",
        "International placement and exchange programs"
      ]
    }
  ]

  const serviceCategories = [
    {
      title: "Career Counseling",
      description: "Personalized career guidance and development services",
      features: ["Aptitude testing", "Career planning", "Skill assessment", "Guidance sessions"],
      icon: Users,
      color: "teal"
    },
    {
      title: "Placement Drives",
      description: "Comprehensive placement drive coordination and management",
      features: ["Company coordination", "Interview scheduling", "Logistics management", "Result tracking"],
      icon: Calendar,
      color: "blue"
    },
    {
      title: "Industry Relations",
      description: "Corporate partnership and relationship management",
      features: ["Partner onboarding", "Relationship tracking", "MOU management", "Industry visits"],
      icon: Building,
      color: "green"
    },
    {
      title: "Alumni Network",
      description: "Alumni engagement and career progression tracking",
      features: ["Alumni database", "Career tracking", "Mentorship programs", "Industry connections"],
      icon: GraduationCap,
      color: "purple"
    }
  ]

  const benefits = [
    {
      title: "95% Placement Rate",
      description: "Exceptional placement success through comprehensive career services",
      icon: Target,
      metric: "95%"
    },
    {
      title: "40% Salary Increase",
      description: "Higher starting salaries through industry partnerships and preparation",
      icon: TrendingUp,
      metric: "40%"
    },
    {
      title: "Industry Partnerships",
      description: "Strong network of corporate partners and recruitment companies",
      icon: Building,
      metric: "500+"
    },
    {
      title: "Student Satisfaction",
      description: "High satisfaction with career services and placement support",
      icon: Award,
      metric: "4.7/5"
    }
  ]

  const useCases = [
    {
      title: "Indian Institute of Technology (IIT) Delhi",
      challenge: "Managing placement for 2,000+ students across 15+ departments with diverse industry requirements and international opportunities",
      solution: "Implemented comprehensive placement management system with industry integration, international placement support, and advanced analytics",
      results: [
        "Achieved 98% placement rate across all departments",
        "Increased average salary packages by 35%",
        "Established partnerships with 300+ companies",
        "Enhanced international placement opportunities by 60%"
      ]
    },
    {
      title: "National Institute of Technology (NIT) Trichy",
      challenge: "Coordinating placement activities for 1,500+ students with complex scheduling and multi-company recruitment processes",
      solution: "Deployed integrated placement platform with automated scheduling, multi-company coordination, and real-time tracking",
      results: [
        "Streamlined placement for 1,500+ students",
        "Reduced placement coordination time by 70%",
        "Improved employer satisfaction by 45%",
        "Enhanced placement process efficiency by 80%"
      ]
    },
    {
      title: "Birla Institute of Technology and Science (BITS)",
      challenge: "Managing dual degree and practice school placements with industry integration and alumni network leveraging",
      solution: "Implemented specialized placement system with practice school integration, alumni network, and industry collaboration tools",
      results: [
        "Successfully managed dual degree placements",
        "Leveraged alumni network for 40% more opportunities",
        "Improved industry collaboration by 50%",
        "Enhanced practice school to placement conversion by 30%"
      ]
    }
  ]

  const integrations = [
    { name: "Job Portals", description: "Integration with major job portals and recruitment platforms" },
    { name: "Industry Partners", description: "Direct integration with corporate recruitment systems" },
    { name: "Alumni Networks", description: "Alumni database and networking platform integration" },
    { name: "Assessment Platforms", description: "Skill assessment and aptitude testing integration" },
    { name: "Communication Tools", description: "Email, SMS, and messaging platform integration" },
    { name: "Video Conferencing", description: "Virtual interview and presentation platform integration" },
    { name: "Document Management", description: "Resume, certificate, and document management systems" },
    { name: "Analytics Platforms", description: "Advanced analytics and reporting integration" }
  ]

  const careerServices = [
    "Career counseling and guidance sessions",
    "Resume writing and portfolio development",
    "Interview preparation and mock sessions",
    "Soft skills and communication training",
    "Industry-specific skill development programs",
    "Entrepreneurship and startup incubation support",
    "International placement and visa guidance",
    "Alumni mentorship and networking programs"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-6">
              <Briefcase className="h-8 w-8 text-teal-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Placement & Career
              <span className="block text-teal-600">Services</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your college's career services with comprehensive placement management, industry partnerships, 
              and student career development. Achieve 95% placement rates with 40% higher starting salaries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3">
                <Link href="/demo/college-management" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-teal-600 text-teal-600 hover:bg-teal-50 px-8 py-3">
                <Link href="/contact">Schedule Demo</Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="h-5 w-5 text-teal-500" />
                <span>500+ Partners</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-green-500" />
                <span>Industry Leader</span>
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
              Complete Placement Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for successful student career outcomes and industry partnerships
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-teal-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-teal-600" />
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

      {/* Career Services Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Comprehensive Career Services
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Complete career development support from skill assessment to job placement and beyond
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {careerServices.map((service, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="space-y-6">
                <div className="text-center">
                  <h4 className="font-semibold text-gray-900 mb-2">Placement Success Metrics</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Briefcase className="h-12 w-12 text-teal-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Placement Rate:</span>
                        <span className="font-semibold text-teal-600">95%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Avg. Salary Increase:</span>
                        <span className="font-semibold text-green-600">40%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Industry Partners:</span>
                        <span className="font-semibold text-blue-600">500+</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Student Satisfaction:</span>
                        <span className="font-semibold text-purple-600">4.7/5</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Service Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete support for all aspects of student career development and placement
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceCategories.map((category, index) => (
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
              Measurable Career Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in placement success and career outcomes
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-medium text-teal-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-teal-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-teal-600" />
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
              How leading technical institutes have transformed their placement outcomes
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
              Connect with essential career services and industry platforms
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
                <Zap className="h-6 w-6 text-teal-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-teal-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Accelerate Your Students' Career Success
          </h2>
          <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
            Join leading institutions that have transformed their placement outcomes and achieved exceptional career success for their students
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/college-management">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-teal-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Placement Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
