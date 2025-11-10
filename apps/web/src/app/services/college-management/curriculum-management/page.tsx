import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  BookOpen, 
  ArrowRight, 
  CheckCircle,
  Target,
  Users,
  BarChart3,
  Award,
  Settings,
  FileText,
  TrendingUp,
  Clock,
  Star,
  Zap,
  Play,
  Phone,
  Brain,
  CheckSquare,
  Globe,
  Layers
} from 'lucide-react'

export default function CurriculumManagementPage() {
  const features = [
    {
      icon: Target,
      title: "Outcome-Based Education (OBE)",
      description: "Comprehensive OBE framework with course outcomes, program outcomes, and assessment mapping",
      details: [
        "Course Outcome (CO) definition and mapping",
        "Program Outcome (PO) alignment and tracking",
        "Program Specific Outcome (PSO) management",
        "Assessment-outcome correlation analysis",
        "Attainment calculation and reporting",
        "Continuous improvement feedback loops"
      ]
    },
    {
      icon: Layers,
      title: "CBCS Credit Management",
      description: "Complete Choice Based Credit System with flexible credit allocation and elective management",
      details: [
        "Credit structure design and management",
        "Core, elective, and open elective tracking",
        "Prerequisites and co-requisites management",
        "Credit transfer and equivalency handling",
        "Semester credit load optimization",
        "Academic regulation compliance"
      ]
    },
    {
      icon: FileText,
      title: "Curriculum Design & Mapping",
      description: "Advanced curriculum design tools with industry alignment and accreditation compliance",
      details: [
        "Curriculum blueprint creation and management",
        "Industry requirement mapping",
        "Skill gap analysis and curriculum updates",
        "Cross-disciplinary course integration",
        "Curriculum version control and history",
        "Accreditation body compliance (NAAC, NBA)"
      ]
    },
    {
      icon: Users,
      title: "Faculty & Resource Planning",
      description: "Intelligent faculty allocation and resource planning based on curriculum requirements",
      details: [
        "Faculty expertise and course matching",
        "Workload distribution and optimization",
        "Resource requirement planning",
        "Guest faculty and industry expert integration",
        "Faculty development need identification",
        "Teaching methodology recommendations"
      ]
    },
    {
      icon: BarChart3,
      title: "Assessment & Analytics",
      description: "Comprehensive assessment framework with detailed analytics and outcome tracking",
      details: [
        "Multi-level assessment design",
        "Rubric-based evaluation systems",
        "Outcome attainment analytics",
        "Student performance prediction",
        "Curriculum effectiveness analysis",
        "Continuous improvement recommendations"
      ]
    },
    {
      icon: Globe,
      title: "Industry Integration & Updates",
      description: "Dynamic curriculum updates based on industry trends and emerging technologies",
      details: [
        "Industry trend analysis and integration",
        "Emerging technology curriculum updates",
        "Professional certification alignment",
        "Industry project and internship integration",
        "Alumni and employer feedback incorporation",
        "Global curriculum benchmarking"
      ]
    }
  ]

  const cbcsComponents = [
    {
      title: "Core Courses",
      description: "Mandatory courses that form the foundation of the program",
      features: ["Subject fundamentals", "Theory and practical", "Assessment methods", "Outcome mapping"],
      icon: BookOpen,
      color: "purple"
    },
    {
      title: "Elective Courses",
      description: "Specialized courses allowing students to focus on areas of interest",
      features: ["Specialization tracks", "Industry-aligned content", "Flexible scheduling", "Expert faculty"],
      icon: Target,
      color: "blue"
    },
    {
      icon: Globe,
      title: "Open Electives",
      description: "Interdisciplinary courses promoting holistic development",
      features: ["Cross-department courses", "Skill development", "Creative thinking", "Broad exposure"],
      color: "green"
    },
    {
      title: "Project Work",
      description: "Hands-on projects integrating theoretical knowledge with practical application",
      features: ["Industry projects", "Research work", "Innovation labs", "Mentorship programs"],
      icon: Settings,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "NAAC Compliance",
      description: "100% compliance with NAAC accreditation requirements and OBE framework",
      icon: Award,
      metric: "100%"
    },
    {
      title: "Curriculum Efficiency",
      description: "Improved curriculum design and update process efficiency",
      icon: TrendingUp,
      metric: "75%"
    },
    {
      title: "Industry Alignment",
      description: "Enhanced alignment with industry requirements and job market needs",
      icon: Target,
      metric: "90%"
    },
    {
      title: "Student Satisfaction",
      description: "Increased student satisfaction with flexible and relevant curriculum",
      icon: Users,
      metric: "88%"
    }
  ]

  const useCases = [
    {
      title: "National Institute of Technology (NIT)",
      challenge: "Implementing comprehensive OBE framework across 15+ engineering departments with NBA accreditation requirements",
      solution: "Deployed integrated curriculum management system with OBE compliance and automated outcome tracking",
      results: [
        "Achieved NBA accreditation for all departments",
        "Improved outcome attainment by 40%",
        "Reduced curriculum design time by 60%",
        "Enhanced industry collaboration by 50%"
      ]
    },
    {
      title: "Birla Institute of Technology",
      challenge: "Managing complex CBCS structure across multiple campuses with diverse program requirements",
      solution: "Implemented unified curriculum management with multi-campus coordination and flexible credit systems",
      results: [
        "Standardized CBCS across 8 campuses",
        "Improved student mobility between campuses",
        "Enhanced curriculum flexibility by 65%",
        "Reduced administrative overhead by 45%"
      ]
    },
    {
      title: "Vellore Institute of Technology",
      challenge: "Integrating industry requirements with academic curriculum for 40,000+ students across diverse programs",
      solution: "Deployed dynamic curriculum management with industry integration and real-time updates",
      results: [
        "Increased industry placement rates by 30%",
        "Enhanced curriculum relevance scores",
        "Improved employer satisfaction by 35%",
        "Reduced skill gap by 50%"
      ]
    }
  ]

  const integrations = [
    { name: "NAAC Portal", description: "Direct integration with NAAC accreditation systems" },
    { name: "NBA Platform", description: "Seamless NBA accreditation data management" },
    { name: "UGC Systems", description: "University Grants Commission compliance integration" },
    { name: "Industry Partners", description: "Real-time industry requirement and trend analysis" },
    { name: "Learning Management", description: "LMS integration for curriculum delivery and tracking" },
    { name: "Assessment Platforms", description: "Outcome-based assessment and evaluation systems" },
    { name: "Alumni Networks", description: "Alumni feedback and career progression tracking" },
    { name: "Research Databases", description: "Academic research and publication integration" }
  ]

  const obeFeatures = [
    "Program Educational Objectives (PEO) definition",
    "Program Outcomes (PO) mapping and tracking",
    "Course Outcomes (CO) alignment",
    "Assessment rubric development",
    "Attainment calculation automation",
    "Gap analysis and improvement planning",
    "Stakeholder feedback integration",
    "Continuous quality improvement"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
              <BookOpen className="h-8 w-8 text-purple-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Curriculum & CBCS
              <span className="block text-purple-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your higher education curriculum with comprehensive CBCS implementation, outcome-based education, 
              and industry-aligned curriculum design. Achieve 100% NAAC compliance with 90% industry alignment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                <Link href="/demo/college-management" className="flex items-center">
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
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-purple-500" />
                <span>NAAC Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckSquare className="h-5 w-5 text-green-500" />
                <span>NBA Approved</span>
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
              Everything you need for modern curriculum design, CBCS implementation, and outcome-based education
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

      {/* OBE Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Outcome-Based Education Framework
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive OBE implementation with automated outcome tracking and accreditation compliance
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {obeFeatures.map((feature, index) => (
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
                  <h4 className="font-semibold text-gray-900 mb-2">OBE Attainment Dashboard</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Target className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">PO Attainment:</span>
                        <span className="font-semibold text-purple-600">85%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">CO Achievement:</span>
                        <span className="font-semibold text-blue-600">92%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">PSO Compliance:</span>
                        <span className="font-semibold text-green-600">88%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Overall Score:</span>
                        <span className="font-semibold text-orange-600">4.2/5</span>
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
              Comprehensive CBCS Components
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete Choice Based Credit System with flexible course structures
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cbcsComponents.map((component, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className={`flex items-center justify-center w-12 h-12 bg-${component.color}-100 rounded-lg mb-4 mx-auto`}>
                  {component.icon && <component.icon className={`h-6 w-6 text-${component.color}-600`} />}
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
              Measurable Impact on Academic Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in curriculum quality and accreditation compliance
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
              Success Stories from Leading Institutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How premier institutes have transformed their curriculum management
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
              Connect with essential accreditation and academic systems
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
            Modernize Your Curriculum Management Today
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join leading institutions that have transformed their curriculum design and achieved accreditation excellence
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/college-management">Start Free 30-Day Trial</Link>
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
