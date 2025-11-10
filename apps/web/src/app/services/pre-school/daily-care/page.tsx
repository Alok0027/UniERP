import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Calendar, 
  ArrowRight, 
  CheckCircle,
  Clock,
  Heart,
  Utensils,
  Moon,
  Activity,
  Camera,
  Users,
  Target,
  BarChart3,
  Award,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Shield,
  Smile,
  Baby
} from 'lucide-react'

export default function DailyCarePage() {
  const features = [
    {
      icon: Clock,
      title: "Daily Schedule Management",
      description: "Comprehensive daily routine planning with flexible scheduling, activity coordination, and real-time adjustments",
      details: [
        "Customizable daily schedules for different age groups",
        "Activity rotation and room transition management",
        "Flexible scheduling with real-time adjustments",
        "Staff assignment and supervision coordination",
        "Weather-based indoor/outdoor activity planning",
        "Special event and celebration integration"
      ]
    },
    {
      icon: Utensils,
      title: "Meal & Nutrition Tracking",
      description: "Complete nutrition management with meal planning, dietary restrictions, and feeding schedule coordination",
      details: [
        "Age-appropriate meal planning and nutrition tracking",
        "Dietary restriction and allergy management",
        "Feeding schedule coordination for infants and toddlers",
        "Meal consumption tracking and reporting",
        "Nutritional analysis and dietary recommendations",
        "Parent communication about eating habits"
      ]
    },
    {
      icon: Moon,
      title: "Nap & Rest Management",
      description: "Comprehensive rest time coordination with sleep tracking, quiet activities, and individual schedule management",
      details: [
        "Individual nap schedule tracking and coordination",
        "Sleep duration monitoring and pattern analysis",
        "Quiet activity planning for non-sleepers",
        "Rest area management and supervision",
        "Sleep habit communication with parents",
        "Age-appropriate rest time adjustments"
      ]
    },
    {
      icon: Activity,
      title: "Activity Planning & Execution",
      description: "Structured activity management with learning objectives, skill development, and engagement tracking",
      details: [
        "Age-appropriate activity planning and execution",
        "Learning objective integration with daily activities",
        "Skill development tracking through play",
        "Group and individual activity coordination",
        "Material and resource management",
        "Activity outcome assessment and documentation"
      ]
    },
    {
      icon: Camera,
      title: "Daily Documentation & Photos",
      description: "Comprehensive daily documentation with photo sharing, milestone recording, and progress updates",
      details: [
        "Daily activity photo capture and sharing",
        "Milestone achievement documentation",
        "Progress note creation and sharing",
        "Learning moment capture and analysis",
        "Parent communication through visual updates",
        "Digital portfolio creation and maintenance"
      ]
    },
    {
      icon: Heart,
      title: "Emotional Well-being Support",
      description: "Comprehensive emotional support with mood tracking, comfort measures, and social interaction facilitation",
      details: [
        "Daily mood and emotional state monitoring",
        "Comfort measure implementation and tracking",
        "Social interaction facilitation and support",
        "Behavioral observation and intervention",
        "Emotional regulation skill development",
        "Parent communication about emotional needs"
      ]
    }
  ]

  const careAreas = [
    {
      title: "Infant Care",
      description: "Specialized care for babies 6 weeks to 18 months",
      features: ["Feeding schedules", "Diaper changes", "Sleep tracking", "Development milestones"],
      icon: Baby,
      color: "blue"
    },
    {
      title: "Toddler Activities",
      description: "Engaging activities for 18 months to 3 years",
      features: ["Potty training", "Language development", "Motor skills", "Social play"],
      icon: Activity,
      color: "green"
    },
    {
      title: "Preschool Programs",
      description: "Structured learning for 3 to 5 years",
      features: ["Pre-academic skills", "Independence", "Group activities", "School readiness"],
      icon: Users,
      color: "purple"
    },
    {
      title: "Special Needs",
      description: "Individualized care and support",
      features: ["Therapy integration", "Adaptive activities", "Sensory support", "Family collaboration"],
      icon: Heart,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "98% Parent Satisfaction",
      description: "High satisfaction with daily care quality and communication",
      icon: Heart,
      metric: "98%"
    },
    {
      title: "Efficiency Improvement",
      description: "Streamlined daily operations and care coordination",
      icon: TrendingUp,
      metric: "80%"
    },
    {
      title: "Child Engagement",
      description: "High levels of participation in daily activities",
      icon: Smile,
      metric: "95%"
    },
    {
      title: "Staff Productivity",
      description: "Improved staff efficiency and coordination",
      icon: Target,
      metric: "75%"
    }
  ]

  const useCases = [
    {
      title: "Sunshine Early Learning Academy",
      challenge: "Managing daily care for 200+ children across multiple age groups with complex scheduling and parent communication needs",
      solution: "Implemented comprehensive daily care system with automated scheduling, real-time updates, and parent communication platform",
      results: [
        "Streamlined care for 200+ children",
        "Improved parent satisfaction by 90%",
        "Reduced administrative time by 70%",
        "Enhanced staff coordination by 85%"
      ]
    },
    {
      title: "Little Angels Childcare Network",
      challenge: "Standardizing daily care practices across 15 centers while maintaining individualized attention for each child",
      solution: "Deployed unified care management system with standardized protocols, individual tracking, and quality assurance",
      results: [
        "Standardized care across 15 centers",
        "Improved care consistency by 80%",
        "Enhanced child development tracking by 75%",
        "Increased operational efficiency by 65%"
      ]
    },
    {
      title: "Rainbow Bridge Inclusive Center",
      challenge: "Providing specialized daily care for children with diverse needs including typical development and special needs",
      solution: "Implemented adaptive care system with individualized plans, therapeutic integration, and family collaboration tools",
      results: [
        "Successful inclusion for 100+ children",
        "Improved developmental outcomes by 85%",
        "Enhanced family engagement by 80%",
        "Achieved therapy integration success rate of 90%"
      ]
    }
  ]

  const integrations = [
    { name: "Parent Communication Apps", description: "Real-time updates and photo sharing with families" },
    { name: "Health Monitoring Systems", description: "Integration with health tracking and medical records" },
    { name: "Learning Management", description: "Connection with curriculum and developmental tracking" },
    { name: "Staff Scheduling", description: "Coordination with staff management and scheduling systems" },
    { name: "Nutrition Platforms", description: "Meal planning and dietary management integration" },
    { name: "Safety Systems", description: "Emergency protocols and safety monitoring integration" },
    { name: "Documentation Tools", description: "Digital portfolio and progress tracking systems" },
    { name: "Analytics Platforms", description: "Care quality analytics and improvement insights" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Pre-School Daily Care & Activity
              <span className="block text-blue-600">Planning</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform daily childcare operations with comprehensive activity planning, routine management, 
              and real-time parent communication. Achieve 98% parent satisfaction with 80% efficiency improvement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                <Link href="/demo/pre-school" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3">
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
                <span>Quality Care</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-blue-500" />
                <span>Child-Centered</span>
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
              Complete Daily Care Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive daily childcare management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-blue-600" />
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

      {/* Care Areas Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Age-Specific Care Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized care approaches for different developmental stages
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {careAreas.map((area, index) => (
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
              Measurable Care Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in care quality and operational efficiency
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-medium text-blue-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-blue-600" />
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
              Success Stories from Leading Centers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How premier childcare centers have transformed their daily operations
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
              Connect with essential childcare and family communication systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                <Zap className="h-6 w-6 text-blue-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Elevate Your Daily Care Excellence
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join leading childcare centers that have transformed their daily operations with comprehensive care management and parent engagement
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/pre-school">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-blue-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Care Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
