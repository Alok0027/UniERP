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
  GraduationCap,
  Monitor,
  Smartphone,
  Tablet,
  Clock,
  Star,
  Award,
  Target,
  Zap
} from 'lucide-react'

export default function SchoolManagementDemoPage() {
  const demoModules = [
    {
      icon: Users,
      title: "Student Information System",
      description: "Explore comprehensive student profiles and management",
      demoUrl: "/demo/student-dashboard",
      features: ["Digital Profiles", "Document Management", "Parent Portal"],
      duration: "5 min"
    },
    {
      icon: Calendar,
      title: "Attendance Management",
      description: "See real-time attendance tracking in action",
      demoUrl: "/demo/attendance-system",
      features: ["Biometric Integration", "Real-time Tracking", "Parent Notifications"],
      duration: "3 min"
    },
    {
      icon: BookOpen,
      title: "Academic Management",
      description: "Experience curriculum and grade management",
      demoUrl: "/demo/academic-system",
      features: ["Lesson Planning", "Grade Books", "Progress Reports"],
      duration: "4 min"
    },
    {
      icon: FileText,
      title: "Examination System",
      description: "Try our comprehensive exam management platform",
      demoUrl: "/demo/examination-system",
      features: ["Online Exams", "Auto Grading", "Result Processing"],
      duration: "6 min"
    },
    {
      icon: CreditCard,
      title: "Fee Management",
      description: "Test fee collection and payment processing",
      demoUrl: "/demo/fee-system",
      features: ["Online Payments", "Fee Tracking", "Automated Reminders"],
      duration: "3 min"
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "View real-time school performance analytics",
      demoUrl: "/demo/analytics-dashboard",
      features: ["Live Dashboards", "Custom Reports", "Performance Insights"],
      duration: "4 min"
    }
  ]

  const demoFeatures = [
    "Full access to all modules for 30 days",
    "Sample data pre-loaded for testing",
    "Live chat support during demo",
    "Mobile app access included",
    "Video tutorials and guides",
    "No credit card required"
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <section className="py-4 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/services/school-management" className="hover:text-blue-600">
              School Management
            </Link>
            <span>/</span>
            <span className="text-gray-900">Free Demo</span>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                <Play className="h-4 w-4 mr-2" />
                Interactive Demo
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Try School Management
              <span className="text-blue-600"> System</span>
              <br />for Free
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Experience the full power of UniERP School Management System with our 
              interactive demo. No signup required - start exploring immediately!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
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
                No Credit Card Required
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                Full Feature Access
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
              Explore All Modules
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Try each module individually or experience the complete integrated system
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {demoModules.map((module, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <module.icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors" />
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
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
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
                What's Included in Your Demo
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Get complete access to all features and experience the system 
                just like your school would use it.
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
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                  Start Full Demo Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-medium text-gray-900 mb-6 text-center">Demo Access Options</h3>
              <div className="space-y-6">
                <div className="flex items-center p-4 bg-blue-50 rounded-lg">
                  <Monitor className="h-8 w-8 text-blue-600 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Web Dashboard</h4>
                    <p className="text-sm text-gray-600">Full admin and teacher portal access</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-green-50 rounded-lg">
                  <Smartphone className="h-8 w-8 text-green-600 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Mobile Apps</h4>
                    <p className="text-sm text-gray-600">iOS and Android app demos</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-purple-50 rounded-lg">
                  <Tablet className="h-8 w-8 text-purple-600 mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Parent Portal</h4>
                    <p className="text-sm text-gray-600">Experience the parent interface</p>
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
              See the Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Schools using our demo typically see these improvements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-3xl font-medium text-blue-600 mb-2">50%</div>
              <div className="text-gray-600">Reduction in Admin Time</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-3xl font-medium text-green-600 mb-2">95%</div>
              <div className="text-gray-600">Parent Satisfaction</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-purple-600" />
              </div>
              <div className="text-3xl font-medium text-purple-600 mb-2">80%</div>
              <div className="text-gray-600">Faster Data Access</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-orange-600" />
              </div>
              <div className="text-3xl font-medium text-orange-600 mb-2">4.9/5</div>
              <div className="text-gray-600">User Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Ready to Transform Your School?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Start your free demo today and see how UniERP can revolutionize 
            your school management in just minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg">
              <Play className="mr-2 h-5 w-5" />
              Start Demo Now
            </Button>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 text-lg">
                Talk to Sales
              </Button>
            </Link>
          </div>
          <div className="mt-8 text-blue-100 text-sm">
            No credit card required • Full access for 30 days • Setup in under 5 minutes
          </div>
        </div>
      </section>
    </div>
  )
}
