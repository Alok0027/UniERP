import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Calendar, 
  ArrowRight, 
  CheckCircle, 
  Clock,
  Users,
  BookOpen,
  Settings,
  BarChart3,
  Target,
  Zap,
  Star,
  Shield,
  Award,
  TrendingUp,
  Phone,
  Brain,
  Globe,
  MapPin,
  FileText,
  Layers
} from 'lucide-react'

export default function AcademicPlanningPage() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Timetable Generation",
      description: "Advanced AI algorithms for optimal timetable creation with multi-constraint optimization and conflict resolution",
      details: [
        "Machine learning-based scheduling optimization",
        "Multi-constraint satisfaction algorithms",
        "Real-time conflict detection and auto-resolution",
        "Faculty preference and availability integration",
        "Room capacity and equipment requirement matching",
        "Multi-campus and multi-department coordination"
      ]
    },
    {
      icon: Calendar,
      title: "Comprehensive Academic Calendar Management",
      description: "Complete academic year planning with semester coordination, examination scheduling, and holiday management",
      details: [
        "Multi-semester academic calendar design",
        "Examination and assessment schedule coordination",
        "Holiday and break period management",
        "Academic event and milestone tracking",
        "Regulatory compliance and deadline management",
        "International academic calendar synchronization"
      ]
    },
    {
      icon: Users,
      title: "Faculty Workload Optimization",
      description: "Intelligent faculty assignment with workload balancing, expertise matching, and performance optimization",
      details: [
        "Teaching load calculation and distribution",
        "Faculty expertise and course matching algorithms",
        "Research and administrative duty balancing",
        "Sabbatical and leave management integration",
        "Performance impact analysis and optimization",
        "Guest faculty and visiting professor coordination"
      ]
    },
    {
      icon: MapPin,
      title: "Resource & Infrastructure Management",
      description: "Complete resource allocation with room scheduling, equipment management, and facility optimization",
      details: [
        "Classroom and laboratory allocation optimization",
        "Equipment and technology resource scheduling",
        "Library and study space coordination",
        "Auditorium and conference hall management",
        "Parking and transportation resource planning",
        "Maintenance and facility upgrade scheduling"
      ]
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics & Optimization",
      description: "Data-driven insights for academic planning with predictive analytics and performance optimization",
      details: [
        "Utilization rate analysis and optimization",
        "Student enrollment prediction and planning",
        "Faculty performance and satisfaction analytics",
        "Resource efficiency and cost optimization",
        "Academic outcome correlation analysis",
        "Predictive modeling for future planning"
      ]
    },
    {
      icon: Globe,
      title: "Multi-Campus & International Coordination",
      description: "Seamless coordination across multiple campuses with international program support and global standards",
      details: [
        "Multi-campus timetable synchronization",
        "International exchange program coordination",
        "Time zone and cultural consideration management",
        "Global academic standard compliance",
        "Cross-campus resource sharing optimization",
        "International faculty and student integration"
      ]
    }
  ]

  const planningCategories = [
    {
      title: "Semester Planning",
      description: "Comprehensive semester and course planning",
      features: ["Course scheduling", "Credit management", "Prerequisite tracking", "Elective coordination"],
      icon: BookOpen,
      color: "green"
    },
    {
      title: "Resource Allocation",
      description: "Optimal allocation of facilities and resources",
      features: ["Room assignment", "Equipment scheduling", "Lab coordination", "Library resources"],
      icon: MapPin,
      color: "blue"
    },
    {
      title: "Faculty Management",
      description: "Faculty assignment and workload optimization",
      features: ["Teaching assignments", "Research time", "Administrative duties", "Professional development"],
      icon: Users,
      color: "purple"
    },
    {
      title: "Examination Planning",
      description: "Comprehensive examination and assessment scheduling",
      features: ["Exam timetables", "Invigilation duties", "Result processing", "Grade management"],
      icon: FileText,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "95% Efficiency Gain",
      description: "Improved scheduling efficiency through AI-powered optimization",
      icon: Target,
      metric: "95%"
    },
    {
      title: "80% Time Reduction",
      description: "Reduced time spent on manual timetable creation and management",
      icon: Clock,
      metric: "80%"
    },
    {
      title: "Resource Utilization",
      description: "Optimal utilization of classrooms, labs, and faculty resources",
      icon: TrendingUp,
      metric: "92%"
    },
    {
      title: "Faculty Satisfaction",
      description: "High faculty satisfaction with balanced workload and preferences",
      icon: Award,
      metric: "4.7/5"
    }
  ]

  const useCases = [
    {
      title: "University of Mumbai",
      challenge: "Managing academic planning for 500,000+ students across 700+ affiliated colleges with complex scheduling requirements",
      solution: "Implemented AI-powered academic planning system with multi-campus coordination and automated conflict resolution",
      results: [
        "Streamlined planning for 500K+ students",
        "Reduced scheduling conflicts by 90%",
        "Improved resource utilization by 85%",
        "Enhanced faculty satisfaction by 40%"
      ]
    },
    {
      title: "Anna University",
      challenge: "Coordinating academic schedules across 550+ engineering colleges with diverse program requirements and examination coordination",
      solution: "Deployed comprehensive academic planning platform with examination integration and multi-college coordination",
      results: [
        "Unified planning across 550+ colleges",
        "Reduced examination scheduling time by 75%",
        "Improved academic calendar compliance by 95%",
        "Enhanced coordination efficiency by 60%"
      ]
    },
    {
      title: "Osmania University",
      challenge: "Managing complex academic planning for 300+ colleges with traditional and professional programs across multiple campuses",
      solution: "Implemented integrated academic planning system with traditional and modern program support",
      results: [
        "Coordinated planning for 300+ colleges",
        "Improved timetable accuracy by 88%",
        "Reduced administrative overhead by 70%",
        "Enhanced academic quality by 35%"
      ]
    }
  ]

  const integrations = [
    { name: "Student Information System", description: "Seamless integration with student records and enrollment data" },
    { name: "Faculty Management System", description: "Integration with faculty profiles and availability tracking" },
    { name: "Examination System", description: "Coordination with examination scheduling and assessment management" },
    { name: "Resource Management", description: "Integration with facility and equipment management systems" },
    { name: "Financial Management", description: "Budget and cost optimization integration" },
    { name: "Learning Management System", description: "LMS integration for course delivery coordination" },
    { name: "Mobile Applications", description: "Mobile app integration for real-time updates and notifications" },
    { name: "Analytics Platforms", description: "Advanced analytics and reporting integration" }
  ]

  const planningFeatures = [
    "Multi-semester academic calendar planning",
    "AI-powered timetable generation and optimization",
    "Faculty workload balancing and assignment",
    "Resource allocation and facility management",
    "Examination and assessment coordination",
    "International program and exchange support",
    "Multi-campus synchronization and coordination",
    "Predictive analytics and optimization recommendations"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
              <Calendar className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              University Academic Planning &
              <span className="block text-green-600">Scheduling</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your university's academic planning with AI-powered scheduling, comprehensive resource management, 
              and multi-campus coordination. Achieve 95% efficiency gains with 80% time reduction in planning processes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                <Link href="/demo/university-management" className="flex items-center">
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
                <Shield className="h-5 w-5 text-green-500" />
                <span>UGC Approved</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                <span>AI-Powered</span>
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
              Complete University Planning Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive academic planning and scheduling at university scale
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

      {/* Planning Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Advanced Planning Features
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive academic planning capabilities for modern university operations
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {planningFeatures.map((feature, index) => (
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
                  <h4 className="font-semibold text-gray-900 mb-2">Planning Efficiency Metrics</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Brain className="h-12 w-12 text-green-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Efficiency Gain:</span>
                        <span className="font-semibold text-green-600">95%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Time Reduction:</span>
                        <span className="font-semibold text-blue-600">80%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Resource Utilization:</span>
                        <span className="font-semibold text-purple-600">92%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Satisfaction:</span>
                        <span className="font-semibold text-orange-600">4.7/5</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Planning Categories Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Planning Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete support for all aspects of university academic planning
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {planningCategories.map((category, index) => (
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
              Measurable Planning Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in planning efficiency and operational excellence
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
              Success Stories from Major Universities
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
              Comprehensive System Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with essential university and academic systems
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
            Revolutionize Your University Planning
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have transformed their academic planning with AI-powered optimization and comprehensive coordination
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/university-management">Start Free 30-Day Trial</Link>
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
