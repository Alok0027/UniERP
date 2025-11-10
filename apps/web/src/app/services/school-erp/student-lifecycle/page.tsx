import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Users, 
  ArrowRight, 
  CheckCircle,
  UserPlus,
  GraduationCap,
  BarChart3,
  Award,
  TrendingUp,
  Clock,
  Target,
  Star,
  Phone,
  Zap,
  Brain,
  Heart,
  Shield,
  BookOpen,
  Calendar,
  FileText
} from 'lucide-react'

export default function SchoolStudentLifecyclePage() {
  const features = [
    {
      icon: UserPlus,
      title: "Digital Admission Management",
      description: "Streamlined admission process with online applications, document verification, and merit-based selection",
      details: [
        "Online application portal with document upload",
        "Automated eligibility verification and merit calculation",
        "Interview scheduling and assessment management",
        "Admission decision tracking and communication",
        "Fee payment integration and confirmation",
        "Enrollment completion and class allocation"
      ]
    },
    {
      icon: Users,
      title: "Student Information System",
      description: "Comprehensive student database with academic records, personal information, and family details",
      details: [
        "Complete student profiles with photo and personal details",
        "Academic history and grade progression tracking",
        "Family information and emergency contact management",
        "Medical records and health information tracking",
        "Disciplinary records and behavioral observations",
        "Extracurricular activities and achievement records"
      ]
    },
    {
      icon: BarChart3,
      title: "Academic Performance Analytics",
      description: "Advanced analytics for tracking student progress, identifying at-risk students, and personalized interventions",
      details: [
        "Real-time grade tracking and performance analysis",
        "Learning outcome assessment and skill development",
        "At-risk student identification and early intervention",
        "Personalized learning path recommendations",
        "Parent-teacher communication and progress updates",
        "Comparative analysis and benchmarking"
      ]
    },
    {
      icon: Award,
      title: "Achievement & Recognition System",
      description: "Comprehensive tracking of student achievements, awards, and recognition across academic and extracurricular activities",
      details: [
        "Academic excellence tracking and honor roll management",
        "Sports and competition achievement recording",
        "Leadership and community service recognition",
        "Digital badge and certificate generation",
        "Achievement portfolio creation and sharing",
        "Scholarship and award opportunity matching"
      ]
    },
    {
      icon: GraduationCap,
      title: "Graduation & Alumni Management",
      description: "Complete graduation process management with alumni tracking and engagement programs",
      details: [
        "Graduation eligibility verification and ceremony planning",
        "Alumni database creation and maintenance",
        "Career tracking and success story documentation",
        "Alumni engagement and networking events",
        "Mentorship program coordination",
        "Alumni feedback and institutional improvement"
      ]
    },
    {
      icon: Heart,
      title: "Student Support Services",
      description: "Comprehensive student support with counseling, special needs accommodation, and wellness programs",
      details: [
        "Academic counseling and career guidance services",
        "Special needs support and accommodation planning",
        "Mental health and wellness program coordination",
        "Peer support and mentoring programs",
        "Crisis intervention and emergency response",
        "Student feedback and satisfaction monitoring"
      ]
    }
  ]

  const benefits = [
    {
      title: "96% Student Satisfaction",
      description: "High satisfaction with comprehensive student support and services",
      icon: Heart,
      metric: "96%"
    },
    {
      title: "Administrative Efficiency",
      description: "Significant improvement in administrative processes and workflows",
      icon: TrendingUp,
      metric: "80%"
    },
    {
      title: "Academic Performance",
      description: "Improved student academic outcomes and achievement rates",
      icon: Target,
      metric: "85%"
    },
    {
      title: "Parent Engagement",
      description: "Enhanced parent involvement and communication satisfaction",
      icon: Users,
      metric: "92%"
    }
  ]

  const useCases = [
    {
      title: "Delhi Public School Network",
      challenge: "Managing student lifecycle for 15,000+ students across 25 schools with diverse academic programs and standardized quality requirements",
      solution: "Implemented comprehensive student management system with centralized database, standardized processes, and real-time analytics",
      results: [
        "Streamlined management for 15K+ students",
        "Improved academic performance tracking by 85%",
        "Enhanced parent satisfaction by 90%",
        "Reduced administrative workload by 75%"
      ]
    },
    {
      title: "Ryan International Schools",
      challenge: "Coordinating student services across 135+ schools with consistent quality standards and personalized attention",
      solution: "Deployed unified student lifecycle platform with school-specific customization, performance analytics, and family engagement tools",
      results: [
        "Unified management across 135+ schools",
        "Improved student support services by 80%",
        "Enhanced academic outcomes by 70%",
        "Increased operational efficiency by 85%"
      ]
    },
    {
      title: "Kendriya Vidyalaya Sangathan",
      challenge: "Managing 1,200+ schools with standardized curriculum delivery while maintaining individual student focus and support",
      solution: "Implemented scalable student management system with standardized processes, individual tracking, and comprehensive reporting",
      results: [
        "Standardized processes across 1,200+ schools",
        "Improved student tracking and support by 75%",
        "Enhanced academic quality by 80%",
        "Achieved 95% parent satisfaction rate"
      ]
    }
  ]

  const integrations = [
    { name: "Learning Management Systems", description: "Integration with curriculum delivery and assessment platforms" },
    { name: "Parent Communication Apps", description: "Real-time updates and engagement with families" },
    { name: "Assessment Platforms", description: "Academic performance tracking and analytics integration" },
    { name: "Library Management", description: "Student reading records and resource utilization tracking" },
    { name: "Transport Systems", description: "Student transportation and safety monitoring integration" },
    { name: "Health Management", description: "Medical records and health monitoring system integration" },
    { name: "Fee Management", description: "Financial tracking and payment processing integration" },
    { name: "Alumni Networks", description: "Graduate tracking and engagement platform integration" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              K-12 Student Lifecycle
              <span className="block text-blue-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform K-12 student management with comprehensive lifecycle tracking, academic analytics, 
              and personalized support services. Achieve 96% student satisfaction with 80% efficiency improvement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                <Link href="/demo/school-erp" className="flex items-center">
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
                <span>Student-Centric</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                <span>K-12 Excellence</span>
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
              Complete Student Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive K-12 student lifecycle management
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

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Measurable Student Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in student outcomes and operational efficiency
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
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
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Leading Schools
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How premier K-12 institutions have transformed their student management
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
              Connect with essential K-12 educational and administrative systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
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
            Transform Your K-12 Student Management
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join leading schools that have revolutionized their student lifecycle management with comprehensive tracking and personalized support
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-erp">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-blue-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Education Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
