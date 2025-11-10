import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Calendar, 
  ArrowRight, 
  CheckCircle,
  Clock,
  Users,
  BookOpen,
  Target,
  BarChart3,
  Award,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Brain,
  Settings,
  Shield,
  Home,
  MapPin,
  Bell,
  Smartphone
} from 'lucide-react'

export default function SchoolAcademicPlanningPage() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Timetable Generation",
      description: "Intelligent scheduling system that automatically creates optimal timetables considering teacher availability, room capacity, and curriculum requirements",
      details: [
        "Automated timetable generation with conflict resolution",
        "Teacher workload balancing and preference consideration",
        "Classroom and resource allocation optimization",
        "Subject-wise period distribution and timing",
        "Break and lunch schedule coordination",
        "Special event and holiday integration"
      ]
    },
    {
      icon: Calendar,
      title: "Academic Calendar Management",
      description: "Comprehensive academic year planning with term schedules, examination dates, and event coordination",
      details: [
        "Academic year and term structure planning",
        "Examination schedule creation and management",
        "Holiday and vacation planning integration",
        "School event and activity calendar coordination",
        "Parent-teacher meeting scheduling",
        "Academic milestone and deadline tracking"
      ]
    },
    {
      icon: Users,
      title: "Class & Section Management",
      description: "Efficient class organization with student allocation, teacher assignment, and capacity management",
      details: [
        "Class and section creation with capacity limits",
        "Student allocation based on academic performance",
        "Teacher assignment and subject coordination",
        "Classroom allocation and resource management",
        "Class monitor and leadership role assignment",
        "Class-wise activity and event planning"
      ]
    },
    {
      icon: BookOpen,
      title: "Curriculum Planning & Mapping",
      description: "Comprehensive curriculum management with lesson planning, syllabus tracking, and learning outcome mapping",
      details: [
        "Curriculum structure and syllabus organization",
        "Lesson plan creation and sharing platform",
        "Learning outcome mapping and assessment",
        "Subject-wise content planning and scheduling",
        "Cross-curricular activity integration",
        "Curriculum compliance and quality assurance"
      ]
    },
    {
      icon: Home,
      title: "Resource & Infrastructure Planning",
      description: "Optimal utilization of school resources including classrooms, laboratories, libraries, and equipment",
      details: [
        "Classroom and facility booking system",
        "Laboratory and equipment scheduling",
        "Library resource allocation and management",
        "Sports facility and playground scheduling",
        "Audio-visual equipment and technology booking",
        "Maintenance and cleaning schedule coordination"
      ]
    },
    {
      icon: Bell,
      title: "Smart Notification System",
      description: "Automated communication system for schedule changes, announcements, and important updates",
      details: [
        "Real-time schedule change notifications",
        "Teacher and student alert system",
        "Parent communication for schedule updates",
        "Emergency announcement and alert system",
        "Event reminder and notification management",
        "Mobile app integration for instant updates"
      ]
    }
  ]

  const planningAreas = [
    {
      title: "Timetable Management",
      description: "Automated scheduling and optimization",
      features: ["AI generation", "Conflict resolution", "Resource allocation", "Real-time updates"],
      icon: Clock,
      color: "green"
    },
    {
      title: "Academic Calendar",
      description: "Comprehensive year planning",
      features: ["Term planning", "Exam schedules", "Event coordination", "Holiday management"],
      icon: Calendar,
      color: "blue"
    },
    {
      title: "Resource Planning",
      description: "Facility and equipment optimization",
      features: ["Room booking", "Lab scheduling", "Equipment allocation", "Maintenance planning"],
      icon: Settings,
      color: "purple"
    },
    {
      title: "Communication",
      description: "Smart notification and updates",
      features: ["Schedule alerts", "Parent updates", "Emergency notifications", "Mobile integration"],
      icon: Smartphone,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "95% Scheduling Efficiency",
      description: "Optimal timetable generation with minimal conflicts",
      icon: Target,
      metric: "95%"
    },
    {
      title: "Time Savings",
      description: "Significant reduction in administrative planning time",
      icon: Clock,
      metric: "85%"
    },
    {
      title: "Resource Utilization",
      description: "Improved facility and equipment usage efficiency",
      icon: TrendingUp,
      metric: "90%"
    },
    {
      title: "Teacher Satisfaction",
      description: "High satisfaction with balanced workload and scheduling",
      icon: Award,
      metric: "92%"
    }
  ]

  const useCases = [
    {
      title: "DAV Public Schools Network",
      challenge: "Managing academic planning for 700+ schools with standardized curriculum delivery and diverse local requirements",
      solution: "Implemented AI-powered academic planning system with centralized curriculum management and local customization capabilities",
      results: [
        "Streamlined planning across 700+ schools",
        "Improved scheduling efficiency by 90%",
        "Enhanced curriculum compliance by 85%",
        "Reduced planning time by 80%"
      ]
    },
    {
      title: "Army Public Schools",
      challenge: "Coordinating academic schedules across 130+ schools with frequent staff transfers and standardized quality requirements",
      solution: "Deployed flexible academic planning platform with staff mobility support and quality standardization features",
      results: [
        "Unified planning across 130+ schools",
        "Improved staff transition efficiency by 75%",
        "Enhanced academic quality consistency by 80%",
        "Streamlined resource utilization by 85%"
      ]
    },
    {
      title: "Navodaya Vidyalaya Samiti",
      challenge: "Managing residential school schedules with integrated academic and hostel activities for 650+ schools",
      solution: "Implemented comprehensive planning system with residential integration and activity coordination features",
      results: [
        "Integrated planning for 650+ residential schools",
        "Improved activity coordination by 85%",
        "Enhanced student experience by 80%",
        "Achieved 95% schedule optimization"
      ]
    }
  ]

  const integrations = [
    { name: "Learning Management Systems", description: "Integration with curriculum delivery and lesson planning" },
    { name: "Student Information Systems", description: "Student data and academic record integration" },
    { name: "Teacher Management", description: "Faculty scheduling and workload management" },
    { name: "Examination Systems", description: "Exam scheduling and assessment coordination" },
    { name: "Communication Platforms", description: "Parent and student notification systems" },
    { name: "Resource Management", description: "Facility and equipment booking systems" },
    { name: "Mobile Applications", description: "Real-time schedule access and updates" },
    { name: "Analytics Platforms", description: "Planning efficiency and optimization analytics" }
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
              K-12 Academic Planning &
              <span className="block text-green-600">Scheduling</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform K-12 academic planning with AI-powered scheduling, resource optimization, 
              and comprehensive calendar management. Achieve 95% scheduling efficiency with 85% time savings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                <Link href="/demo/school-erp" className="flex items-center">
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
                <span>4.7/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span>AI-Powered</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-green-500" />
                <span>Smart Planning</span>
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
              Complete Academic Planning Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive K-12 academic planning and scheduling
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

      {/* Planning Areas Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Core Planning Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive coverage of all academic planning and scheduling needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {planningAreas.map((area, index) => (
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
              Measurable Planning Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in planning efficiency and resource utilization
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Major School Networks
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading K-12 institutions have transformed their academic planning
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
              Connect with essential K-12 educational and administrative systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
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
            Revolutionize Your Academic Planning
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join leading schools that have transformed their academic planning with AI-powered scheduling and comprehensive resource management
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-erp">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-green-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Planning Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
