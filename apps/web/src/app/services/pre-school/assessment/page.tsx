import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  FileText, 
  ArrowRight, 
  CheckCircle,
  BarChart3,
  Target,
  TrendingUp,
  Award,
  Clock,
  Star,
  Phone,
  Zap,
  Brain,
  Heart,
  Users,
  Calendar,
  Camera,
  Clipboard,
  Shield,
  BookOpen,
  Activity
} from 'lucide-react'

export default function AssessmentPage() {
  const features = [
    {
      icon: Target,
      title: "Developmental Milestone Tracking",
      description: "Comprehensive tracking of age-appropriate developmental milestones across all domains of early childhood growth",
      details: [
        "Physical development milestone assessment and tracking",
        "Cognitive development progress monitoring",
        "Language and communication skill evaluation",
        "Social-emotional development assessment",
        "Fine and gross motor skill progression tracking",
        "Age-appropriate benchmark comparison and analysis"
      ]
    },
    {
      icon: BarChart3,
      title: "Learning Assessment & Analytics",
      description: "Advanced assessment tools with data analytics for comprehensive learning evaluation and progress insights",
      details: [
        "Play-based assessment and observation tools",
        "Portfolio-based learning documentation",
        "Skill-specific assessment rubrics and criteria",
        "Learning progression analytics and insights",
        "Individual learning profile creation",
        "Predictive analytics for learning support needs"
      ]
    },
    {
      icon: Camera,
      title: "Digital Portfolio & Documentation",
      description: "Comprehensive digital portfolio system with multimedia documentation of child development and learning",
      details: [
        "Photo and video documentation of learning moments",
        "Digital artwork and project portfolio creation",
        "Learning story documentation and narrative",
        "Achievement and milestone celebration records",
        "Parent sharing and collaboration features",
        "Long-term development timeline visualization"
      ]
    },
    {
      icon: FileText,
      title: "Progress Reporting & Communication",
      description: "Detailed progress reports with parent communication tools and comprehensive development summaries",
      details: [
        "Automated progress report generation",
        "Parent-friendly development summaries",
        "Visual progress charts and infographics",
        "Goal setting and achievement tracking",
        "Parent-teacher conference preparation tools",
        "Customizable report templates and formats"
      ]
    },
    {
      icon: Brain,
      title: "Individualized Learning Plans",
      description: "Personalized learning plan creation based on assessment data and individual child needs",
      details: [
        "Individual learning goal setting and tracking",
        "Personalized activity and intervention planning",
        "Special needs accommodation and support planning",
        "Strength-based learning approach development",
        "Family collaboration in goal setting",
        "Regular plan review and adjustment protocols"
      ]
    },
    {
      icon: Users,
      title: "Multi-Stakeholder Assessment",
      description: "Collaborative assessment approach involving teachers, parents, specialists, and other stakeholders",
      details: [
        "Teacher observation and assessment input",
        "Parent assessment and feedback integration",
        "Specialist evaluation and recommendation inclusion",
        "Peer interaction and social skill assessment",
        "Family cultural context consideration",
        "Holistic child development perspective"
      ]
    }
  ]

  const assessmentAreas = [
    {
      title: "Developmental Domains",
      description: "Core areas of child development",
      features: ["Physical", "Cognitive", "Language", "Social-emotional"],
      icon: Target,
      color: "purple"
    },
    {
      title: "Learning Skills",
      description: "Academic and pre-academic abilities",
      features: ["Pre-literacy", "Pre-math", "Problem-solving", "Creativity"],
      icon: BookOpen,
      color: "blue"
    },
    {
      title: "Social Skills",
      description: "Interpersonal and communication abilities",
      features: ["Cooperation", "Communication", "Empathy", "Leadership"],
      icon: Heart,
      color: "green"
    },
    {
      title: "Self-Care",
      description: "Independence and daily living skills",
      features: ["Self-help", "Independence", "Responsibility", "Confidence"],
      icon: Activity,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "Development Tracking",
      description: "Comprehensive monitoring of child development milestones",
      icon: Target,
      metric: "100%"
    },
    {
      title: "Parent Engagement",
      description: "Enhanced parent involvement in child's learning journey",
      icon: Users,
      metric: "95%"
    },
    {
      title: "Learning Outcomes",
      description: "Improved learning outcomes through personalized approaches",
      icon: TrendingUp,
      metric: "88%"
    },
    {
      title: "School Readiness",
      description: "Children achieving kindergarten readiness standards",
      icon: Award,
      metric: "96%"
    }
  ]

  const useCases = [
    {
      title: "Bright Futures Assessment Center",
      challenge: "Implementing comprehensive assessment system for 400+ children with diverse developmental needs and family backgrounds",
      solution: "Deployed integrated assessment platform with multi-domain tracking, digital portfolios, and family engagement tools",
      results: [
        "Comprehensive assessment for 400+ children",
        "Improved development tracking by 90%",
        "Enhanced parent engagement by 85%",
        "Achieved 96% school readiness rate"
      ]
    },
    {
      title: "Little Scholars Development Network",
      challenge: "Standardizing assessment practices across 20 centers while maintaining individualized approaches for each child",
      solution: "Implemented unified assessment system with customizable tools, standardized reporting, and collaborative features",
      results: [
        "Standardized assessment across 20 centers",
        "Improved assessment consistency by 80%",
        "Enhanced teacher collaboration by 75%",
        "Increased family satisfaction by 90%"
      ]
    },
    {
      title: "Rainbow Kids Inclusive Assessment",
      challenge: "Creating inclusive assessment system for children with special needs and diverse learning abilities",
      solution: "Developed adaptive assessment platform with specialized tools, therapeutic integration, and individualized planning",
      results: [
        "Inclusive assessment for 200+ children with special needs",
        "Improved individualized planning by 85%",
        "Enhanced therapeutic integration by 80%",
        "Achieved 92% development goal success rate"
      ]
    }
  ]

  const integrations = [
    { name: "Learning Management Systems", description: "Integration with curriculum and learning activity platforms" },
    { name: "Parent Communication Apps", description: "Real-time progress sharing and family engagement tools" },
    { name: "Therapeutic Services", description: "Integration with speech, occupational, and developmental therapy" },
    { name: "Health Monitoring", description: "Connection with health and wellness tracking systems" },
    { name: "Documentation Platforms", description: "Digital portfolio and multimedia documentation tools" },
    { name: "Analytics Systems", description: "Advanced analytics and reporting platform integration" },
    { name: "School Transition", description: "Kindergarten readiness and school transition support" },
    { name: "Family Services", description: "Community resources and family support service integration" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-violet-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
              <FileText className="h-8 w-8 text-purple-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Pre-School Assessment & Progress
              <span className="block text-purple-600">Tracking</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform early childhood assessment with comprehensive development tracking, digital portfolios, 
              and individualized learning plans. Achieve 100% development tracking with 96% school readiness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                <Link href="/demo/pre-school" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50 px-8 py-3">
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
                <span>Development Focused</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-purple-500" />
                <span>Assessment Excellence</span>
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
              Complete Assessment Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive early childhood assessment and development tracking
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-purple-600" />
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

      {/* Assessment Areas Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Core Assessment Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive coverage of all essential early childhood development domains
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {assessmentAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className={`flex items-center justify-center w-12 h-12 bg-${area.color}-100 rounded-lg mb-4 mx-auto`}>
                  <area.icon className={`h-6 w-6 text-${area.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{area.title}</h3>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <ul className="space-y-2">
                  {area.features.map((feature, idx) => (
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
              Measurable Assessment Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in child development tracking and learning outcomes
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-medium text-purple-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-purple-600" />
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
              Success Stories from Assessment Leaders
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How premier early childhood centers have transformed their assessment practices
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
              Connect with essential early learning and child development systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                <Zap className="h-6 w-6 text-purple-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Transform Child Development Assessment
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join leading early childhood centers that have revolutionized their assessment practices with comprehensive tracking and individualized learning support
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/pre-school">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-purple-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Assessment Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
