import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Baby, 
  ArrowRight, 
  CheckCircle,
  Heart,
  Users,
  Calendar,
  BookOpen,
  Camera,
  Award,
  Target,
  TrendingUp,
  Clock,
  Star,
  Shield,
  Phone,
  Zap,
  Activity,
  Smile,
  UserPlus,
  FileText,
  BarChart3
} from 'lucide-react'

export default function ChildLifecyclePage() {
  const features = [
    {
      icon: UserPlus,
      title: "Digital Enrollment & Admission",
      description: "Streamlined enrollment process with digital forms, document management, and family onboarding",
      details: [
        "Online enrollment application with photo upload",
        "Digital document verification and storage",
        "Family information and emergency contact management",
        "Medical history and allergy tracking",
        "Enrollment fee processing and receipt generation",
        "Welcome kit and orientation scheduling"
      ]
    },
    {
      icon: Activity,
      title: "Developmental Milestone Tracking",
      description: "Comprehensive monitoring of child development with milestone assessments and progress reports",
      details: [
        "Age-appropriate developmental milestone tracking",
        "Physical, cognitive, and social development monitoring",
        "Individual learning style identification",
        "Progress documentation with photos and videos",
        "Parent-teacher collaboration on development goals",
        "Early intervention identification and support"
      ]
    },
    {
      icon: Calendar,
      title: "Daily Activity Management",
      description: "Complete daily routine management with activity planning, meal tracking, and rest schedules",
      details: [
        "Personalized daily activity scheduling",
        "Meal planning and dietary requirement tracking",
        "Nap time and rest period management",
        "Outdoor play and physical activity coordination",
        "Learning activity and creative time planning",
        "Transition time and routine establishment"
      ]
    },
    {
      icon: Heart,
      title: "Health & Wellness Monitoring",
      description: "Comprehensive health tracking with medical records, vaccination schedules, and wellness programs",
      details: [
        "Medical record and vaccination tracking",
        "Daily health check and symptom monitoring",
        "Medication administration and tracking",
        "Nutrition and dietary monitoring",
        "Growth chart and physical development tracking",
        "Emergency medical response procedures"
      ]
    },
    {
      icon: Camera,
      title: "Learning Portfolio & Documentation",
      description: "Digital portfolio creation with learning documentation, photo journals, and achievement tracking",
      details: [
        "Digital learning portfolio with photos and videos",
        "Daily activity documentation and journaling",
        "Art work and creative project preservation",
        "Learning achievement and skill development tracking",
        "Parent sharing and communication platform",
        "Memory book and milestone celebration"
      ]
    },
    {
      icon: Users,
      title: "Family Engagement & Communication",
      description: "Enhanced family involvement with regular updates, communication tools, and engagement activities",
      details: [
        "Real-time updates and daily reports to parents",
        "Photo and video sharing throughout the day",
        "Parent-teacher conference scheduling and management",
        "Family event planning and participation tracking",
        "Home-school collaboration and consistency",
        "Feedback collection and continuous improvement"
      ]
    }
  ]

  const developmentStages = [
    {
      title: "Infant Care (6-18 months)",
      description: "Specialized care for infants with focus on safety and development",
      features: ["Feeding schedules", "Diaper tracking", "Sleep monitoring", "Sensory development"],
      icon: Baby,
      color: "pink"
    },
    {
      title: "Toddler Development (18-36 months)",
      description: "Active learning and social skill development for toddlers",
      features: ["Language development", "Motor skills", "Social interaction", "Independence building"],
      icon: Activity,
      color: "purple"
    },
    {
      title: "Preschool Learning (3-4 years)",
      description: "Structured learning and school readiness preparation",
      features: ["Pre-academic skills", "Group activities", "Creative expression", "Problem solving"],
      icon: BookOpen,
      color: "blue"
    },
    {
      title: "Pre-K Preparation (4-5 years)",
      description: "Kindergarten readiness with advanced learning activities",
      features: ["Reading readiness", "Math concepts", "Science exploration", "School preparation"],
      icon: Award,
      color: "green"
    }
  ]

  const benefits = [
    {
      title: "98% Parent Satisfaction",
      description: "Exceptional parent satisfaction through comprehensive care and communication",
      icon: Heart,
      metric: "98%"
    },
    {
      title: "90% Development Goals",
      description: "Children meeting or exceeding developmental milestones",
      icon: Target,
      metric: "90%"
    },
    {
      title: "Real-time Updates",
      description: "Instant communication and updates throughout the day",
      icon: Clock,
      metric: "24/7"
    },
    {
      title: "Safety Record",
      description: "Outstanding safety record with comprehensive monitoring",
      icon: Shield,
      metric: "100%"
    }
  ]

  const useCases = [
    {
      title: "Bright Horizons Early Learning",
      challenge: "Managing comprehensive child development tracking for 500+ children across multiple age groups with diverse needs",
      solution: "Implemented digital child lifecycle management with developmental tracking, family communication, and health monitoring",
      results: [
        "Enhanced development tracking for 500+ children",
        "Improved parent satisfaction by 45%",
        "Reduced administrative workload by 60%",
        "Enhanced safety compliance by 100%"
      ]
    },
    {
      title: "Little Scholars Preschool Network",
      challenge: "Coordinating child care across 15 locations with consistent quality standards and parent communication",
      solution: "Deployed unified child management platform with standardized processes and real-time family engagement",
      results: [
        "Standardized care across 15 locations",
        "Improved family engagement by 70%",
        "Enhanced developmental outcomes by 35%",
        "Reduced staff turnover by 40%"
      ]
    },
    {
      title: "Rainbow Kids Early Childhood Center",
      challenge: "Supporting children with special needs and diverse developmental requirements with personalized care plans",
      solution: "Implemented specialized child lifecycle system with individualized development plans and therapeutic support tracking",
      results: [
        "Personalized care for 200+ children",
        "Improved developmental milestone achievement by 50%",
        "Enhanced family satisfaction by 55%",
        "Better therapeutic outcome tracking"
      ]
    }
  ]

  const integrations = [
    { name: "Parent Mobile Apps", description: "Real-time updates and communication through mobile applications" },
    { name: "Health Monitoring Systems", description: "Integration with health tracking and medical record systems" },
    { name: "Learning Assessment Tools", description: "Developmental assessment and milestone tracking integration" },
    { name: "Photo & Video Platforms", description: "Secure photo and video sharing with families" },
    { name: "Nutrition Tracking", description: "Meal planning and dietary requirement management" },
    { name: "Safety & Security Systems", description: "Access control and child safety monitoring integration" },
    { name: "Communication Platforms", description: "Multi-channel family communication and engagement" },
    { name: "Billing & Payment Systems", description: "Automated billing and fee management integration" }
  ]

  const careFeatures = [
    "Individualized care plans and development goals",
    "Real-time health and safety monitoring",
    "Comprehensive developmental milestone tracking",
    "Daily activity documentation and sharing",
    "Family engagement and communication tools",
    "Learning portfolio and achievement tracking",
    "Nutrition and meal planning management",
    "Emergency response and safety protocols"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-6">
              <Baby className="h-8 w-8 text-pink-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Child Lifecycle
              <span className="block text-pink-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your preschool's child care with comprehensive lifecycle management, developmental tracking, 
              and family engagement. Achieve 98% parent satisfaction with 90% developmental milestone success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3">
                <Link href="/demo/pre-school" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-pink-600 text-pink-600 hover:bg-pink-50 px-8 py-3">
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
                <span>Safety Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-pink-500" />
                <span>Child-Focused</span>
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
              Complete Child Care Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive child development and family engagement
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-pink-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-pink-600" />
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

      {/* Care Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Comprehensive Child Care Features
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Complete support system for child development and family engagement
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {careFeatures.map((feature, index) => (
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
                  <h4 className="font-semibold text-gray-900 mb-2">Child Development Metrics</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Smile className="h-12 w-12 text-pink-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Parent Satisfaction:</span>
                        <span className="font-semibold text-pink-600">98%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Development Goals:</span>
                        <span className="font-semibold text-green-600">90%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Safety Record:</span>
                        <span className="font-semibold text-blue-600">100%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Family Engagement:</span>
                        <span className="font-semibold text-purple-600">4.8/5</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Development Stages Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Age-Appropriate Development Stages
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized care and learning programs for each developmental stage
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {developmentStages.map((stage, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className={`flex items-center justify-center w-12 h-12 bg-${stage.color}-100 rounded-lg mb-4 mx-auto`}>
                  <stage.icon className={`h-6 w-6 text-${stage.color}-600`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{stage.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{stage.description}</p>
                <ul className="space-y-2">
                  {stage.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center justify-center">
                      <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-xs text-gray-600">{feature}</span>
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
              Measurable Child Care Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in child development and family satisfaction
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-medium text-pink-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-pink-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-pink-600" />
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
              Success Stories from Leading Preschools
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How premier early childhood centers have transformed their child care management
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
              Connect with essential child care and family engagement systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
                <Zap className="h-6 w-6 text-pink-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-pink-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Transform Your Child Care Excellence
          </h2>
          <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
            Join leading preschools that have revolutionized their child care management and achieved exceptional developmental outcomes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-pink-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/pre-school">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-pink-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Child Care Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
