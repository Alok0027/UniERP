import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  FileText, 
  ArrowRight, 
  CheckCircle,
  Calculator,
  Monitor,
  Shield,
  BarChart3,
  Clock,
  Award,
  Target,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Brain,
  Users,
  Globe,
  Settings,
  Database,
  Lock
} from 'lucide-react'

export default function ExaminationPage() {
  const features = [
    {
      icon: Monitor,
      title: "Online Examination Platform",
      description: "Comprehensive online examination system with secure browser, anti-cheating measures, and real-time monitoring",
      details: [
        "Secure browser with lockdown features and screen monitoring",
        "AI-powered proctoring with facial recognition and behavior analysis",
        "Multiple question types: MCQ, descriptive, coding, and multimedia",
        "Randomized question paper generation with question bank",
        "Real-time exam monitoring and suspicious activity detection",
        "Automatic submission and backup with network failure recovery"
      ]
    },
    {
      icon: Calculator,
      title: "CBCS Grade Calculation",
      description: "Automated SGPA/CGPA calculation with CBCS compliance, grade point management, and transcript generation",
      details: [
        "Automated SGPA/CGPA calculation with CBCS framework",
        "Grade point system configuration and credit management",
        "Semester-wise and cumulative grade tracking",
        "Grade distribution analysis and statistical reports",
        "Transcript generation with official formatting",
        "Grade verification and audit trail maintenance"
      ]
    },
    {
      icon: Brain,
      title: "Question Bank Management",
      description: "Advanced question bank with taxonomy classification, difficulty levels, and intelligent question selection",
      details: [
        "Comprehensive question bank with subject-wise categorization",
        "Bloom's taxonomy classification and difficulty level mapping",
        "Question metadata management with tags and keywords",
        "Intelligent question selection for balanced paper generation",
        "Collaborative question creation with faculty contribution",
        "Question quality assurance and review workflow"
      ]
    },
    {
      icon: BarChart3,
      title: "Assessment Analytics & Insights",
      description: "Advanced analytics for assessment performance, learning outcomes, and institutional research",
      details: [
        "Student performance analytics with trend analysis",
        "Course outcome assessment and attainment measurement",
        "Question-wise analysis and difficulty calibration",
        "Comparative performance analysis across batches",
        "Learning outcome correlation with assessment results",
        "Predictive analytics for student success and intervention"
      ]
    },
    {
      icon: Shield,
      title: "Examination Security & Integrity",
      description: "Multi-layer security framework ensuring examination integrity and preventing academic misconduct",
      details: [
        "Multi-factor authentication and identity verification",
        "Encrypted question papers with digital watermarking",
        "Real-time plagiarism detection and similarity analysis",
        "Secure answer sheet handling with digital signatures",
        "Audit trail for all examination activities",
        "Incident reporting and investigation management"
      ]
    },
    {
      icon: Users,
      title: "Examination Administration",
      description: "Complete examination lifecycle management from scheduling to result publication",
      details: [
        "Examination scheduling with hall allocation and invigilation",
        "Student registration and admit card generation",
        "Examination center management and resource allocation",
        "Result processing workflow with approval hierarchy",
        "Result publication with student notification system",
        "Revaluation and supplementary examination management"
      ]
    }
  ]

  const assessmentTypes = [
    {
      title: "Continuous Assessment",
      description: "Regular evaluation throughout the semester",
      features: ["Assignments", "Quizzes", "Lab practicals", "Project evaluation"],
      icon: Clock,
      color: "red"
    },
    {
      title: "Mid-Semester Exams",
      description: "Comprehensive mid-term evaluation",
      features: ["Written exams", "Practical tests", "Viva voce", "Case studies"],
      icon: FileText,
      color: "blue"
    },
    {
      title: "End-Semester Exams",
      description: "Final comprehensive examination",
      features: ["Theory papers", "Practical exams", "Project defense", "Comprehensive viva"],
      icon: Award,
      color: "green"
    },
    {
      title: "Online Assessments",
      description: "Digital evaluation and testing",
      features: ["Online quizzes", "Remote proctoring", "Digital submissions", "Auto-grading"],
      icon: Monitor,
      color: "purple"
    }
  ]

  const benefits = [
    {
      title: "99.9% Uptime",
      description: "Reliable examination platform with guaranteed availability",
      icon: Shield,
      metric: "99.9%"
    },
    {
      title: "80% Time Reduction",
      description: "Automated processes reducing examination administrative overhead",
      icon: Clock,
      metric: "80%"
    },
    {
      title: "Accuracy Rate",
      description: "Precise grade calculation and result processing",
      icon: Target,
      metric: "99.8%"
    },
    {
      title: "Security Score",
      description: "Comprehensive security measures for examination integrity",
      icon: Lock,
      metric: "A+"
    }
  ]

  const useCases = [
    {
      title: "University of Delhi",
      challenge: "Managing examinations for 400,000+ students across 90+ colleges with diverse examination patterns and security requirements",
      solution: "Implemented comprehensive online examination system with multi-college coordination, secure proctoring, and automated result processing",
      results: [
        "Streamlined examinations for 400K+ students",
        "Reduced examination processing time by 75%",
        "Enhanced security with zero malpractice incidents",
        "Improved result accuracy and faster publication"
      ]
    },
    {
      title: "Jawaharlal Nehru University",
      challenge: "Implementing CBCS-compliant examination system with complex grade calculation and international student requirements",
      solution: "Deployed advanced examination platform with CBCS integration, international grading support, and comprehensive analytics",
      results: [
        "Automated CBCS grade calculation for all programs",
        "Improved examination efficiency by 85%",
        "Enhanced international student support",
        "Streamlined transcript generation process"
      ]
    },
    {
      title: "Banaras Hindu University",
      challenge: "Modernizing traditional examination system while maintaining academic rigor and accommodating 30,000+ students",
      solution: "Implemented hybrid examination system combining traditional and digital assessment with comprehensive security measures",
      results: [
        "Successfully digitized examination for 30K+ students",
        "Maintained academic integrity with enhanced security",
        "Reduced examination costs by 60%",
        "Improved student and faculty satisfaction"
      ]
    }
  ]

  const integrations = [
    { name: "Student Information Systems", description: "Seamless integration with student records and academic history" },
    { name: "Learning Management Systems", description: "Integration with LMS for continuous assessment and course delivery" },
    { name: "Proctoring Solutions", description: "Advanced proctoring and anti-cheating technology integration" },
    { name: "Analytics Platforms", description: "Advanced analytics for assessment performance and learning outcomes" },
    { name: "Identity Management", description: "Multi-factor authentication and identity verification systems" },
    { name: "Communication Systems", description: "Automated notifications and result communication platforms" },
    { name: "Document Management", description: "Secure document handling and digital certificate generation" },
    { name: "Quality Assurance", description: "Assessment quality management and accreditation support" }
  ]

  const examinationFeatures = [
    "Comprehensive online and offline examination support",
    "Automated CBCS-compliant grade calculation",
    "Advanced question bank with intelligent selection",
    "Real-time assessment analytics and insights",
    "Multi-layer security and integrity measures",
    "Complete examination lifecycle management",
    "International grading standards support",
    "Continuous assessment and evaluation tools"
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
              University Examination &
              <span className="block text-red-600">Assessment System</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your university's examination process with comprehensive online assessment, automated CBCS grading, 
              and advanced security measures. Achieve 99.9% uptime with 80% time reduction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
                <Link href="/demo/university-management" className="flex items-center">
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
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span>Secure & Reliable</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-red-500" />
                <span>CBCS Compliant</span>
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
              Complete Examination Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for modern examination and assessment management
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

      {/* Examination Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Advanced Examination Features
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive examination capabilities for modern university assessment
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {examinationFeatures.map((feature, index) => (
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
                  <h4 className="font-semibold text-gray-900 mb-2">Examination Excellence Metrics</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Brain className="h-12 w-12 text-red-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">System Uptime:</span>
                        <span className="font-semibold text-red-600">99.9%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Time Reduction:</span>
                        <span className="font-semibold text-green-600">80%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Accuracy Rate:</span>
                        <span className="font-semibold text-blue-600">99.8%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Security Score:</span>
                        <span className="font-semibold text-purple-600">A+</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Types Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Assessment Types
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Support for all types of university assessments and evaluations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {assessmentTypes.map((type, index) => (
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
              Measurable Examination Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in examination efficiency and reliability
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

      {/* Use Cases Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Leading Universities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How premier universities have transformed their examination systems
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
              Connect with essential examination and academic systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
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
            Revolutionize Your University Examinations
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have transformed their examination systems with comprehensive online assessment and automated grading
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/university-management">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-red-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Examination Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
