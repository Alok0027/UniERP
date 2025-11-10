import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  FileText, 
  ArrowRight, 
  CheckCircle,
  Monitor,
  Shield,
  BarChart3,
  Clock,
  Users,
  Award,
  Target,
  BookOpen,
  Calculator,
  Download,
  Upload,
  Star,
  TrendingUp,
  Zap,
  Play,
  Phone
} from 'lucide-react'

export default function ExaminationSystemPage() {
  const features = [
    {
      icon: Monitor,
      title: "Online & Offline Examination Support",
      description: "Flexible examination modes with secure online proctoring and traditional paper-based options",
      details: [
        "Secure online exam platform with anti-cheating measures",
        "Offline exam paper generation and management",
        "Hybrid examination support for blended assessments",
        "Real-time proctoring with AI-powered monitoring",
        "Mobile-responsive exam interface for tablets",
        "Automatic backup and recovery systems"
      ]
    },
    {
      icon: BookOpen,
      title: "Question Bank & Paper Generation",
      description: "Comprehensive question bank management with automated paper generation and difficulty balancing",
      details: [
        "Subject-wise question bank with taxonomy tagging",
        "Difficulty level classification (Easy, Medium, Hard)",
        "Automated paper generation with blueprint compliance",
        "Question type support (MCQ, Short Answer, Essay)",
        "Image and multimedia question support",
        "Question analytics and usage tracking"
      ]
    },
    {
      icon: Calculator,
      title: "Automated Grading & Result Processing",
      description: "Intelligent grading system with customizable rubrics and instant result generation",
      details: [
        "Automated MCQ grading with instant results",
        "Rubric-based evaluation for subjective answers",
        "Grade moderation and review workflows",
        "Statistical analysis and grade distribution",
        "Bulk result processing and validation",
        "Grade appeal and re-evaluation system"
      ]
    },
    {
      icon: Users,
      title: "Hall Ticket & Seat Allocation",
      description: "Automated hall ticket generation with intelligent seat allocation and venue management",
      details: [
        "Automated hall ticket generation with QR codes",
        "Intelligent seat allocation with conflict resolution",
        "Venue capacity management and optimization",
        "Invigilator assignment and scheduling",
        "Student photo verification system",
        "Emergency contact and special needs handling"
      ]
    },
    {
      icon: BarChart3,
      title: "Result Publishing & Analytics",
      description: "Comprehensive result management with detailed analytics and performance insights",
      details: [
        "Secure result publishing with access controls",
        "Individual and class performance analytics",
        "Subject-wise performance comparison",
        "Historical trend analysis and predictions",
        "Parent and student result portals",
        "Automated transcript generation"
      ]
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Bank-grade security with comprehensive audit trails and regulatory compliance",
      details: [
        "End-to-end encryption for all exam data",
        "Comprehensive audit logs and monitoring",
        "Role-based access control for exam management",
        "Secure result storage and backup",
        "Compliance with educational board requirements",
        "Data privacy and GDPR compliance"
      ]
    }
  ]

  const benefits = [
    {
      title: "90% Time Reduction",
      description: "Automated processes reduce exam management time from weeks to days",
      icon: Clock,
      metric: "90%"
    },
    {
      title: "99.9% Accuracy",
      description: "Eliminate human errors in grading and result calculation",
      icon: Target,
      metric: "99.9%"
    },
    {
      title: "Instant Results",
      description: "Students and parents get results immediately after exam completion",
      icon: TrendingUp,
      metric: "Real-time"
    },
    {
      title: "Cost Savings",
      description: "Reduce paper, printing, and administrative costs by up to 70%",
      icon: Award,
      metric: "70%"
    }
  ]

  const examTypes = [
    {
      title: "Formative Assessments",
      description: "Continuous evaluation with quick quizzes and assignments",
      features: ["Weekly quizzes", "Assignment tracking", "Progress monitoring", "Instant feedback"]
    },
    {
      title: "Summative Examinations",
      description: "Comprehensive term-end and annual examinations",
      features: ["Term examinations", "Annual assessments", "Board exam preparation", "Result analytics"]
    },
    {
      title: "Competitive Exams",
      description: "Entrance exam preparation and mock tests",
      features: ["Mock test series", "Entrance exam prep", "Competitive analysis", "Performance ranking"]
    },
    {
      title: "Certification Exams",
      description: "Professional certification and skill assessment",
      features: ["Skill assessments", "Certificate generation", "Industry standards", "Competency mapping"]
    }
  ]

  const useCases = [
    {
      title: "CBSE Affiliated Schools Network",
      challenge: "Managing board exam preparation and internal assessments for 500+ schools",
      solution: "Implemented comprehensive examination system with CBSE compliance",
      results: [
        "100% CBSE compliance maintained across all schools",
        "Reduced exam preparation time by 60%",
        "Improved board exam results by 15%",
        "Streamlined internal assessment processes"
      ]
    },
    {
      title: "State Education Board",
      challenge: "Conducting state-wide examinations for 100,000+ students",
      solution: "Deployed scalable online examination platform with secure processing",
      results: [
        "Successfully conducted exams for 100K+ students",
        "Zero security incidents or data breaches",
        "Results published 50% faster than previous years",
        "Reduced operational costs by 40%"
      ]
    }
  ]

  const integrations = [
    { name: "CBSE DigiLocker", description: "Direct integration with CBSE digital certificate system" },
    { name: "Aadhaar Verification", description: "Student identity verification using Aadhaar" },
    { name: "Payment Gateways", description: "Secure exam fee collection and processing" },
    { name: "SMS/Email Services", description: "Automated notifications and result alerts" },
    { name: "Biometric Systems", description: "Fingerprint and facial recognition for security" },
    { name: "Cloud Storage", description: "Secure storage and backup of examination data" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
              <FileText className="h-8 w-8 text-red-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Examination
              <span className="block text-red-600">Management System</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your examination processes with automated grading, secure online exams, 
              and comprehensive analytics. Reduce exam management time by 90% while ensuring 99.9% accuracy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
                <Link href="/demo/school-management" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 px-8 py-3">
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
                <span>Bank-Grade Security</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                <span>CBSE Approved</span>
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
              Complete Examination Management Suite
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From question bank management to result publishing - everything you need for seamless examinations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-red-600" />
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
              Measurable Impact & Results
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See the dramatic improvements schools achieve with our examination system
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-medium text-red-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Types Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Support for All Examination Types
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexible platform that adapts to your specific examination requirements
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {examTypes.map((type, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{type.title}</h3>
                <p className="text-gray-600 mb-4">{type.description}</p>
                <ul className="space-y-2">
                  {type.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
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

      {/* Use Cases Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Proven Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real implementations that have transformed examination processes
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
              Seamless Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with essential educational and security systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                <Zap className="h-6 w-6 text-red-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-red-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Ready to Revolutionize Your Examinations?
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Join thousands of schools that have transformed their examination processes with our secure, efficient platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-management">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-red-700 px-8 py-3">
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
