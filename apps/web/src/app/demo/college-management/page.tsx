import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  ArrowLeft,
  Play,
  CheckCircle,
  ArrowRight,
  Users,
  Calendar,
  BookOpen,
  FileText,
  CreditCard,
  Shield,
  BarChart3,
  Building,
  UserCheck,
  Trophy,
  Monitor,
  Smartphone,
  Tablet,
  Clock,
  Star,
  Award,
  Target,
  Zap
} from 'lucide-react'

export default function CollegeManagementDemoPage() {
  const demoModules = [
    {
      icon: Users,
      title: "Student Lifecycle Management",
      description: "Experience comprehensive student management from admission to alumni",
      demoUrl: "/demo/student-lifecycle",
      features: ["CBCS Support", "Merit-based Admissions", "Alumni Tracking"],
      duration: "6 min"
    },
    {
      icon: Calendar,
      title: "Academic Planning & Scheduling",
      description: "Try advanced semester planning and timetable management",
      demoUrl: "/demo/academic-planning",
      features: ["Automated Scheduling", "Resource Optimization", "Conflict Resolution"],
      duration: "4 min"
    },
    {
      icon: BookOpen,
      title: "Curriculum & CBCS Management",
      description: "Explore CBCS curriculum design and elective management",
      demoUrl: "/demo/curriculum-management",
      features: ["CBCS Compliance", "Outcome Mapping", "Credit Tracking"],
      duration: "5 min"
    },
    {
      icon: FileText,
      title: "Examination & Assessment",
      description: "Test comprehensive exam management with SGPA/CGPA calculation",
      demoUrl: "/demo/examination-system",
      features: ["Online Exams", "Auto SGPA/CGPA", "Result Processing"],
      duration: "7 min"
    },
    {
      icon: Building,
      title: "Hostel & Transport Management",
      description: "Experience residential and transportation management",
      demoUrl: "/demo/hostel-transport",
      features: ["Room Allocation", "Mess Management", "Route Optimization"],
      duration: "4 min"
    },
    {
      icon: Trophy,
      title: "Placement & Career Services",
      description: "Try comprehensive placement management system",
      demoUrl: "/demo/placement-management",
      features: ["Company Relations", "Job Matching", "Career Tracking"],
      duration: "5 min"
    }
  ]

  const demoFeatures = [
    "Full access to all college modules for 30 days",
    "CBCS-compliant sample data pre-loaded",
    "UGC/AICTE compliance features included",
    "Live chat support during demo",
    "Mobile app access for all stakeholders",
    "No credit card required for trial"
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <section className="py-4 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/services/college-management" className="hover:text-purple-600">
              College Management
            </Link>
            <span>/</span>
            <span className="text-gray-900">Free Demo</span>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                <Play className="h-4 w-4 mr-2" />
                College Demo
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Try College Management
              <span className="text-purple-600"> System</span>
              <br />for Free
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Experience the full power of UniERP College Management System with CBCS compliance, 
              UGC/AICTE reporting, and placement management. Start exploring immediately!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 text-lg">
                <Play className="mr-2 h-5 w-5" />
                Start Interactive Demo
              </Button>
              <Link href="/demo/schedule">
                <Button variant="outline" className="px-8 py-3 text-lg">
                  Schedule Live Demo
                </Button>
              </Link>
            </div>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                CBCS Compliant
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                UGC/AICTE Ready
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                30-Day Free Trial
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Modules Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Explore College Management Modules
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Try each module individually or experience the complete integrated system
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {demoModules.map((module, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                    <module.icon className="h-6 w-6 text-purple-600 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    {module.duration}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{module.title}</h3>
                <p className="text-gray-600 mb-4">{module.description}</p>
                <div className="space-y-2 mb-6">
                  {module.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
                <Link href={module.demoUrl}>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                    <Play className="mr-2 h-4 w-4" />
                    Try Demo
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                What's Included in Your College Demo
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Get complete access to all college-specific features including CBCS compliance, 
                placement management, and UGC/AICTE reporting.
              </p>
              <div className="space-y-4">
                {demoFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                  Start Full Demo Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-medium text-gray-900 mb-6 text-center">College Demo Access</h3>
              <div className="space-y-6">
                <div className="flex items-center p-4 bg-purple-50 rounded-lg">
                  <Monitor className="h-8 w-8 text-purple-600 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Admin Dashboard</h4>
                    <p className="text-sm text-gray-600">Full college administration portal</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-blue-50 rounded-lg">
                  <Smartphone className="h-8 w-8 text-blue-600 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Mobile Apps</h4>
                    <p className="text-sm text-gray-600">Student and faculty mobile access</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-green-50 rounded-lg">
                  <Tablet className="h-8 w-8 text-green-600 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Parent Portal</h4>
                    <p className="text-sm text-gray-600">Parent engagement interface</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Link href="/demo/guided-tour">
                  <Button variant="outline" className="w-full">
                    Take Guided Tour
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Metrics Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              College Success Metrics
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Colleges using our demo typically see these improvements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-purple-600" />
              </div>
              <div className="text-3xl font-medium text-purple-600 mb-2">60%</div>
              <div className="text-gray-600">Admin Efficiency Increase</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-3xl font-medium text-green-600 mb-2">40%</div>
              <div className="text-gray-600">Placement Rate Improvement</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-3xl font-medium text-blue-600 mb-2">90%</div>
              <div className="text-gray-600">CBCS Compliance Achievement</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-orange-600" />
              </div>
              <div className="text-3xl font-medium text-orange-600 mb-2">4.8/5</div>
              <div className="text-gray-600">User Satisfaction Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Ready to Transform Your College?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Start your free demo today and see how UniERP can revolutionize 
            your college management with CBCS compliance and advanced features.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 text-lg">
              <Play className="mr-2 h-5 w-5" />
              Start Demo Now
            </Button>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3 text-lg">
                Talk to Sales
              </Button>
            </Link>
          </div>
          <div className="mt-8 text-purple-100 text-sm">
            No credit card required • CBCS compliant • Full access for 30 days
          </div>
        </div>
      </section>
    </div>
  )
}
