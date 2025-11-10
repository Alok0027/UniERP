import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Calendar, 
  ArrowRight, 
  CheckCircle,
  Clock,
  Users,
  MapPin,
  BookOpen,
  Brain,
  Target,
  TrendingUp,
  Award,
  Star,
  Zap,
  Play,
  Phone,
  Settings,
  BarChart3,
  AlertTriangle,
  CheckSquare
} from 'lucide-react'

export default function AcademicPlanningPage() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Timetable Generation",
      description: "Intelligent scheduling algorithms that optimize resource utilization, minimize conflicts, and maximize efficiency",
      details: [
        "AI-driven conflict resolution and optimization",
        "Multi-constraint scheduling with preferences",
        "Automatic room and faculty allocation",
        "Load balancing across departments and semesters",
        "Real-time schedule adjustments and updates",
        "Integration with faculty availability and preferences"
      ]
    },
    {
      icon: MapPin,
      title: "Resource & Room Management",
      description: "Comprehensive resource allocation with room capacity management, equipment tracking, and utilization analytics",
      details: [
        "Smart room allocation based on capacity and requirements",
        "Equipment and facility booking system",
        "Resource utilization tracking and optimization",
        "Maintenance scheduling and availability updates",
        "Multi-campus resource coordination",
        "Virtual and hybrid classroom support"
      ]
    },
    {
      icon: Users,
      title: "Faculty Workload Management",
      description: "Balanced faculty scheduling with workload distribution, expertise matching, and availability tracking",
      details: [
        "Automated workload calculation and distribution",
        "Faculty expertise and subject matching",
        "Availability tracking and preference management",
        "Substitute teacher allocation and management",
        "Performance-based scheduling optimization",
        "Faculty development and training scheduling"
      ]
    },
    {
      icon: Calendar,
      title: "Academic Calendar Integration",
      description: "Comprehensive academic calendar with semester planning, exam scheduling, and event coordination",
      details: [
        "Multi-semester academic calendar management",
        "Exam schedule coordination and conflict resolution",
        "Holiday and event calendar integration",
        "Academic milestone and deadline tracking",
        "Parent-teacher meeting and event scheduling",
        "Graduation and ceremony planning"
      ]
    },
    {
      icon: BarChart3,
      title: "Analytics & Optimization",
      description: "Advanced analytics for schedule optimization, resource utilization, and performance tracking",
      details: [
        "Schedule efficiency and utilization analytics",
        "Resource optimization recommendations",
        "Faculty workload and performance metrics",
        "Student engagement and attendance correlation",
        "Cost optimization and budget planning",
        "Predictive analytics for future planning"
      ]
    },
    {
      icon: Settings,
      title: "Flexible Configuration & Rules",
      description: "Customizable scheduling rules, constraints, and preferences for different departments and programs",
      details: [
        "Department-specific scheduling rules and constraints",
        "Program and course-specific requirements",
        "Time slot preferences and restrictions",
        "Break and gap management between classes",
        "Special event and activity scheduling",
        "Emergency schedule modification protocols"
      ]
    }
  ]

  const schedulingTypes = [
    {
      title: "Course Scheduling",
      description: "Comprehensive course timetable generation and management",
      features: ["Theory classes", "Practical labs", "Tutorial sessions", "Project work"],
      icon: BookOpen,
      color: "green"
    },
    {
      title: "Examination Scheduling",
      description: "Automated exam timetable with conflict resolution",
      features: ["Internal assessments", "Semester exams", "Practical exams", "Viva schedules"],
      icon: CheckSquare,
      color: "blue"
    },
    {
      title: "Event Scheduling",
      description: "Academic and non-academic event coordination",
      features: ["Conferences", "Workshops", "Cultural events", "Sports activities"],
      icon: Calendar,
      color: "purple"
    },
    {
      title: "Resource Scheduling",
      description: "Facility and equipment booking management",
      features: ["Lab bookings", "Auditorium reservations", "Equipment allocation", "Transport scheduling"],
      icon: MapPin,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "95% Conflict Reduction",
      description: "AI-powered scheduling eliminates most scheduling conflicts automatically",
      icon: Target,
      metric: "95%"
    },
    {
      title: "80% Time Savings",
      description: "Reduce manual scheduling time from weeks to hours",
      icon: Clock,
      metric: "80%"
    },
    {
      title: "90% Resource Utilization",
      description: "Optimize classroom and facility usage across campus",
      icon: TrendingUp,
      metric: "90%"
    },
    {
      title: "Faculty Satisfaction",
      description: "Improved faculty satisfaction through balanced workload distribution",
      icon: Users,
      metric: "92%"
    }
  ]

  const useCases = [
    {
      title: "Indian Institute of Technology (IIT)",
      challenge: "Managing complex scheduling for 15,000+ students across 20+ departments with limited resources",
      solution: "Implemented AI-powered scheduling system with multi-constraint optimization and resource management",
      results: [
        "Reduced scheduling conflicts by 98%",
        "Improved resource utilization by 35%",
        "Decreased manual scheduling time by 90%",
        "Enhanced faculty satisfaction scores by 40%"
      ]
    },
    {
      title: "Jawaharlal Nehru University",
      challenge: "Coordinating schedules across multiple schools and centers with diverse academic requirements",
      solution: "Deployed comprehensive academic planning platform with flexible rule configuration and analytics",
      results: [
        "Streamlined scheduling across 16 schools",
        "Improved schedule efficiency by 45%",
        "Reduced administrative workload by 60%",
        "Enhanced student satisfaction with timetables"
      ]
    },
    {
      title: "Symbiosis International University",
      challenge: "Managing multi-campus scheduling with shared resources and faculty across locations",
      solution: "Implemented integrated scheduling system with multi-campus coordination and resource sharing",
      results: [
        "Unified scheduling across 7 campuses",
        "Optimized faculty utilization by 30%",
        "Reduced travel time and costs by 25%",
        "Improved inter-campus collaboration"
      ]
    }
  ]

  const integrations = [
    { name: "Learning Management Systems", description: "Seamless integration with LMS platforms for course delivery" },
    { name: "Student Information Systems", description: "Direct integration with student enrollment and academic records" },
    { name: "Faculty Management", description: "Integration with HR systems for faculty availability and workload" },
    { name: "Examination Systems", description: "Coordinated scheduling with examination management platforms" },
    { name: "Campus Management", description: "Integration with facility and infrastructure management systems" },
    { name: "Mobile Applications", description: "Real-time schedule access through mobile apps" },
    { name: "Calendar Systems", description: "Integration with Google Calendar, Outlook, and other calendar platforms" },
    { name: "Analytics Platforms", description: "Advanced analytics and reporting integration" }
  ]

  const optimizationFeatures = [
    "Multi-objective optimization algorithms",
    "Real-time conflict detection and resolution",
    "Resource capacity and availability tracking",
    "Faculty preference and constraint management",
    "Student group and batch optimization",
    "Travel time and location optimization",
    "Equipment and facility requirement matching",
    "Emergency schedule modification capabilities"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
              <Calendar className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Academic Planning &
              <span className="block text-green-600">Scheduling</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your college scheduling with AI-powered timetable generation, intelligent resource optimization, 
              and comprehensive academic planning. Reduce conflicts by 95% while saving 80% scheduling time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                <Link href="/demo/college-management" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-3">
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
                <Brain className="h-5 w-5 text-green-500" />
                <span>AI-Powered</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                <span>IIT Approved</span>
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
              Intelligent Academic Planning Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for efficient academic scheduling and resource management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-green-600" />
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

      {/* Optimization Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Advanced Optimization Engine
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Sophisticated algorithms that handle complex scheduling constraints and optimize for multiple objectives simultaneously
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {optimizationFeatures.map((feature, index) => (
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
                  <h4 className="font-semibold text-gray-900 mb-2">Schedule Optimization Dashboard</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Brain className="h-12 w-12 text-green-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Conflicts Resolved:</span>
                        <span className="font-semibold text-green-600">247/250</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Resource Utilization:</span>
                        <span className="font-semibold text-blue-600">89%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Faculty Satisfaction:</span>
                        <span className="font-semibold text-purple-600">4.7/5</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Processing Time:</span>
                        <span className="font-semibold text-orange-600">2.3 min</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scheduling Types Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Scheduling Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Support for all types of academic and administrative scheduling needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {schedulingTypes.map((type, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className={`flex items-center justify-center w-12 h-12 bg-${type.color}-100 rounded-lg mb-4 mx-auto`}>
                  <type.icon className={`h-6 w-6 text-${type.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{type.title}</h3>
                <p className="text-gray-600 mb-4">{type.description}</p>
                <ul className="space-y-2">
                  {type.features.map((feature, idx) => (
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
              Measurable Impact on Academic Operations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in scheduling efficiency and resource utilization
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-medium text-green-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-green-600" />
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
              How leading universities have transformed their academic planning processes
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
              Seamless System Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with essential academic and administrative systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
                <Zap className="h-6 w-6 text-green-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-green-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Optimize Your Academic Scheduling Today
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have revolutionized their academic planning with our AI-powered scheduling platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/college-management">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-green-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Scheduling Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
