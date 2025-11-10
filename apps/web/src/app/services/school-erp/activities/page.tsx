import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Award, 
  ArrowRight, 
  CheckCircle,
  Calendar,
  Trophy,
  Users,
  Camera,
  BarChart3,
  Target,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Shield,
  Clock,
  Heart,
  Music,
  Palette,
  Gamepad2,
  BookOpen
} from 'lucide-react'

export default function SchoolActivitiesPage() {
  const features = [
    {
      icon: Calendar,
      title: "Event Planning & Management",
      description: "Comprehensive event management with planning tools, scheduling, resource allocation, and coordination systems",
      details: [
        "Event planning and scheduling platform",
        "Resource allocation and venue management",
        "Participant registration and coordination",
        "Budget planning and expense tracking",
        "Vendor management and coordination",
        "Event timeline and milestone tracking"
      ]
    },
    {
      icon: Trophy,
      title: "Sports & Competition Management",
      description: "Complete sports management with team formation, tournament organization, and performance tracking",
      details: [
        "Sports team formation and management",
        "Tournament and competition organization",
        "Match scheduling and fixture management",
        "Performance tracking and statistics",
        "Equipment and facility management",
        "Inter-school competition coordination"
      ]
    },
    {
      icon: Music,
      title: "Cultural & Arts Programs",
      description: "Comprehensive cultural activities with arts programs, talent management, and creative development tracking",
      details: [
        "Cultural event planning and coordination",
        "Arts and music program management",
        "Talent identification and development",
        "Performance and exhibition organization",
        "Creative skill assessment and tracking",
        "Cultural exchange program coordination"
      ]
    },
    {
      icon: Award,
      title: "Achievement & Recognition System",
      description: "Advanced achievement tracking with recognition programs, award management, and accomplishment documentation",
      details: [
        "Achievement tracking and documentation",
        "Award and recognition program management",
        "Merit certificate and badge system",
        "Student accomplishment portfolio",
        "Excellence tracking across activities",
        "Parent and community recognition sharing"
      ]
    },
    {
      icon: Camera,
      title: "Documentation & Portfolio",
      description: "Complete documentation system with photo/video management, portfolio creation, and memory preservation",
      details: [
        "Event photo and video documentation",
        "Student activity portfolio creation",
        "Digital yearbook and memory book",
        "Achievement gallery and showcase",
        "Social media integration and sharing",
        "Parent access to activity documentation"
      ]
    },
    {
      icon: BarChart3,
      title: "Analytics & Development Tracking",
      description: "Comprehensive analytics with participation tracking, skill development monitoring, and progress insights",
      details: [
        "Student participation analytics and insights",
        "Skill development tracking and assessment",
        "Activity engagement and interest analysis",
        "Talent identification and nurturing analytics",
        "Performance improvement tracking",
        "Holistic development reporting and insights"
      ]
    }
  ]

  const activityCategories = [
    {
      title: "Sports & Athletics",
      description: "Physical fitness and competitive sports",
      features: ["Team sports", "Individual athletics", "Fitness programs", "Competitions"],
      icon: Trophy,
      color: "yellow"
    },
    {
      title: "Arts & Culture",
      description: "Creative and cultural development",
      features: ["Music programs", "Dance activities", "Drama & theater", "Visual arts"],
      icon: Palette,
      color: "purple"
    },
    {
      title: "Academic Clubs",
      description: "Subject-based learning activities",
      features: ["Science clubs", "Math olympiad", "Debate society", "Quiz competitions"],
      icon: BookOpen,
      color: "blue"
    },
    {
      title: "Life Skills",
      description: "Personal development and life skills",
      features: ["Leadership programs", "Community service", "Environmental clubs", "Social activities"],
      icon: Heart,
      color: "green"
    }
  ]

  const benefits = [
    {
      title: "Student Engagement",
      description: "High levels of student participation in extracurricular activities",
      icon: Users,
      metric: "94%"
    },
    {
      title: "Talent Development",
      description: "Significant improvement in student talent identification and development",
      icon: Target,
      metric: "88%"
    },
    {
      title: "Achievement Tracking",
      description: "Comprehensive tracking of student achievements and recognitions",
      icon: Award,
      metric: "100%"
    },
    {
      title: "Parent Satisfaction",
      description: "High satisfaction with activity programs and student development",
      icon: TrendingUp,
      metric: "92%"
    }
  ]

  const useCases = [
    {
      title: "Sanskar International School Network",
      challenge: "Managing diverse extracurricular programs across 40+ schools with 25,000+ students and comprehensive talent development",
      solution: "Implemented integrated activities management system with event planning, talent tracking, and achievement documentation",
      results: [
        "Coordinated activities for 40+ schools and 25,000+ students",
        "Improved student participation by 90%",
        "Enhanced talent development tracking by 85%",
        "Achieved 95% parent satisfaction with activity programs"
      ]
    },
    {
      title: "Vibgyor High School Chain",
      challenge: "Organizing inter-school competitions and cultural events for 35 schools with standardized activity management",
      solution: "Deployed comprehensive activity platform with event coordination, competition management, and performance tracking",
      results: [
        "Streamlined activity management across 35 schools",
        "Improved event coordination efficiency by 80%",
        "Enhanced student achievement tracking by 90%",
        "Increased inter-school collaboration by 75%"
      ]
    },
    {
      title: "Podar Education Network",
      challenge: "Developing holistic student development programs for 100+ schools with diverse activity offerings and talent nurturing",
      solution: "Implemented holistic development system with activity analytics, talent identification, and comprehensive tracking",
      results: [
        "Holistic development tracking for 100+ schools",
        "Improved talent identification by 85%",
        "Enhanced activity engagement by 88%",
        "Achieved comprehensive student development goals"
      ]
    }
  ]

  const integrations = [
    { name: "Event Management", description: "Professional event planning and coordination platforms" },
    { name: "Sports Management", description: "Athletic performance and competition tracking systems" },
    { name: "Media Platforms", description: "Photo, video, and social media integration" },
    { name: "Communication Tools", description: "Parent and student notification systems" },
    { name: "Achievement Systems", description: "Recognition and award management platforms" },
    { name: "Analytics Platforms", description: "Student development and engagement analytics" },
    { name: "Portfolio Systems", description: "Digital portfolio and documentation platforms" },
    { name: "School Information Systems", description: "Academic and extracurricular data integration" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-6">
              <Award className="h-8 w-8 text-yellow-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              K-12 Activities & Achievement
              <span className="block text-yellow-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform K-12 extracurricular programs with comprehensive activity management, talent development, 
              and achievement tracking. Achieve 94% engagement with 88% talent development success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3">
                <Link href="/demo/school-erp" className="flex items-center">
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
                <span>4.8/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span>Holistic Development</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                <span>Excellence Focused</span>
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
              Complete Activities Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive K-12 extracurricular and achievement management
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

      {/* Activity Categories Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Activity Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete coverage of all K-12 extracurricular and development programs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {activityCategories.map((category, index) => (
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
              Measurable Development Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in student engagement and talent development
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Activity Leaders
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading schools have transformed their extracurricular programs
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
              Connect with essential activity and development management systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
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
            Unlock Student Potential Through Activities
          </h2>
          <p className="text-xl text-yellow-100 mb-8 max-w-2xl mx-auto">
            Join leading schools that have transformed their extracurricular programs with comprehensive activity management, talent development, and achievement tracking systems
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-yellow-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-erp">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-yellow-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Activities Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
