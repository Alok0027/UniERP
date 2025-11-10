import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Trophy, 
  ArrowRight, 
  CheckCircle,
  Building,
  Users,
  Target,
  BarChart3,
  Clock,
  Award,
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
  Briefcase,
  Network,
  GraduationCap
} from 'lucide-react'

export default function PlacementPage() {
  const features = [
    {
      icon: Building,
      title: "Corporate Partnership Management",
      description: "Comprehensive industry partnership with company relationship management, recruitment coordination, and collaboration tracking",
      details: [
        "Corporate partner database with relationship management",
        "Industry collaboration and project partnership tracking",
        "Recruitment drive coordination and scheduling",
        "Company visit and campus interaction management",
        "Industry advisory board and mentorship programs",
        "Corporate social responsibility and engagement initiatives"
      ]
    },
    {
      icon: Users,
      title: "Student Career Development",
      description: "Complete career development lifecycle with skill assessment, training programs, and placement preparation",
      details: [
        "Career aptitude assessment and skill gap analysis",
        "Industry-specific training and certification programs",
        "Resume building and interview preparation workshops",
        "Soft skills development and communication training",
        "Technical skill enhancement and project-based learning",
        "Career counseling and guidance services"
      ]
    },
    {
      icon: Target,
      title: "Placement Process Management",
      description: "End-to-end placement process with application tracking, interview coordination, and offer management",
      details: [
        "Student application and profile management system",
        "Interview scheduling and coordination platform",
        "Offer management and negotiation support",
        "Placement statistics and success rate tracking",
        "Multi-round selection process management",
        "Background verification and documentation support"
      ]
    },
    {
      icon: BarChart3,
      title: "Analytics & Performance Tracking",
      description: "Advanced analytics for placement trends, industry insights, and performance optimization",
      details: [
        "Placement statistics and trend analysis",
        "Industry-wise placement distribution and insights",
        "Salary benchmarking and compensation analysis",
        "Student performance correlation with placement outcomes",
        "Employer feedback and satisfaction measurement",
        "Predictive analytics for placement success"
      ]
    },
    {
      icon: Network,
      title: "Alumni Network & Mentorship",
      description: "Comprehensive alumni engagement with mentorship programs, networking events, and career support",
      details: [
        "Alumni database with career progression tracking",
        "Mentorship program matching and coordination",
        "Alumni networking events and industry meetups",
        "Career guidance and industry insights sharing",
        "Alumni job referral and recommendation system",
        "Success story documentation and inspiration sharing"
      ]
    },
    {
      icon: Globe,
      title: "International Placement Support",
      description: "Global career opportunities with international placement support, visa assistance, and cross-border networking",
      details: [
        "International job opportunity identification and matching",
        "Visa processing and documentation assistance",
        "Cross-cultural training and preparation programs",
        "Global alumni network and international mentorship",
        "International internship and exchange programs",
        "Global career fair and virtual recruitment events"
      ]
    }
  ]

  const careerServices = [
    {
      title: "Industry Partnerships",
      description: "Strong corporate relationships and collaborations",
      features: ["MNC partnerships", "Startup ecosystem", "Government sectors", "Research organizations"],
      icon: Building,
      color: "yellow"
    },
    {
      title: "Skill Development",
      description: "Comprehensive skill building and training programs",
      features: ["Technical training", "Soft skills", "Industry certifications", "Project experience"],
      icon: BookOpen,
      color: "blue"
    },
    {
      title: "Career Guidance",
      description: "Personalized career counseling and mentorship",
      features: ["Career counseling", "Interview prep", "Resume building", "Mock interviews"],
      icon: Users,
      color: "green"
    },
    {
      title: "Alumni Network",
      description: "Strong alumni connections and mentorship programs",
      features: ["Mentorship", "Networking events", "Job referrals", "Industry insights"],
      icon: Network,
      color: "purple"
    }
  ]

  const benefits = [
    {
      title: "94% Placement Rate",
      description: "Exceptional placement success with comprehensive career support",
      icon: Target,
      metric: "94%"
    },
    {
      title: "Industry Partnerships",
      description: "Strong relationships with leading companies and organizations",
      icon: Building,
      metric: "500+"
    },
    {
      title: "Average Package Growth",
      description: "Significant improvement in average placement packages",
      icon: TrendingUp,
      metric: "85%"
    },
    {
      title: "Student Satisfaction",
      description: "High satisfaction with career services and placement support",
      icon: Award,
      metric: "4.8/5"
    }
  ]

  const useCases = [
    {
      title: "Indian Institute of Technology (IIT) Delhi",
      challenge: "Managing placement for 2,000+ students across 15+ departments with diverse career aspirations and industry requirements",
      solution: "Implemented comprehensive placement management with industry partnerships, skill development programs, and career tracking analytics",
      results: [
        "Achieved 98% placement rate for 2K+ students",
        "Established partnerships with 300+ companies",
        "Improved average package by 120%",
        "Enhanced international placement by 200%"
      ]
    },
    {
      title: "Indian Institute of Management (IIM) Bangalore",
      challenge: "Coordinating executive and MBA placements with global companies while maintaining high salary standards and career progression",
      solution: "Deployed advanced placement platform with international partnerships, executive search integration, and alumni networking",
      results: [
        "Maintained 100% placement for MBA programs",
        "Achieved average package of ₹25+ LPA",
        "Established global corporate partnerships",
        "Enhanced alumni network engagement by 150%"
      ]
    },
    {
      title: "University of Delhi",
      challenge: "Managing diverse placement requirements for 50,000+ students across multiple colleges with varying industry connections",
      solution: "Implemented unified placement system with college-specific customization, industry mapping, and centralized coordination",
      results: [
        "Coordinated placement for 50K+ students",
        "Improved overall placement rate by 75%",
        "Enhanced industry diversity by 90%",
        "Streamlined placement process efficiency by 80%"
      ]
    }
  ]

  const integrations = [
    { name: "Job Portal Integration", description: "Integration with major job portals and recruitment platforms" },
    { name: "Industry Platforms", description: "Direct integration with corporate HR and recruitment systems" },
    { name: "Skill Assessment Tools", description: "Technical and aptitude assessment platform integration" },
    { name: "Video Interview Systems", description: "Virtual interview and assessment platform integration" },
    { name: "Alumni Networks", description: "Alumni database and networking platform integration" },
    { name: "Analytics Platforms", description: "Advanced analytics and business intelligence integration" },
    { name: "Communication Systems", description: "Multi-channel communication and notification platforms" },
    { name: "Document Management", description: "Resume, portfolio, and document management systems" }
  ]

  const placementFeatures = [
    "Comprehensive corporate partnership management",
    "Complete student career development programs",
    "End-to-end placement process automation",
    "Advanced analytics and performance tracking",
    "Alumni network and mentorship programs",
    "International placement and global opportunities",
    "Industry-specific skill development training",
    "Career counseling and guidance services"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-6">
              <Trophy className="h-8 w-8 text-yellow-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              University Placement & Career
              <span className="block text-yellow-600">Services</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your university's career services with comprehensive placement management, industry partnerships, 
              and student development programs. Achieve 94% placement rate with 500+ industry partnerships.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3">
                <Link href="/demo/university-management" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-yellow-600 text-yellow-600 hover:bg-yellow-50 px-8 py-3">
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
                <Shield className="h-5 w-5 text-green-500" />
                <span>Career Excellence</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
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
              Complete Career Services Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive placement and career development
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-yellow-600" />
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

      {/* Placement Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Advanced Placement Features
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive career services capabilities for modern university operations
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {placementFeatures.map((feature, index) => (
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
                  <h4 className="font-semibold text-gray-900 mb-2">Placement Excellence Metrics</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Brain className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Placement Rate:</span>
                        <span className="font-semibold text-yellow-600">94%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Industry Partners:</span>
                        <span className="font-semibold text-green-600">500+</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Package Growth:</span>
                        <span className="font-semibold text-purple-600">85%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Satisfaction:</span>
                        <span className="font-semibold text-orange-600">4.8/5</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Services Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Career Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete support for all aspects of student career development and placement
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {careerServices.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className={`flex items-center justify-center w-12 h-12 bg-${service.color}-100 rounded-lg mb-4 mx-auto`}>
                  <service.icon className={`h-6 w-6 text-${service.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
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
                <div className="text-3xl font-medium text-yellow-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-yellow-600" />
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
              How leading universities have transformed their placement and career services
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
                <Zap className="h-6 w-6 text-yellow-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-yellow-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Accelerate Student Career Success
          </h2>
          <p className="text-xl text-yellow-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have transformed their career services with comprehensive placement management and industry partnerships
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-yellow-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/university-management">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-yellow-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Career Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
