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
  Users,
  Award,
  Target,
  BookOpen,
  GraduationCap,
  Star,
  TrendingUp,
  Zap,
  Play,
  Phone,
  Brain,
  Calendar,
  FileCheck
} from 'lucide-react'

export default function ExaminationSystemPage() {
  const features = [
    {
      icon: Calculator,
      title: "CBCS & SGPA/CGPA Automation",
      description: "Advanced CBCS support with automated SGPA/CGPA calculation, credit management, and grade point analysis",
      details: [
        "Automated SGPA calculation per semester",
        "Real-time CGPA computation with credit weighting",
        "CBCS compliance with elective credit tracking",
        "Grade point conversion and scaling",
        "Backlog and improvement exam handling",
        "Transcript generation with official formatting"
      ]
    },
    {
      icon: Monitor,
      title: "Online Examination Platform",
      description: "Secure online exam platform with proctoring, randomization, and comprehensive security measures",
      details: [
        "Browser lockdown and secure exam environment",
        "AI-powered proctoring with behavior analysis",
        "Question randomization and time management",
        "Auto-save and network failure recovery",
        "Multi-format questions (MCQ, descriptive, coding)",
        "Plagiarism detection for written responses"
      ]
    },
    {
      icon: BookOpen,
      title: "Question Bank & Paper Generation",
      description: "Comprehensive question bank management with automated paper generation and difficulty balancing",
      details: [
        "Subject-wise question bank with taxonomy",
        "Bloom's taxonomy classification",
        "Automated paper generation with blueprints",
        "Difficulty level balancing algorithms",
        "Question analytics and usage tracking",
        "Collaborative question development"
      ]
    },
    {
      icon: FileCheck,
      title: "Assessment & Evaluation Tools",
      description: "Advanced assessment tools with rubric-based evaluation, peer assessment, and continuous evaluation",
      details: [
        "Rubric-based assessment for projects",
        "Peer assessment and group evaluation",
        "Continuous internal assessment tracking",
        "Assignment submission and plagiarism check",
        "Viva and practical exam management",
        "Industry project evaluation integration"
      ]
    },
    {
      icon: BarChart3,
      title: "Analytics & Performance Insights",
      description: "Comprehensive analytics with performance prediction, trend analysis, and outcome-based reporting",
      details: [
        "Student performance prediction models",
        "Course outcome achievement analysis",
        "Program outcome mapping and tracking",
        "Comparative performance analytics",
        "Early intervention alert system",
        "Accreditation compliance reporting"
      ]
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Enterprise-grade security with audit trails, data protection, and regulatory compliance",
      details: [
        "End-to-end encryption for exam data",
        "Comprehensive audit logs and monitoring",
        "Role-based access control for examiners",
        "Secure result storage and backup",
        "University regulation compliance",
        "Anti-cheating and fraud detection"
      ]
    }
  ]

  const examTypes = [
    {
      title: "Semester Examinations",
      description: "Comprehensive semester-end examinations with CBCS integration",
      features: ["Theory papers", "Practical exams", "Project evaluation", "Viva voce"],
      icon: GraduationCap,
      color: "red"
    },
    {
      title: "Internal Assessments",
      description: "Continuous evaluation with assignments, quizzes, and projects",
      features: ["Class tests", "Assignments", "Presentations", "Lab practicals"],
      icon: FileCheck,
      color: "blue"
    },
    {
      title: "Entrance Examinations",
      description: "Admission and competitive exam management",
      features: ["Merit-based selection", "Aptitude tests", "Subject-specific exams", "Interview scheduling"],
      icon: Target,
      color: "green"
    },
    {
      title: "Professional Certifications",
      description: "Industry certification and skill assessment exams",
      features: ["Certification exams", "Skill assessments", "Industry partnerships", "Digital badges"],
      icon: Award,
      color: "purple"
    }
  ]

  const benefits = [
    {
      title: "95% Time Reduction",
      description: "Automated SGPA/CGPA calculation and result processing",
      icon: Clock,
      metric: "95%"
    },
    {
      title: "99.8% Accuracy",
      description: "Eliminate calculation errors in grade computation",
      icon: Target,
      metric: "99.8%"
    },
    {
      title: "Instant Results",
      description: "Real-time result publication and transcript generation",
      icon: TrendingUp,
      metric: "Real-time"
    },
    {
      title: "NAAC Compliance",
      description: "100% compliance with accreditation requirements",
      icon: Award,
      metric: "100%"
    }
  ]

  const useCases = [
    {
      title: "Anna University",
      challenge: "Managing examinations for 600+ affiliated colleges with 500,000+ students and CBCS compliance",
      solution: "Implemented scalable examination platform with automated SGPA/CGPA calculation and centralized management",
      results: [
        "Successfully managed 500K+ student examinations",
        "Reduced result processing time by 80%",
        "Achieved 100% CBCS compliance across colleges",
        "Eliminated calculation errors and disputes"
      ]
    },
    {
      title: "Savitribai Phule Pune University",
      challenge: "Transitioning from traditional to online examination system with security and integrity concerns",
      solution: "Deployed secure online examination platform with AI proctoring and comprehensive security measures",
      results: [
        "Successfully conducted 100% online examinations",
        "Zero security incidents or cheating cases",
        "Improved exam accessibility for remote students",
        "Reduced examination costs by 60%"
      ]
    },
    {
      title: "Bharati Vidyapeeth University",
      challenge: "Managing complex assessment patterns across multiple disciplines and campuses",
      solution: "Implemented comprehensive assessment management with outcome-based evaluation and analytics",
      results: [
        "Standardized assessment across all campuses",
        "Improved learning outcome achievement by 35%",
        "Enhanced accreditation compliance",
        "Streamlined faculty evaluation processes"
      ]
    }
  ]

  const integrations = [
    { name: "University Systems", description: "Direct integration with university examination boards" },
    { name: "CBCS Platforms", description: "Seamless integration with Choice Based Credit Systems" },
    { name: "Learning Management", description: "LMS integration for continuous assessment" },
    { name: "Proctoring Solutions", description: "AI-powered online proctoring platforms" },
    { name: "Plagiarism Checkers", description: "Advanced plagiarism detection systems" },
    { name: "Industry Certifications", description: "Professional certification body integrations" },
    { name: "Government Portals", description: "AICTE, UGC, and regulatory body connections" },
    { name: "Analytics Platforms", description: "Advanced analytics and reporting tools" }
  ]

  const cbcsFeatures = [
    "Automated credit calculation and tracking",
    "Elective course management and prerequisites",
    "Grade point conversion and scaling",
    "Semester-wise SGPA computation",
    "Cumulative CGPA calculation",
    "Backlog and improvement exam handling",
    "Credit transfer and equivalency management",
    "Outcome-based education compliance"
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
              Examination &
              <span className="block text-red-600">Assessment System</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your college examinations with automated SGPA/CGPA calculation, secure online exams, 
              and comprehensive analytics. Achieve 99.8% accuracy with 95% time reduction in result processing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
                <Link href="/demo/college-management" className="flex items-center">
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
                <span>CBCS Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                <span>NAAC Approved</span>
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
              Everything you need for modern college examination and assessment management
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

      {/* CBCS Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Advanced CBCS Support
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive Choice Based Credit System implementation with automated calculations and compliance
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {cbcsFeatures.map((feature, index) => (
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
                  <h4 className="font-semibold text-gray-900 mb-2">Sample CGPA Calculation</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Calculator className="h-12 w-12 text-red-400 mx-auto mb-4" />
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Semester 1 SGPA:</span>
                        <span className="font-semibold">8.5</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Semester 2 SGPA:</span>
                        <span className="font-semibold">8.8</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Credits Earned:</span>
                        <span className="font-semibold">48</span>
                      </div>
                      <hr className="my-2" />
                      <div className="flex justify-between font-medium text-red-600">
                        <span>Current CGPA:</span>
                        <span>8.65</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exam Types Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Examination Support
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Support for all types of college examinations and assessments
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {examTypes.map((type, index) => (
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
              Measurable Impact on Examination Efficiency
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in examination management and result processing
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
              How major universities have transformed their examination systems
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
              Comprehensive Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with essential higher education and examination systems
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
            Modernize Your College Examination System
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have transformed their examination processes with our comprehensive platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/college-management">Start Free 30-Day Trial</Link>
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
