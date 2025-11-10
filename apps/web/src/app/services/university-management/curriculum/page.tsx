import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  BookOpen, 
  ArrowRight, 
  CheckCircle,
  Target,
  Users,
  Calendar,
  BarChart3,
  Award,
  TrendingUp,
  Clock,
  Star,
  Shield,
  Phone,
  Zap,
  FileText,
  Settings,
  Globe,
  Brain,
  Layers,
  Map
} from 'lucide-react'

export default function CurriculumPage() {
  const features = [
    {
      icon: Layers,
      title: "CBCS Framework Implementation",
      description: "Complete Choice Based Credit System with flexible curriculum design, credit allocation, and outcome mapping",
      details: [
        "Multi-disciplinary curriculum design with core, elective, and skill courses",
        "Credit allocation and semester-wise distribution planning",
        "Course outcome (CO) and program outcome (PO) mapping",
        "Bloom's taxonomy integration for learning objective classification",
        "Continuous assessment and evaluation framework",
        "Industry-academia collaboration for curriculum relevance"
      ]
    },
    {
      icon: Target,
      title: "Outcome-Based Education (OBE)",
      description: "Comprehensive OBE implementation with learning outcome assessment, attainment analysis, and continuous improvement",
      details: [
        "Program and course learning outcome definition",
        "Direct and indirect assessment tool integration",
        "CO-PO attainment calculation and analysis",
        "Graduate attribute mapping and tracking",
        "Curriculum gap analysis and improvement recommendations",
        "Accreditation support for NBA, NAAC, and international bodies"
      ]
    },
    {
      icon: Settings,
      title: "Elective Management System",
      description: "Advanced elective course management with student preferences, capacity planning, and allocation optimization",
      details: [
        "Multi-tier elective system (open, professional, departmental)",
        "Student preference collection and ranking system",
        "Capacity planning and section allocation optimization",
        "Pre-requisite and co-requisite course management",
        "Cross-departmental and inter-disciplinary elective support",
        "Waitlist management and automatic allocation"
      ]
    },
    {
      icon: Brain,
      title: "Curriculum Analytics & Intelligence",
      description: "AI-powered curriculum analytics with performance tracking, trend analysis, and improvement recommendations",
      details: [
        "Student performance analytics across courses and semesters",
        "Curriculum effectiveness measurement and analysis",
        "Industry trend analysis for curriculum updates",
        "Skill gap identification and course recommendation",
        "Employment outcome correlation with curriculum",
        "Predictive analytics for student success and course difficulty"
      ]
    },
    {
      icon: Globe,
      title: "International Curriculum Standards",
      description: "Global curriculum alignment with international standards, credit transfer, and mobility support",
      details: [
        "International credit transfer and recognition system",
        "Global curriculum benchmarking and alignment",
        "Study abroad program integration and credit mapping",
        "International accreditation support (ABET, EUR-ACE)",
        "Multi-language curriculum documentation",
        "Cultural competency and global skills integration"
      ]
    },
    {
      icon: FileText,
      title: "Curriculum Documentation & Compliance",
      description: "Comprehensive documentation system with version control, approval workflows, and regulatory compliance",
      details: [
        "Curriculum version control and change management",
        "Multi-level approval workflow for curriculum changes",
        "Regulatory compliance tracking (UGC, AICTE, State boards)",
        "Automated syllabus generation and distribution",
        "Course catalog and handbook automation",
        "Audit trail and documentation for accreditation"
      ]
    }
  ]

  const cbcsComponents = [
    {
      title: "Core Courses",
      description: "Foundation courses mandatory for all students",
      features: ["Subject-specific core", "Interdisciplinary core", "Foundation courses", "Basic sciences"],
      icon: BookOpen,
      color: "purple"
    },
    {
      title: "Elective Courses",
      description: "Choice-based courses for specialization",
      features: ["Departmental electives", "Open electives", "Professional electives", "Skill enhancement"],
      icon: Settings,
      color: "blue"
    },
    {
      title: "Skill Development",
      description: "Industry-relevant skill building courses",
      features: ["Technical skills", "Soft skills", "Communication", "Entrepreneurship"],
      icon: Target,
      color: "green"
    },
    {
      title: "Project Work",
      description: "Research and application-based learning",
      features: ["Capstone projects", "Research projects", "Industry collaboration", "Innovation labs"],
      icon: Award,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "98% OBE Compliance",
      description: "Complete outcome-based education implementation with accreditation support",
      icon: Target,
      metric: "98%"
    },
    {
      title: "85% Time Reduction",
      description: "Automated curriculum management reducing administrative overhead",
      icon: Clock,
      metric: "85%"
    },
    {
      title: "Student Satisfaction",
      description: "High student satisfaction with flexible curriculum choices",
      icon: Award,
      metric: "4.6/5"
    },
    {
      title: "Industry Alignment",
      description: "Strong industry-academia collaboration for relevant curriculum",
      icon: TrendingUp,
      metric: "92%"
    }
  ]

  const useCases = [
    {
      title: "Indian Institute of Technology (IIT) Delhi",
      challenge: "Implementing flexible CBCS framework across 15+ departments with diverse academic requirements and international standards",
      solution: "Deployed comprehensive curriculum management system with OBE integration, multi-disciplinary course support, and international alignment",
      results: [
        "Streamlined CBCS implementation across 15+ departments",
        "Improved student choice flexibility by 70%",
        "Enhanced OBE compliance for NBA accreditation",
        "Reduced curriculum management time by 80%"
      ]
    },
    {
      title: "University of Hyderabad",
      challenge: "Managing complex elective system for 25,000+ students with cross-departmental course selections and capacity constraints",
      solution: "Implemented advanced elective management with AI-powered allocation, preference optimization, and capacity planning",
      results: [
        "Optimized elective allocation for 25K+ students",
        "Improved student preference satisfaction by 85%",
        "Reduced manual allocation effort by 90%",
        "Enhanced cross-departmental collaboration"
      ]
    },
    {
      title: "Banaras Hindu University",
      challenge: "Aligning traditional curriculum with modern OBE requirements while maintaining academic heritage and quality",
      solution: "Developed hybrid curriculum framework combining traditional strengths with modern OBE principles and industry requirements",
      results: [
        "Successfully modernized curriculum for 30K+ students",
        "Achieved 95% OBE compliance for accreditation",
        "Improved graduate employability by 60%",
        "Maintained academic heritage while ensuring relevance"
      ]
    }
  ]

  const integrations = [
    { name: "Learning Management Systems", description: "Integration with LMS platforms for course delivery and assessment" },
    { name: "Student Information Systems", description: "Seamless integration with student records and academic history" },
    { name: "Examination Systems", description: "Coordination with examination and assessment management" },
    { name: "Industry Platforms", description: "Integration with industry partners for curriculum relevance" },
    { name: "Accreditation Bodies", description: "Direct integration with NBA, NAAC, and international accreditation systems" },
    { name: "Analytics Platforms", description: "Advanced analytics for curriculum effectiveness measurement" },
    { name: "International Systems", description: "Global curriculum databases and credit transfer systems" },
    { name: "Quality Assurance", description: "Quality management and continuous improvement systems" }
  ]

  const curriculumFeatures = [
    "Flexible CBCS framework with multi-disciplinary support",
    "Comprehensive outcome-based education implementation",
    "Advanced elective management and allocation system",
    "Industry-aligned curriculum with regular updates",
    "International standards compliance and credit transfer",
    "Automated documentation and approval workflows",
    "Real-time analytics and performance tracking",
    "Accreditation support for national and international bodies"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
              <BookOpen className="h-8 w-8 text-purple-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              University Curriculum & CBCS
              <span className="block text-purple-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your university's curriculum with comprehensive CBCS implementation, outcome-based education, 
              and flexible elective management. Achieve 98% OBE compliance with 85% time reduction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                <Link href="/demo/university-management" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50 px-8 py-3">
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
                <span>OBE Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-purple-500" />
                <span>CBCS Ready</span>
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
              Complete Curriculum Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for modern curriculum design and management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-purple-600" />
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

      {/* Curriculum Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Advanced Curriculum Features
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive curriculum management capabilities for modern university education
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {curriculumFeatures.map((feature, index) => (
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
                  <h4 className="font-semibold text-gray-900 mb-2">Curriculum Excellence Metrics</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Brain className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">OBE Compliance:</span>
                        <span className="font-semibold text-purple-600">98%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Time Reduction:</span>
                        <span className="font-semibold text-green-600">85%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Student Satisfaction:</span>
                        <span className="font-semibold text-blue-600">4.6/5</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Industry Alignment:</span>
                        <span className="font-semibold text-orange-600">92%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CBCS Components Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              CBCS Framework Components
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive choice-based credit system with flexible course structure
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cbcsComponents.map((component, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className={`flex items-center justify-center w-12 h-12 bg-${component.color}-100 rounded-lg mb-4 mx-auto`}>
                  <component.icon className={`h-6 w-6 text-${component.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{component.title}</h3>
                <p className="text-gray-600 mb-4">{component.description}</p>
                <ul className="space-y-2">
                  {component.features.map((feature, idx) => (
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
              Measurable Curriculum Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in curriculum management and educational outcomes
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-medium text-purple-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-purple-600" />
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
              Success Stories from Premier Universities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading universities have transformed their curriculum management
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
              Connect with essential academic and administrative systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
                <Zap className="h-6 w-6 text-purple-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Transform Your University Curriculum
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have revolutionized their curriculum management with comprehensive CBCS and OBE implementation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/university-management">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-purple-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Curriculum Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
