import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  BookOpen, 
  ArrowRight, 
  CheckCircle,
  Target,
  BarChart3,
  FileText,
  Calendar,
  Award,
  Users,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Shield,
  Clock,
  Brain,
  Lightbulb
} from 'lucide-react'

export default function SchoolCurriculumPage() {
  const features = [
    {
      icon: BookOpen,
      title: "NCERT Curriculum Integration",
      description: "Complete NCERT curriculum support with grade-wise syllabus mapping, learning outcomes, and assessment frameworks",
      details: [
        "Grade-wise NCERT syllabus mapping and organization",
        "Learning outcome alignment with curriculum standards",
        "Subject-wise content planning and resource allocation",
        "Cross-curricular integration and thematic learning",
        "Competency-based curriculum design and implementation",
        "Regular curriculum review and update mechanisms"
      ]
    },
    {
      icon: Target,
      title: "Outcome-Based Education (OBE)",
      description: "Comprehensive OBE implementation with learning outcome tracking, competency assessment, and skill development",
      details: [
        "Learning outcome definition and tracking system",
        "Competency-based assessment and evaluation",
        "Skill development mapping and progress monitoring",
        "Performance indicator creation and measurement",
        "Achievement level classification and reporting",
        "Continuous improvement based on outcome analysis"
      ]
    },
    {
      icon: BarChart3,
      title: "Continuous Assessment System",
      description: "Advanced assessment framework with formative evaluation, progress tracking, and comprehensive reporting",
      details: [
        "Formative and summative assessment integration",
        "Continuous evaluation and progress tracking",
        "Multi-modal assessment tool implementation",
        "Rubric-based evaluation and grading system",
        "Portfolio assessment and documentation",
        "Real-time feedback and improvement suggestions"
      ]
    },
    {
      icon: FileText,
      title: "Lesson Planning & Resource Management",
      description: "Comprehensive lesson planning with resource allocation, activity design, and teaching methodology support",
      details: [
        "Digital lesson plan creation and sharing platform",
        "Resource library and material management",
        "Activity-based learning design and implementation",
        "Teaching methodology guidance and support",
        "Assessment integration within lesson planning",
        "Collaborative planning and peer review system"
      ]
    },
    {
      icon: Calendar,
      title: "Academic Calendar & Pacing",
      description: "Strategic academic planning with pacing guides, milestone tracking, and curriculum completion monitoring",
      details: [
        "Academic year planning and calendar creation",
        "Curriculum pacing guide development and tracking",
        "Milestone and checkpoint establishment",
        "Progress monitoring and adjustment mechanisms",
        "Examination schedule integration and coordination",
        "Holiday and event planning with curriculum alignment"
      ]
    },
    {
      icon: Brain,
      title: "Learning Analytics & Insights",
      description: "Advanced analytics for curriculum effectiveness, student performance, and teaching methodology optimization",
      details: [
        "Curriculum effectiveness analysis and reporting",
        "Student learning pattern identification and analysis",
        "Teaching methodology impact assessment",
        "Performance gap analysis and intervention planning",
        "Predictive analytics for academic success",
        "Data-driven curriculum improvement recommendations"
      ]
    }
  ]

  const curriculumAreas = [
    {
      title: "Core Subjects",
      description: "Essential academic subjects and disciplines",
      features: ["Mathematics", "Science", "Languages", "Social Studies"],
      icon: BookOpen,
      color: "purple"
    },
    {
      title: "Skill Development",
      description: "21st-century skills and competencies",
      features: ["Critical thinking", "Communication", "Collaboration", "Creativity"],
      icon: Lightbulb,
      color: "blue"
    },
    {
      title: "Assessment Methods",
      description: "Diverse evaluation and assessment approaches",
      features: ["Formative assessment", "Project-based", "Portfolio", "Peer evaluation"],
      icon: Target,
      color: "green"
    },
    {
      title: "Learning Outcomes",
      description: "Measurable educational achievements",
      features: ["Knowledge acquisition", "Skill mastery", "Value development", "Application ability"],
      icon: Award,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "Academic Performance",
      description: "Significant improvement in student academic outcomes",
      icon: TrendingUp,
      metric: "87%"
    },
    {
      title: "Curriculum Compliance",
      description: "Perfect alignment with NCERT and board requirements",
      icon: Shield,
      metric: "100%"
    },
    {
      title: "Teacher Efficiency",
      description: "Enhanced teaching effectiveness and planning efficiency",
      icon: Clock,
      metric: "82%"
    },
    {
      title: "Learning Outcomes",
      description: "Achievement of defined learning outcomes and competencies",
      icon: Target,
      metric: "91%"
    }
  ]

  const useCases = [
    {
      title: "Vidya Bharati School Network",
      challenge: "Implementing standardized NCERT curriculum across 500+ schools with consistent quality and outcome-based education",
      solution: "Deployed comprehensive curriculum management system with NCERT integration, OBE framework, and continuous assessment",
      results: [
        "Standardized curriculum across 500+ schools",
        "Improved academic performance by 85%",
        "Enhanced learning outcome achievement by 90%",
        "Achieved 100% NCERT compliance"
      ]
    },
    {
      title: "Delhi Public School Society",
      challenge: "Managing diverse curriculum requirements across 200+ schools with varying academic boards and assessment systems",
      solution: "Implemented flexible curriculum platform with multi-board support, assessment integration, and performance analytics",
      results: [
        "Unified curriculum management across 200+ schools",
        "Improved assessment efficiency by 80%",
        "Enhanced teacher collaboration by 75%",
        "Achieved 95% learning outcome success"
      ]
    },
    {
      title: "Kendriya Vidyalaya Sangathan",
      challenge: "Coordinating NCERT curriculum implementation across 1,200+ schools with consistent quality and assessment standards",
      solution: "Developed comprehensive curriculum system with NCERT alignment, standardized assessment, and quality monitoring",
      results: [
        "Curriculum coordination across 1,200+ schools",
        "Improved curriculum compliance by 95%",
        "Enhanced student performance by 88%",
        "Achieved standardized quality across all schools"
      ]
    }
  ]

  const integrations = [
    { name: "NCERT Resources", description: "Direct integration with NCERT curriculum and learning materials" },
    { name: "Assessment Platforms", description: "Integration with examination and evaluation systems" },
    { name: "Learning Management", description: "Connection with digital learning and content delivery" },
    { name: "Teacher Training", description: "Professional development and training platform integration" },
    { name: "Student Information", description: "Academic record and performance tracking integration" },
    { name: "Analytics Systems", description: "Educational analytics and reporting platform integration" },
    { name: "Content Libraries", description: "Educational resource and content management systems" },
    { name: "Board Portals", description: "State and central board requirement integration" }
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
              K-12 Curriculum & Assessment
              <span className="block text-purple-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform K-12 education with comprehensive NCERT curriculum support, outcome-based education, 
              and continuous assessment systems. Achieve 87% performance improvement with 100% compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                <Link href="/demo/school-erp" className="flex items-center">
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
                <span>NCERT Aligned</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-purple-500" />
                <span>OBE Excellence</span>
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
              Complete Curriculum Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive K-12 curriculum and assessment management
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

      {/* Curriculum Areas Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Core Curriculum Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive coverage of all K-12 educational domains and competencies
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {curriculumAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className={`flex items-center justify-center w-12 h-12 bg-${area.color}-100 rounded-lg mb-4 mx-auto`}>
                  <area.icon className={`h-6 w-6 text-${area.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{area.title}</h3>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <ul className="space-y-2">
                  {area.features.map((feature, idx) => (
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
              Measurable Educational Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in academic performance and curriculum effectiveness
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Leading School Networks
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How major K-12 institutions have transformed their curriculum management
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
              Connect with essential educational and curriculum management systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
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
            Transform Your K-12 Curriculum Excellence
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join leading schools that have revolutionized their curriculum management with NCERT alignment, outcome-based education, and comprehensive assessment systems
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-erp">Start Free 30-Day Trial</Link>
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
