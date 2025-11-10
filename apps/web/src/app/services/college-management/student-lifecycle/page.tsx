import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Users, 
  ArrowRight, 
  CheckCircle,
  UserPlus,
  GraduationCap,
  BookOpen,
  TrendingUp,
  Award,
  Heart,
  FileText,
  Calendar,
  Target,
  Clock,
  Star,
  Zap,
  Play,
  Phone,
  Brain,
  Shield,
  Globe
} from 'lucide-react'

export default function StudentLifecyclePage() {
  const features = [
    {
      icon: UserPlus,
      title: "Digital Admission & Onboarding",
      description: "Streamlined admission process with online applications, document verification, and automated onboarding workflows",
      details: [
        "Online application portal with document upload",
        "Automated eligibility verification and merit calculation",
        "Digital document verification with AI validation",
        "Entrance exam integration and result processing",
        "Automated admission offer generation and acceptance",
        "Digital onboarding with orientation scheduling"
      ]
    },
    {
      icon: BookOpen,
      title: "Academic Journey Tracking",
      description: "Comprehensive academic progress monitoring with CBCS support, credit tracking, and outcome-based education",
      details: [
        "CBCS credit system with elective management",
        "Semester-wise academic progress tracking",
        "Course outcome and program outcome mapping",
        "Academic performance analytics and predictions",
        "Learning pathway recommendations",
        "Academic intervention alerts and support"
      ]
    },
    {
      icon: TrendingUp,
      title: "Performance Analytics & Insights",
      description: "AI-powered analytics for student performance prediction, learning gap identification, and personalized recommendations",
      details: [
        "Predictive analytics for academic performance",
        "Learning gap identification and remediation",
        "Personalized learning path recommendations",
        "Peer comparison and benchmarking",
        "Early warning system for at-risk students",
        "Success factor analysis and optimization"
      ]
    },
    {
      icon: Heart,
      title: "Student Engagement & Support",
      description: "Comprehensive student support system with counseling, mentoring, and engagement tracking",
      details: [
        "Academic and career counseling system",
        "Peer mentoring program management",
        "Student engagement activity tracking",
        "Mental health and wellness support",
        "Financial aid and scholarship management",
        "Student feedback and satisfaction surveys"
      ]
    },
    {
      icon: Award,
      title: "Achievement & Recognition",
      description: "Complete achievement tracking with awards, certifications, and skill development monitoring",
      details: [
        "Academic achievement and award tracking",
        "Extracurricular activity participation",
        "Skill development and certification management",
        "Competition and contest participation",
        "Leadership role and responsibility tracking",
        "Digital badge and certificate generation"
      ]
    },
    {
      icon: Globe,
      title: "Alumni Network & Career Services",
      description: "Lifelong engagement platform with career services, networking, and alumni relationship management",
      details: [
        "Alumni database and networking platform",
        "Career placement and job matching services",
        "Industry mentorship program coordination",
        "Alumni event and reunion management",
        "Professional development workshop tracking",
        "Alumni feedback and success story collection"
      ]
    }
  ]

  const lifecycleStages = [
    {
      title: "Pre-Admission",
      description: "Prospective student engagement and admission process",
      features: ["Lead generation", "Counseling sessions", "Application processing", "Merit evaluation"],
      icon: UserPlus,
      color: "blue"
    },
    {
      title: "Academic Journey",
      description: "Complete academic experience from enrollment to graduation",
      features: ["Course enrollment", "Academic tracking", "Performance monitoring", "Support services"],
      icon: BookOpen,
      color: "green"
    },
    {
      title: "Skill Development",
      description: "Holistic development beyond academics",
      features: ["Extracurricular activities", "Skill assessments", "Internship coordination", "Industry exposure"],
      icon: TrendingUp,
      color: "purple"
    },
    {
      title: "Career Preparation",
      description: "Placement and career readiness support",
      features: ["Resume building", "Interview preparation", "Job placement", "Industry connections"],
      icon: Award,
      color: "orange"
    },
    {
      title: "Alumni Engagement",
      description: "Lifelong relationship and networking",
      features: ["Alumni network", "Career advancement", "Mentorship programs", "Giving back initiatives"],
      icon: Globe,
      color: "indigo"
    }
  ]

  const benefits = [
    {
      title: "Student Success Rate",
      description: "Improved graduation rates and academic performance through comprehensive tracking",
      icon: Target,
      metric: "92%"
    },
    {
      title: "Placement Rate",
      description: "Higher placement rates through integrated career services and industry connections",
      icon: TrendingUp,
      metric: "85%"
    },
    {
      title: "Student Satisfaction",
      description: "Enhanced student experience and satisfaction through personalized support",
      icon: Heart,
      metric: "94%"
    },
    {
      title: "Administrative Efficiency",
      description: "Reduced administrative workload through automation and digital processes",
      icon: Clock,
      metric: "70%"
    }
  ]

  const useCases = [
    {
      title: "Manipal University",
      challenge: "Managing 28,000+ students across multiple campuses with diverse programs and international students",
      solution: "Implemented comprehensive student lifecycle management with multi-campus support and international student services",
      results: [
        "Improved student satisfaction scores by 35%",
        "Reduced admission processing time by 60%",
        "Increased placement rates by 25%",
        "Enhanced alumni engagement by 40%"
      ]
    },
    {
      title: "Amity University",
      challenge: "Tracking student performance across 150+ programs with outcome-based education requirements",
      solution: "Deployed advanced analytics platform with OBE compliance and personalized learning paths",
      results: [
        "Achieved 100% OBE compliance across all programs",
        "Improved student retention rates by 20%",
        "Enhanced academic performance by 30%",
        "Streamlined accreditation processes"
      ]
    },
    {
      title: "VIT University",
      challenge: "Managing international student lifecycle with visa compliance and cultural integration",
      solution: "Implemented specialized international student management with compliance tracking and support services",
      results: [
        "100% visa compliance maintained",
        "Improved international student satisfaction by 45%",
        "Enhanced cultural integration programs",
        "Streamlined immigration documentation"
      ]
    }
  ]

  const integrations = [
    { name: "AICTE Portal", description: "Direct integration with AICTE for compliance and reporting" },
    { name: "UGC Systems", description: "University Grants Commission data synchronization" },
    { name: "NAAC Platform", description: "Accreditation data management and reporting" },
    { name: "Placement Portals", description: "Integration with job portals and recruitment platforms" },
    { name: "Learning Management", description: "LMS integration for academic content delivery" },
    { name: "Industry Partners", description: "Direct connections with industry for internships and placements" },
    { name: "Alumni Networks", description: "Professional networking platform integrations" },
    { name: "Government Portals", description: "Scholarship and government scheme integrations" }
  ]

  const pricing = [
    {
      name: "Starter",
      price: "₹8",
      period: "/student/month",
      description: "Perfect for small colleges (up to 1,000 students)",
      features: [
        "Basic student lifecycle tracking",
        "Academic progress monitoring",
        "Simple placement management",
        "Alumni database",
        "Email support"
      ]
    },
    {
      name: "Professional",
      price: "₹15",
      period: "/student/month",
      description: "Ideal for medium colleges (1,000-5,000 students)",
      features: [
        "Advanced analytics and predictions",
        "Comprehensive placement services",
        "Multi-campus support",
        "Industry integration",
        "Priority support",
        "Custom reporting"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "₹25",
      period: "/student/month",
      description: "For large universities (5,000+ students)",
      features: [
        "AI-powered insights and recommendations",
        "International student management",
        "Advanced compliance management",
        "Custom integrations",
        "Dedicated success manager",
        "White-label solutions"
      ]
    }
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
              Student Lifecycle
              <span className="block text-blue-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your college's student experience with comprehensive lifecycle management from admission to alumni engagement. 
              Achieve 92% student success rates and 85% placement rates with AI-powered insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                <Link href="/demo/college-management" className="flex items-center">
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
                <Brain className="h-5 w-5 text-blue-500" />
                <span>AI-Powered</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-green-500" />
                <span>NAAC Compliant</span>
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
              Complete Student Lifecycle Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to manage and enhance the entire student journey from admission to alumni success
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

      {/* Lifecycle Stages Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Complete Student Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive support at every stage of the student lifecycle
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {lifecycleStages.map((stage, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center relative">
                <div className={`flex items-center justify-center w-12 h-12 bg-${stage.color}-100 rounded-lg mb-4 mx-auto`}>
                  <stage.icon className={`h-6 w-6 text-${stage.color}-600`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{stage.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{stage.description}</p>
                <ul className="space-y-1">
                  {stage.features.map((feature, idx) => (
                    <li key={idx} className="text-xs text-gray-500">{feature}</li>
                  ))}
                </ul>
                {index < lifecycleStages.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-gray-300" />
                  </div>
                )}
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
              Proven Impact on Student Success
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Measurable improvements in student outcomes and institutional effectiveness
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Leading Universities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How top universities have transformed their student lifecycle management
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
              Comprehensive Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with essential higher education systems and platforms
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Transparent Pricing for Higher Education
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your institution's size and requirements
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, index) => (
              <div key={index} className={`rounded-xl p-8 ${plan.popular ? 'bg-blue-50 border-2 border-blue-500 relative' : 'bg-white'}`}>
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
                  <Link href="/demo/college-management">Get Started</Link>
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
            Transform Your Student Experience Today
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have revolutionized their student lifecycle management with our comprehensive platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/college-management">Start Free 30-Day Trial</Link>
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
