import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Calendar, 
  ArrowRight, 
  CheckCircle, 
  Clock,
  Users,
  Smartphone,
  Fingerprint,
  CreditCard,
  Bell,
  BarChart3,
  Phone,
  Mail,
  Shield,
  Zap
} from 'lucide-react'

export default function AttendanceManagementPage() {
  const features = [
    {
      icon: Fingerprint,
      title: "Biometric Integration",
      description: "Advanced fingerprint and facial recognition for accurate attendance tracking",
      details: [
        "Fingerprint scanner integration",
        "Facial recognition technology",
        "Anti-spoofing security measures",
        "Multiple biometric device support",
        "Real-time attendance capture",
        "Backup manual entry options"
      ]
    },
    {
      icon: CreditCard,
      title: "RFID Card System",
      description: "Contactless RFID card-based attendance with instant tracking",
      details: [
        "RFID card issuance and management",
        "Contactless attendance marking",
        "Lost card replacement system",
        "Multiple entry point support",
        "Integration with student ID cards",
        "Visitor management system"
      ]
    },
    {
      icon: Smartphone,
      title: "Mobile App Attendance",
      description: "Teacher and student mobile apps for flexible attendance management",
      details: [
        "Teacher mobile app for class attendance",
        "Student self-check-in capabilities",
        "GPS-based location verification",
        "Offline attendance sync",
        "Photo verification options",
        "Bulk attendance marking"
      ]
    },
    {
      icon: Bell,
      title: "Real-time Notifications",
      description: "Instant SMS and email alerts to parents about attendance status",
      details: [
        "Instant absence notifications to parents",
        "Late arrival and early departure alerts",
        "Weekly attendance summary reports",
        "Customizable notification templates",
        "Multi-language notification support",
        "Emergency contact notifications"
      ]
    },
    {
      icon: BarChart3,
      title: "Analytics & Reports",
      description: "Comprehensive attendance analytics with detailed reporting capabilities",
      details: [
        "Daily, weekly, monthly attendance reports",
        "Student-wise attendance analytics",
        "Class and subject-wise statistics",
        "Attendance trend analysis",
        "Defaulter identification reports",
        "Export capabilities (PDF, Excel)"
      ]
    },
    {
      icon: Users,
      title: "Multi-User Access",
      description: "Role-based access for administrators, teachers, students, and parents",
      details: [
        "Admin dashboard with full control",
        "Teacher interface for class management",
        "Student portal for attendance view",
        "Parent access to child's attendance",
        "Bulk operations for administrators",
        "Audit trail for all activities"
      ]
    }
  ]

  const benefits = [
    "99.9% accurate attendance tracking with biometric verification",
    "Real-time parent notifications reduce communication gaps",
    "Automated reports save 10+ hours of manual work weekly",
    "Integration with academic performance tracking",
    "Contactless attendance options for health safety",
    "Mobile accessibility for remote and hybrid learning"
  ]

  const useCases = [
    {
      title: "Large Public School",
      description: "Managing 2000+ students across multiple buildings with biometric systems",
      results: "Reduced attendance processing time by 85%, improved accuracy to 99.8%"
    },
    {
      title: "Private International School", 
      description: "RFID-based system with parent mobile app integration",
      results: "100% parent engagement, zero attendance disputes, streamlined operations"
    },
    {
      title: "Rural Government School",
      description: "Mobile app-based attendance for areas with limited infrastructure",
      results: "Increased attendance rate by 15%, better parent-teacher communication"
    }
  ]

  const integrations = [
    { name: "Biometric Devices", description: "Fingerprint and facial recognition scanners" },
    { name: "RFID Systems", description: "Contactless card readers and management" },
    { name: "SMS Gateways", description: "Bulk SMS providers for notifications" },
    { name: "Email Services", description: "Automated email notification systems" },
    { name: "Mobile Apps", description: "iOS and Android native applications" },
    { name: "Academic Systems", description: "Integration with gradebooks and LMS" }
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
              Smart Attendance
              <span className="block text-green-600">Management System</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Real-time attendance tracking with biometric integration, RFID cards, and mobile app support. 
              Automated notifications keep parents informed instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                <Link href="/demo/school-management" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-3">
                <Link href="/contact">Schedule Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Attendance Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for accurate, efficient, and automated attendance management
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

      {/* Use Cases Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Real-World Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how schools are transforming attendance management with our smart solutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{useCase.title}</h3>
                <p className="text-gray-600 mb-4">{useCase.description}</p>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm font-normal text-green-800">{useCase.results}</p>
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
              Seamless Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with your existing systems and hardware for a complete attendance solution
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Key Benefits
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your school's attendance management with measurable improvements
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start p-4">
                <CheckCircle className="h-6 w-6 text-green-500 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-green-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Ready to Modernize Your Attendance System?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join thousands of schools using our smart attendance management system
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-management">Start Free Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-green-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Call Sales: +91-9876543210
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
