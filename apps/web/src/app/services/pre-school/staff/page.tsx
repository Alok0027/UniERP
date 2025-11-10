import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  UserCheck, 
  ArrowRight, 
  CheckCircle,
  Users,
  Award,
  BookOpen,
  Calendar,
  Shield,
  BarChart3,
  Clock,
  Target,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Heart,
  FileText,
  GraduationCap,
  Activity,
  Bell
} from 'lucide-react'

export default function StaffPage() {
  const features = [
    {
      icon: Users,
      title: "Staff Recruitment & Onboarding",
      description: "Comprehensive recruitment process with background verification, qualification assessment, and structured onboarding",
      details: [
        "Streamlined recruitment and application process",
        "Background check and reference verification",
        "Qualification and certification validation",
        "Structured onboarding and orientation program",
        "Probationary period management and evaluation",
        "New staff mentorship and buddy system"
      ]
    },
    {
      icon: Award,
      title: "Qualification & Certification Tracking",
      description: "Complete qualification management with certification tracking, renewal reminders, and compliance monitoring",
      details: [
        "Educational qualification verification and tracking",
        "Professional certification management and renewal",
        "Training completion tracking and documentation",
        "Compliance requirement monitoring and alerts",
        "Continuing education credit management",
        "Professional development pathway planning"
      ]
    },
    {
      icon: BookOpen,
      title: "Training & Professional Development",
      description: "Comprehensive training programs with skill development, career advancement, and performance improvement",
      details: [
        "Mandatory training program management and tracking",
        "Professional development workshop coordination",
        "Skill assessment and competency evaluation",
        "Career advancement planning and support",
        "External training opportunity identification",
        "Internal knowledge sharing and mentoring"
      ]
    },
    {
      icon: Calendar,
      title: "Scheduling & Ratio Management",
      description: "Advanced scheduling system with child-to-caregiver ratio monitoring and optimal staff allocation",
      details: [
        "Automated scheduling with ratio compliance",
        "Child-to-caregiver ratio monitoring and alerts",
        "Shift planning and coverage management",
        "Substitute teacher coordination and scheduling",
        "Break and lunch schedule optimization",
        "Special event and activity staffing"
      ]
    },
    {
      icon: BarChart3,
      title: "Performance Management & Evaluation",
      description: "Comprehensive performance tracking with regular evaluations, goal setting, and professional growth planning",
      details: [
        "Regular performance evaluation and feedback",
        "Goal setting and achievement tracking",
        "Professional growth planning and support",
        "Peer feedback and 360-degree evaluation",
        "Recognition and reward program management",
        "Performance improvement plan development"
      ]
    },
    {
      icon: Shield,
      title: "Compliance & Safety Management",
      description: "Complete compliance tracking with safety training, regulatory requirements, and child protection protocols",
      details: [
        "Regulatory compliance tracking and reporting",
        "Child protection training and certification",
        "Safety protocol training and implementation",
        "Emergency response training and drills",
        "Health and safety compliance monitoring",
        "Incident reporting and investigation procedures"
      ]
    }
  ]

  const staffRoles = [
    {
      title: "Lead Teachers",
      description: "Qualified early childhood educators",
      features: ["ECE certification", "Curriculum planning", "Child assessment", "Parent communication"],
      icon: GraduationCap,
      color: "indigo"
    },
    {
      title: "Assistant Teachers",
      description: "Supporting educators and caregivers",
      features: ["Classroom support", "Activity assistance", "Child supervision", "Learning facilitation"],
      icon: Users,
      color: "blue"
    },
    {
      title: "Specialists",
      description: "Specialized service providers",
      features: ["Speech therapy", "Occupational therapy", "Music education", "Physical education"],
      icon: Award,
      color: "purple"
    },
    {
      title: "Support Staff",
      description: "Administrative and operational support",
      features: ["Administrative tasks", "Facility maintenance", "Food service", "Transportation"],
      icon: Activity,
      color: "green"
    }
  ]

  const benefits = [
    {
      title: "Staff Retention",
      description: "High staff retention through professional development and support",
      icon: Heart,
      metric: "94%"
    },
    {
      title: "Compliance Rate",
      description: "Perfect compliance with regulatory and safety requirements",
      icon: Shield,
      metric: "100%"
    },
    {
      title: "Training Completion",
      description: "Comprehensive training completion and certification rates",
      icon: BookOpen,
      metric: "98%"
    },
    {
      title: "Staff Satisfaction",
      description: "High satisfaction with working conditions and professional growth",
      icon: TrendingUp,
      metric: "91%"
    }
  ]

  const useCases = [
    {
      title: "Bright Stars Early Learning Centers",
      challenge: "Managing 150+ staff across 12 centers with complex scheduling, training requirements, and compliance tracking",
      solution: "Implemented comprehensive staff management system with automated scheduling, training tracking, and compliance monitoring",
      results: [
        "Streamlined management for 150+ staff",
        "Improved scheduling efficiency by 85%",
        "Enhanced training completion by 95%",
        "Achieved 100% compliance rate"
      ]
    },
    {
      title: "Little Minds Professional Network",
      challenge: "Developing professional growth pathways for 200+ educators with diverse qualifications and career aspirations",
      solution: "Deployed professional development platform with career planning, skill assessment, and advancement tracking",
      results: [
        "Professional development for 200+ educators",
        "Improved staff retention by 90%",
        "Enhanced career advancement by 80%",
        "Increased job satisfaction by 85%"
      ]
    },
    {
      title: "Sunshine Care Quality Assurance",
      challenge: "Maintaining high-quality care standards across 25 centers with consistent staff training and performance monitoring",
      solution: "Implemented quality assurance system with standardized training, performance tracking, and continuous improvement",
      results: [
        "Quality assurance across 25 centers",
        "Improved care quality consistency by 88%",
        "Enhanced staff performance by 82%",
        "Achieved 95% parent satisfaction with staff quality"
      ]
    }
  ]

  const integrations = [
    { name: "HR Management Systems", description: "Integration with human resources and payroll systems" },
    { name: "Training Platforms", description: "Professional development and online learning systems" },
    { name: "Background Check Services", description: "Automated background verification and screening" },
    { name: "Scheduling Software", description: "Advanced scheduling and workforce management tools" },
    { name: "Compliance Tracking", description: "Regulatory compliance and certification management" },
    { name: "Performance Management", description: "Employee evaluation and goal tracking systems" },
    { name: "Communication Tools", description: "Staff communication and collaboration platforms" },
    { name: "Analytics Platforms", description: "Staff performance and satisfaction analytics" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-6">
              <UserCheck className="h-8 w-8 text-indigo-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Pre-School Staff & Caregiver
              <span className="block text-indigo-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform staff management with comprehensive recruitment, training, and performance systems. 
              Achieve 94% staff retention with 100% compliance and 91% satisfaction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3">
                <Link href="/demo/pre-school" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-3">
                <Link href="/contact">Schedule Demo</Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span>4.7/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span>Quality Assured</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-indigo-500" />
                <span>Professional Excellence</span>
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
              Complete Staff Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive early childhood staff and caregiver management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-indigo-600" />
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

      {/* Staff Roles Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Staff Roles
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete coverage of all early childhood education and care positions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {staffRoles.map((role, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className={`flex items-center justify-center w-12 h-12 bg-${role.color}-100 rounded-lg mb-4 mx-auto`}>
                  <role.icon className={`h-6 w-6 text-${role.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{role.title}</h3>
                <p className="text-gray-600 mb-4">{role.description}</p>
                <ul className="space-y-2">
                  {role.features.map((feature, idx) => (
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
              Measurable Staff Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in staff retention and professional development
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-medium text-indigo-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-indigo-600" />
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
              Success Stories from Quality Centers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading preschools have transformed their staff management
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
              Connect with essential HR and professional development systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                <Zap className="h-6 w-6 text-indigo-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Empower Your Early Childhood Team
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join leading preschools that have transformed their staff management with comprehensive professional development and quality assurance systems
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/pre-school">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-indigo-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with HR Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
