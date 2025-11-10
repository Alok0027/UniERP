import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  FileText, 
  ArrowRight, 
  CheckCircle,
  Calculator,
  BarChart3,
  Clock,
  Shield,
  Target,
  TrendingUp,
  Award,
  Star,
  Phone,
  Zap,
  Brain,
  Users,
  Calendar,
  Clipboard,
  Monitor,
  PieChart
} from 'lucide-react'

export default function SchoolExaminationPage() {
  const features = [
    {
      icon: Calendar,
      title: "Exam Scheduling & Management",
      description: "Comprehensive examination scheduling with automated timetable generation, room allocation, and invigilator assignment",
      details: [
        "Automated exam timetable generation and optimization",
        "Examination hall allocation and capacity management",
        "Invigilator assignment and duty scheduling",
        "Conflict resolution and schedule adjustment",
        "Special accommodation and accessibility planning",
        "Real-time schedule updates and notifications"
      ]
    },
    {
      icon: Monitor,
      title: "Online Assessment Platform",
      description: "Advanced online examination system with secure testing, auto-evaluation, and comprehensive question bank management",
      details: [
        "Secure online examination platform and proctoring",
        "Question bank creation and management system",
        "Multiple question types and assessment formats",
        "Automated evaluation and instant result generation",
        "Anti-cheating measures and security protocols",
        "Mobile-responsive examination interface"
      ]
    },
    {
      icon: Calculator,
      title: "Automated Grading & Evaluation",
      description: "Intelligent grading system with automated calculation, grade normalization, and comprehensive result processing",
      details: [
        "Automated grade calculation and processing",
        "Weighted scoring and grade normalization",
        "Multiple grading schemes and rubric support",
        "Grade moderation and quality assurance",
        "Statistical analysis and grade distribution",
        "Grade appeal and review process management"
      ]
    },
    {
      icon: BarChart3,
      title: "Performance Analytics & Reporting",
      description: "Advanced analytics with performance insights, trend analysis, and comprehensive reporting for stakeholders",
      details: [
        "Student performance analysis and trend tracking",
        "Subject-wise and class-wise performance reports",
        "Comparative analysis and benchmarking",
        "Predictive analytics for academic intervention",
        "Parent and teacher performance dashboards",
        "Board exam preparation and readiness assessment"
      ]
    },
    {
      icon: FileText,
      title: "Result Management & Transcripts",
      description: "Complete result processing with transcript generation, grade cards, and comprehensive academic record management",
      details: [
        "Automated result compilation and processing",
        "Digital grade card and transcript generation",
        "Academic record maintenance and archiving",
        "Result verification and authentication system",
        "Bulk result processing and distribution",
        "Historical performance tracking and analysis"
      ]
    },
    {
      icon: Shield,
      title: "Security & Integrity Management",
      description: "Comprehensive security framework with exam integrity monitoring, fraud prevention, and compliance management",
      details: [
        "Examination security and integrity monitoring",
        "Fraud detection and prevention mechanisms",
        "Secure question paper management and distribution",
        "Answer sheet scanning and digital archiving",
        "Audit trail and compliance reporting",
        "Data privacy and security compliance"
      ]
    }
  ]

  const assessmentTypes = [
    {
      title: "Formative Assessment",
      description: "Continuous evaluation and feedback",
      features: ["Daily quizzes", "Class tests", "Assignments", "Projects"],
      icon: Clipboard,
      color: "red"
    },
    {
      title: "Summative Assessment",
      description: "Comprehensive evaluation methods",
      features: ["Unit tests", "Term exams", "Final exams", "Board exams"],
      icon: FileText,
      color: "blue"
    },
    {
      title: "Online Testing",
      description: "Digital assessment platforms",
      features: ["MCQ tests", "Adaptive testing", "Timed assessments", "Auto-grading"],
      icon: Monitor,
      color: "green"
    },
    {
      title: "Performance Analytics",
      description: "Data-driven insights and reporting",
      features: ["Score analysis", "Trend tracking", "Benchmarking", "Predictions"],
      icon: PieChart,
      color: "purple"
    }
  ]

  const benefits = [
    {
      title: "Grading Accuracy",
      description: "Perfect accuracy in automated grading and calculation",
      icon: Target,
      metric: "99.9%"
    },
    {
      title: "Time Savings",
      description: "Significant reduction in examination processing time",
      icon: Clock,
      metric: "85%"
    },
    {
      title: "Result Processing",
      description: "Faster result compilation and distribution",
      icon: TrendingUp,
      metric: "90%"
    },
    {
      title: "Security Compliance",
      description: "Complete examination security and integrity",
      icon: Shield,
      metric: "100%"
    }
  ]

  const useCases = [
    {
      title: "Central Board of Secondary Education (CBSE)",
      challenge: "Managing large-scale examinations for 20,000+ affiliated schools with standardized evaluation and secure result processing",
      solution: "Implemented comprehensive examination management system with automated scheduling, secure online testing, and centralized result processing",
      results: [
        "Streamlined examinations for 20,000+ schools",
        "Improved result processing efficiency by 90%",
        "Enhanced examination security by 95%",
        "Achieved 100% accurate grade calculation"
      ]
    },
    {
      title: "Maharashtra State Board",
      challenge: "Coordinating state-wide examinations for 15,000+ schools with diverse assessment requirements and multilingual support",
      solution: "Deployed scalable examination platform with multi-language support, automated grading, and comprehensive analytics",
      results: [
        "Unified examination management for 15,000+ schools",
        "Improved assessment efficiency by 85%",
        "Enhanced result accuracy by 98%",
        "Reduced examination costs by 70%"
      ]
    },
    {
      title: "International School Network",
      challenge: "Managing diverse international curricula examinations across 100+ schools with varying assessment standards and requirements",
      solution: "Implemented flexible examination system with multi-curriculum support, international grading standards, and global result coordination",
      results: [
        "Standardized examinations across 100+ international schools",
        "Improved assessment consistency by 88%",
        "Enhanced global result coordination by 92%",
        "Achieved international compliance standards"
      ]
    }
  ]

  const integrations = [
    { name: "Student Information Systems", description: "Integration with academic records and enrollment data" },
    { name: "Learning Management Systems", description: "Assessment integration with curriculum and learning platforms" },
    { name: "Grading Platforms", description: "Automated grading and evaluation system integration" },
    { name: "Analytics Systems", description: "Performance analytics and reporting platform integration" },
    { name: "Communication Tools", description: "Result notification and parent communication systems" },
    { name: "Security Platforms", description: "Examination security and integrity monitoring systems" },
    { name: "Board Portals", description: "State and central board examination system integration" },
    { name: "Mobile Applications", description: "Student and teacher mobile access for results and analytics" }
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
              K-12 Examination &
              <span className="block text-red-600">Assessment System</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform K-12 examinations with comprehensive assessment management, automated grading, 
              and secure online testing. Achieve 99.9% accuracy with 85% time savings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
                <Link href="/demo/school-erp" className="flex items-center">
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
                <span>Secure Testing</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-red-500" />
                <span>Assessment Excellence</span>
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
              Complete Examination Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive K-12 examination and assessment management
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

      {/* Assessment Types Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Assessment Types
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete coverage of all K-12 assessment and evaluation methods
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {assessmentTypes.map((type, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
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
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Measurable Assessment Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in examination efficiency and assessment quality
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Major Education Boards
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading educational institutions have transformed their examination systems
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
              Connect with essential educational and assessment management systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
            Revolutionize Your School Examinations
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Join leading educational institutions that have transformed their examination systems with automated grading, secure online testing, and comprehensive analytics
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-erp">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-red-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Assessment Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
