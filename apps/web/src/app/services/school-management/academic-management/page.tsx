import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  BookOpen, 
  ArrowRight, 
  CheckCircle, 
  Calendar,
  FileText,
  Users,
  BarChart3,
  Target,
  Award,
  Clock,
  Globe,
  Smartphone,
  Download,
  Play,
  Star,
  TrendingUp,
  Zap
} from 'lucide-react'

export default function AcademicManagementPage() {
  const features = [
    {
      icon: BookOpen,
      title: "Curriculum Mapping & Syllabus Management",
      description: "Complete curriculum design with NCERT/CBSE/ICSE alignment and outcome-based education",
      details: [
        "NCERT, CBSE, ICSE, and State Board curriculum support",
        "Learning outcome mapping for each subject and grade",
        "Syllabus breakdown with chapter-wise planning",
        "Assessment criteria alignment with curriculum goals",
        "Cross-curricular activity integration",
        "Regular curriculum updates and version control"
      ]
    },
    {
      icon: FileText,
      title: "Lesson Planning & Resource Management",
      description: "Digital lesson plan creation with multimedia resources and collaborative teaching tools",
      details: [
        "Interactive lesson plan builder with templates",
        "Multimedia resource library integration",
        "Collaborative lesson sharing among teachers",
        "Lesson plan approval workflow",
        "Resource allocation and scheduling",
        "Student engagement activity suggestions"
      ]
    },
    {
      icon: Users,
      title: "Assignment & Project Management",
      description: "Comprehensive assignment lifecycle from creation to evaluation with plagiarism detection",
      details: [
        "Assignment creation with rubric-based evaluation",
        "Online submission portal with file management",
        "Plagiarism detection and originality checking",
        "Peer review and collaborative projects",
        "Automated deadline reminders and notifications",
        "Grade distribution and statistical analysis"
      ]
    },
    {
      icon: BarChart3,
      title: "Grade Book & Assessment Tracking",
      description: "Advanced gradebook with weighted calculations, progress tracking, and parent portals",
      details: [
        "Flexible grading scales and weighted categories",
        "Continuous and comprehensive evaluation (CCE)",
        "Progress tracking with milestone achievements",
        "Parent portal for real-time grade access",
        "Grade trend analysis and predictions",
        "Automated report card generation"
      ]
    },
    {
      icon: Target,
      title: "Learning Analytics & Insights",
      description: "AI-powered analytics for student performance prediction and personalized learning paths",
      details: [
        "Student performance prediction algorithms",
        "Learning gap identification and remediation",
        "Personalized learning path recommendations",
        "Class performance benchmarking",
        "Teacher effectiveness analytics",
        "Parent engagement metrics"
      ]
    },
    {
      icon: Calendar,
      title: "Academic Calendar & Scheduling",
      description: "Integrated academic calendar with event management and automated scheduling",
      details: [
        "Academic year planning with term divisions",
        "Exam schedule coordination and conflict resolution",
        "Holiday and event calendar integration",
        "Teacher availability and substitute management",
        "Parent-teacher meeting scheduling",
        "Academic milestone tracking"
      ]
    }
  ]

  const benefits = [
    {
      title: "Improved Academic Outcomes",
      description: "Schools report 25% improvement in student performance with structured curriculum delivery",
      icon: TrendingUp
    },
    {
      title: "Teacher Efficiency",
      description: "Reduce lesson planning time by 40% with collaborative tools and resource sharing",
      icon: Clock
    },
    {
      title: "Parent Engagement",
      description: "Increase parent involvement by 60% through real-time progress tracking and communication",
      icon: Users
    },
    {
      title: "Data-Driven Decisions",
      description: "Make informed academic decisions with comprehensive analytics and reporting",
      icon: BarChart3
    }
  ]

  const useCases = [
    {
      title: "Delhi Public School Network",
      challenge: "Managing curriculum consistency across 200+ schools with 50,000+ students",
      solution: "Implemented centralized curriculum mapping with school-specific customizations",
      results: [
        "100% curriculum alignment across all branches",
        "30% reduction in academic planning time",
        "Improved student performance by 22%",
        "Enhanced teacher collaboration and resource sharing"
      ]
    },
    {
      title: "Kendriya Vidyalaya Sangathan",
      challenge: "Standardizing assessment practices across 1,200+ schools nationwide",
      solution: "Deployed uniform gradebook system with CCE compliance and analytics",
      results: [
        "Standardized assessment across all KVs",
        "Real-time performance monitoring",
        "Reduced administrative workload by 45%",
        "Improved parent satisfaction by 35%"
      ]
    },
    {
      title: "International Baccalaureate Schools",
      challenge: "Managing complex IB curriculum requirements and assessment criteria",
      solution: "Custom curriculum mapping with IB-specific assessment tools",
      results: [
        "100% IB compliance maintained",
        "Streamlined internal assessments",
        "Enhanced student portfolio management",
        "Improved university admission rates by 18%"
      ]
    }
  ]

  const integrations = [
    { name: "Google Classroom", description: "Seamless integration with Google Workspace for Education" },
    { name: "Microsoft Teams", description: "Native integration with Microsoft Education suite" },
    { name: "Khan Academy", description: "Direct access to Khan Academy's learning resources" },
    { name: "BYJU'S", description: "Integration with BYJU'S content for enhanced learning" },
    { name: "Zoom", description: "Virtual classroom integration for hybrid learning" },
    { name: "Turnitin", description: "Plagiarism detection and academic integrity tools" }
  ]

  const pricing = [
    {
      name: "Essential",
      price: "₹2",
      period: "/student/month",
      description: "Perfect for small schools (up to 500 students)",
      features: [
        "Basic curriculum mapping",
        "Simple lesson planning",
        "Standard gradebook",
        "Parent portal access",
        "Email support"
      ]
    },
    {
      name: "Professional",
      price: "₹4",
      period: "/student/month",
      description: "Ideal for medium schools (500-2000 students)",
      features: [
        "Advanced curriculum management",
        "Collaborative lesson planning",
        "Analytics and reporting",
        "Mobile app access",
        "Priority support",
        "Integration support"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "₹6",
      period: "/student/month",
      description: "For large schools and school chains (2000+ students)",
      features: [
        "Custom curriculum frameworks",
        "AI-powered analytics",
        "Multi-school management",
        "Advanced integrations",
        "Dedicated support",
        "Custom training"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Academic Management
              <span className="block text-blue-600">System</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your school's academic operations with comprehensive curriculum planning, 
              intelligent lesson management, and data-driven insights that improve student outcomes by 25%.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                <Link href="/demo/school-management" className="flex items-center">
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
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-500" />
                <span>2000+ Schools</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                <span>CBSE Certified</span>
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
              Complete Academic Management Suite
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to deliver exceptional education with data-driven insights and streamlined operations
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
              Proven Results & Benefits
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of schools that have transformed their academic operations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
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
              Real-World Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how leading educational institutions have transformed their academic management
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
                    <ul className="space-y-2">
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
              Seamless Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with your favorite educational tools and platforms
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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

      {/* Pricing Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your school's needs and budget
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, index) => (
              <div key={index} className={`rounded-xl p-8 ${plan.popular ? 'bg-blue-50 border-2 border-blue-500 relative' : 'bg-gray-50'}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-normal">Most Popular</span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-medium text-gray-900 mb-2">{plan.name}</h3>
                  <div className="text-3xl font-medium text-gray-900 mb-1">
                    {plan.price}<span className="text-lg text-gray-600">{plan.period}</span>
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-600 hover:bg-gray-700 text-white'}`}>
                  <Link href="/demo/school-management">Get Started</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Ready to Transform Your Academic Management?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join over 2,000 schools that have improved their academic outcomes with our comprehensive management system
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-management">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-blue-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo Video
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
