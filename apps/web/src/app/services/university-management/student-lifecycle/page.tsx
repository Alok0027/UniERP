import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Users, 
  ArrowRight, 
  CheckCircle, 
  Star,
  GraduationCap,
  UserPlus,
  FileText,
  BarChart3,
  Award,
  Heart,
  Phone,
  Mail,
  Target,
  TrendingUp,
  Clock,
  Shield,
  Globe,
  Zap,
  BookOpen,
  Settings,
  Calendar,
  Brain,
  Briefcase
} from 'lucide-react'

export default function StudentLifecyclePage() {
  const features = [
    {
      icon: UserPlus,
      title: "Advanced Admission Management",
      description: "AI-powered admission system with multi-criteria evaluation, international student support, and automated workflows",
      details: [
        "AI-driven application screening and ranking",
        "Multi-criteria admission evaluation system",
        "International student visa and compliance tracking",
        "Entrance exam integration with JEE, NEET, GATE",
        "Automated merit list generation and seat allocation",
        "Digital document verification with blockchain"
      ]
    },
    {
      icon: FileText,
      title: "Comprehensive Student Information System",
      description: "360-degree student profiles with academic, personal, research, and career tracking capabilities",
      details: [
        "Multi-dimensional student profile management",
        "Academic transcript and credit transfer system",
        "Research publication and project tracking",
        "Internship and industrial training records",
        "Health and wellness monitoring system",
        "Digital student ID with biometric integration"
      ]
    },
    {
      icon: BarChart3,
      title: "Academic Performance Analytics",
      description: "Advanced analytics with predictive modeling, early warning systems, and personalized learning recommendations",
      details: [
        "Real-time CGPA calculation and trend analysis",
        "Predictive analytics for academic success",
        "Early warning system for at-risk students",
        "Personalized learning path recommendations",
        "Comparative performance benchmarking",
        "Academic intervention and support tracking"
      ]
    },
    {
      icon: Award,
      title: "Achievement & Recognition System",
      description: "Comprehensive tracking of academic achievements, research contributions, and extracurricular excellence",
      details: [
        "Academic excellence and merit tracking",
        "Research achievement and publication records",
        "Patent and innovation documentation",
        "Leadership and extracurricular achievements",
        "Scholarship and award management",
        "Digital certificate and badge system"
      ]
    },
    {
      icon: GraduationCap,
      title: "Alumni Network & Career Tracking",
      description: "Robust alumni engagement platform with career progression tracking and mentorship programs",
      details: [
        "Alumni career progression and success tracking",
        "Professional networking and mentorship platform",
        "Alumni donation and fundraising management",
        "Industry connection and placement support",
        "Alumni event and reunion management",
        "Success story documentation and sharing"
      ]
    },
    {
      icon: Globe,
      title: "International Student Services",
      description: "Specialized support for international students with visa tracking, cultural integration, and compliance management",
      details: [
        "Visa status tracking and renewal alerts",
        "Cultural integration and orientation programs",
        "International compliance and reporting",
        "Currency conversion and fee management",
        "Language support and translation services",
        "International exchange program coordination"
      ]
    }
  ]

  const lifecycleStages = [
    {
      title: "Pre-Admission",
      description: "Application and selection process management",
      features: ["Online applications", "Entrance exams", "Merit evaluation", "Counseling"],
      icon: UserPlus,
      color: "blue"
    },
    {
      title: "Enrollment",
      description: "Student onboarding and registration process",
      features: ["Document verification", "Course registration", "Fee payment", "Orientation"],
      icon: FileText,
      color: "green"
    },
    {
      title: "Academic Journey",
      description: "Ongoing academic progress and development",
      features: ["Performance tracking", "Course completion", "Research projects", "Assessments"],
      icon: BookOpen,
      color: "purple"
    },
    {
      title: "Career Development",
      description: "Professional preparation and placement support",
      features: ["Skill development", "Internships", "Placement drives", "Career counseling"],
      icon: Briefcase,
      color: "orange"
    },
    {
      title: "Graduation & Alumni",
      description: "Graduation process and alumni engagement",
      features: ["Degree conferment", "Alumni network", "Career tracking", "Mentorship"],
      icon: GraduationCap,
      color: "teal"
    }
  ]

  const benefits = [
    {
      title: "98% Student Retention",
      description: "Improved student retention through comprehensive support and early intervention",
      icon: Target,
      metric: "98%"
    },
    {
      title: "85% Time Reduction",
      description: "Reduced administrative workload through automation and digital processes",
      icon: Clock,
      metric: "85%"
    },
    {
      title: "Alumni Network Growth",
      description: "Enhanced alumni engagement and networking opportunities",
      icon: TrendingUp,
      metric: "300%"
    },
    {
      title: "Student Satisfaction",
      description: "High student satisfaction with comprehensive lifecycle support",
      icon: Award,
      metric: "4.8/5"
    }
  ]

  const useCases = [
    {
      title: "University of Delhi",
      challenge: "Managing 400,000+ students across 90+ colleges with diverse programs and complex admission processes",
      solution: "Implemented comprehensive student lifecycle management with AI-powered admission system and multi-campus coordination",
      results: [
        "Streamlined admission for 400K+ students",
        "Reduced admission processing time by 70%",
        "Improved student retention by 25%",
        "Enhanced alumni engagement by 200%"
      ]
    },
    {
      title: "Jawaharlal Nehru University",
      challenge: "Managing international students and research scholars with complex visa requirements and academic tracking",
      solution: "Deployed specialized international student management with visa tracking and research project coordination",
      results: [
        "Successfully managed 8,000+ international students",
        "Improved visa compliance by 100%",
        "Enhanced research collaboration tracking by 60%",
        "Streamlined international fee management"
      ]
    },
    {
      title: "Banaras Hindu University",
      challenge: "Coordinating student lifecycle across 140+ departments with traditional and modern programs",
      solution: "Implemented unified student management system with department-wise customization and alumni network",
      results: [
        "Unified management across 140+ departments",
        "Improved academic performance tracking by 50%",
        "Enhanced alumni network engagement by 150%",
        "Reduced administrative overhead by 60%"
      ]
    }
  ]

  const integrations = [
    { name: "UGC Portal", description: "Direct integration with University Grants Commission systems" },
    { name: "NAAC Platform", description: "Seamless NAAC accreditation data management" },
    { name: "NIRF Rankings", description: "National Institutional Ranking Framework integration" },
    { name: "Entrance Exam Systems", description: "JEE, NEET, GATE, and other entrance exam integration" },
    { name: "International Platforms", description: "Global university networks and exchange programs" },
    { name: "Research Databases", description: "Academic research and publication tracking" },
    { name: "Industry Partners", description: "Corporate collaboration and placement integration" },
    { name: "Alumni Networks", description: "Professional networking and mentorship platforms" }
  ]

  const studentServices = [
    "Academic counseling and guidance",
    "Career development and placement support",
    "Research mentorship and project guidance",
    "International student support services",
    "Health and wellness programs",
    "Financial aid and scholarship assistance",
    "Cultural and extracurricular activities",
    "Alumni networking and mentorship"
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
              University Student Lifecycle
              <span className="block text-blue-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your university's student management with comprehensive lifecycle tracking from admission to alumni engagement. 
              Achieve 98% retention rates with 85% reduction in administrative workload for large-scale university operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                <Link href="/demo/university-management" className="flex items-center">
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
                <Shield className="h-5 w-5 text-blue-500" />
                <span>UGC Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-green-500" />
                <span>NIRF Approved</span>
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
              Complete University Student Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive student lifecycle management at university scale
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

      {/* Student Services Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Comprehensive Student Services
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Complete support system for student success from admission to career development
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {studentServices.map((service, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="space-y-6">
                <div className="text-center">
                  <h4 className="font-semibold text-gray-900 mb-2">Student Success Metrics</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Users className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Retention Rate:</span>
                        <span className="font-semibold text-blue-600">98%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Alumni Engagement:</span>
                        <span className="font-semibold text-green-600">300%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Time Savings:</span>
                        <span className="font-semibold text-purple-600">85%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Satisfaction:</span>
                        <span className="font-semibold text-orange-600">4.8/5</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lifecycle Stages Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Complete Student Lifecycle Stages
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive support at every stage of the student journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {lifecycleStages.map((stage, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className={`flex items-center justify-center w-12 h-12 bg-${stage.color}-100 rounded-lg mb-4 mx-auto`}>
                  <stage.icon className={`h-6 w-6 text-${stage.color}-600`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{stage.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{stage.description}</p>
                <ul className="space-y-2">
                  {stage.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center justify-center">
                      <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-xs text-gray-600">{feature}</span>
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
              Measurable University Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in student success and operational efficiency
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
              Success Stories from Leading Universities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How major universities have transformed their student lifecycle management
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
              Connect with essential university and regulatory systems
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
            Transform Your University Student Management
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have revolutionized their student lifecycle management and achieved exceptional outcomes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/university-management">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-blue-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with University Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
