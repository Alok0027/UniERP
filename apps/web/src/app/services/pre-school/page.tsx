import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Baby, 
  Users, 
  Calendar, 
  BookOpen, 
  FileText, 
  CreditCard, 
  Shield, 
  BarChart3,
  CheckCircle,
  ArrowRight,
  Star,
  Heart,
  Camera,
  MessageCircle,
  Apple,
  Palette,
  Music,
  Play,
  Download,
  Phone,
  Mail,
  Award,
  Target,
  TrendingUp,
  Monitor,
  Tablet,
  Clock,
  Bell,
  Smartphone,
  Cloud,
  Database,
  Lock,
  Globe,
  Zap,
  UserCheck
} from 'lucide-react'

export default function PreSchoolPage() {
  const features = [
    {
      icon: Baby,
      title: "Child Lifecycle Management",
      description: "Complete management from enrollment to graduation with comprehensive tracking, development monitoring, and personalized care plans",
      link: "/services/pre-school/child-lifecycle",
      details: [
        "Digital enrollment process with family information",
        "Comprehensive child profiles with development tracking", 
        "Parent and guardian information management"
      ]
    },
    {
      icon: Calendar,
      title: "Daily Care & Activity Planning",
      description: "Advanced daily care planning, activity scheduling, and routine management with real-time updates and parent communication",
      link: "/services/pre-school/daily-care",
      details: [
        "Automated daily schedule with activity planning",
        "Meal planning and dietary requirement management",
        "Nap time scheduling and sleep pattern tracking"
      ]
    },
    {
      icon: BookOpen,
      title: "Early Learning & Development", 
      description: "Complete early childhood curriculum support with milestone tracking, assessment management, and play-based learning implementation",
      link: "/services/pre-school/learning",
      details: [
        "Age-appropriate curriculum design and implementation",
        "Developmental milestone tracking and assessment",
        "Play-based learning activity management"
      ]
    },
    {
      icon: FileText,
      title: "Assessment & Progress Tracking",
      description: "Comprehensive development assessment with milestone tracking, progress reporting, and detailed analytics for early childhood growth",
      link: "/services/pre-school/assessment",
      details: [
        "Developmental milestone assessment and tracking",
        "Progress reports with visual development charts",
        "Portfolio creation with photos and achievements"
      ]
    },
    {
      icon: CreditCard,
      title: "Fee & Financial Management",
      description: "Flexible fee structures, payment management, and comprehensive financial tracking with automated billing and reporting",
      link: "/services/pre-school/fee-management",
      details: [
        "Flexible fee structures with multiple payment options",
        "Online payment gateway with automated billing",
        "Financial reporting and expense management"
      ]
    },
    {
      icon: Shield,
      title: "Health & Safety Management",
      description: "Complete health monitoring, safety protocols, emergency management, and comprehensive child protection systems",
      link: "/services/pre-school/health-safety",
      details: [
        "Health monitoring and medical record management",
        "Safety protocol implementation and tracking",
        "Emergency contact and incident management"
      ]
    },
    {
      icon: UserCheck,
      title: "Staff & Caregiver Management",
      description: "Comprehensive staff management with qualification tracking, training management, and child-to-caregiver ratio monitoring",
      link: "/services/pre-school/staff",
      details: [
        "Staff recruitment and background verification",
        "Training and certification tracking",
        "Child-to-caregiver ratio monitoring"
      ]
    },
    {
      icon: MessageCircle,
      title: "Parent Communication & Engagement",
      description: "Complete parent engagement platform with real-time updates, photo sharing, communication tools, and family involvement tracking",
      link: "/services/pre-school/parent-communication",
      details: [
        "Real-time daily updates and photo sharing",
        "Parent-teacher communication platform",
        "Family engagement and event coordination"
      ]
    }
  ]

  const benefits = [
    "Real-time updates for parents on child's daily activities and progress",
    "Digital portfolio documenting child's complete learning journey",
    "Secure photo and video sharing with privacy-controlled access",
    "Comprehensive health and nutrition monitoring with allergy management",
    "Developmental milestone tracking with age-appropriate assessments",
    "Seamless parent-teacher communication with instant messaging",
    "Safety-first approach with secure check-in/check-out procedures",
    "Personalized learning plans adapted to each child's development",
    "Emergency notification system for immediate parent contact",
    "Professional development reports for parent-teacher conferences"
  ]

  const techStack = [
    {
      icon: Cloud,
      title: "Secure Cloud Storage",
      description: "Child data protected with bank-grade security and privacy"
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Easy access for busy parents on-the-go"
    },
    {
      icon: Lock,
      title: "Privacy Protection",
      description: "COPPA compliant with advanced child privacy safeguards"
    },
    {
      icon: Heart,
      title: "Child-Centric Design",
      description: "Interface designed with early childhood development in mind"
    }
  ]

  const pricing = [
    {
      name: "Starter",
      price: "₹150",
      period: "/child/month",
      description: "Perfect for small daycare centers (up to 30 children)",
      features: [
        "Child Profile Management",
        "Daily Activity Tracking",
        "Basic Photo Sharing",
        "Parent Communication",
        "Simple Reports",
        "Email Support"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "₹250",
      period: "/child/month",
      description: "Ideal for pre-schools (up to 100 children)",
      features: [
        "All Starter features",
        "Advanced Development Tracking",
        "Nutrition & Health Management",
        "Learning Activity Documentation",
        "Mobile Apps",
        "Phone Support",
        "Custom Reports"
      ],
      popular: true
    },
    {
      name: "Premium",
      price: "₹400",
      period: "/child/month",
      description: "For large pre-school chains and franchises",
      features: [
        "All Professional features",
        "Multi-location support",
        "Advanced Analytics",
        "API Integration",
        "Custom Development",
        "Dedicated Support",
        "Staff Training"
      ],
      popular: false
    }
  ]

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Director, Little Angels Pre-School",
      content: "UniERP has transformed how we communicate with parents. The daily photo sharing and activity updates have increased parent satisfaction tremendously. It's like giving parents a window into their child's day.",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      role: "Parent, Bright Minds Daycare",
      content: "As a working parent, this system gives me peace of mind. I can see what my daughter is doing throughout the day, her meals, naps, and learning activities. The teachers are so responsive through the app.",
      rating: 5
    },
    {
      name: "Dr. Meera Patel",
      role: "Child Development Specialist",
      content: "The developmental tracking features are exceptional. It helps teachers document milestones accurately and provides valuable insights for early intervention when needed.",
      rating: 5
    }
  ]

  const faqs = [
    {
      question: "Is the system safe for sharing children's photos and information?",
      answer: "Absolutely. We use bank-grade encryption and are COPPA compliant. Only authorized parents and teachers can access each child's information, with strict privacy controls and secure photo sharing."
    },
    {
      question: "How does the daily activity tracking work?",
      answer: "Teachers can quickly log meals, naps, diaper changes, activities, and milestones throughout the day. Parents receive real-time updates and a comprehensive daily summary."
    },
    {
      question: "Can parents communicate directly with teachers?",
      answer: "Yes! Our platform includes real-time messaging, photo sharing, and scheduled conference tools. Parents can ask questions, share concerns, and celebrate milestones together."
    },
    {
      question: "What age groups does the system support?",
      answer: "Our system is designed for children from infancy to 6 years old, with age-appropriate milestone tracking, activity templates, and development assessments for each stage."
    },
    {
      question: "How does billing and payment work?",
      answer: "We offer flexible billing options with online payments, automated invoicing, and payment reminders. Parents can pay via UPI, cards, or bank transfers with detailed payment history."
    }
  ]

  const stats = [
    { number: "500+", label: "Pre-Schools Connected" },
    { number: "25K+", label: "Happy Children" },
    { number: "50K+", label: "Engaged Parents" },
    { number: "2K+", label: "Dedicated Teachers" }
  ]

  const ageGroups = [
    {
      title: "Toddlers (1-2 years)",
      features: [
        "Basic care tracking",
        "Feeding schedules",
        "Nap time monitoring",
        "Diaper change logs",
        "First words tracking"
      ]
    },
    {
      title: "Pre-K (3-4 years)",
      features: [
        "Learning activity tracking",
        "Social skill development",
        "Creative project portfolios",
        "Potty training progress",
        "Motor skill milestones"
      ]
    },
    {
      title: "Kindergarten (5-6 years)",
      features: [
        "Academic readiness assessment",
        "Reading and writing progress",
        "Math concept introduction",
        "School preparation activities",
        "Behavioral development"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 to-yellow-100 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <Award className="h-8 w-8 text-pink-600 mr-2" />
                <span className="text-pink-600 font-semibold">Trusted by 500+ Pre-Schools</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
                Complete Pre-School
                <span className="text-pink-600"> Management</span>
                <br />System
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Nurture young minds with our specialized early childhood management system. 
                Connect parents to their child's daily journey with real-time updates, secure photo sharing, 
                and comprehensive development tracking designed for ages 0-6.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/demo/pre-school">
                  <Button className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 text-lg">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/demo/schedule">
                  <Button variant="outline" className="px-8 py-3 text-lg">
                    <Play className="mr-2 h-5 w-5" />
                    Watch Demo
                  </Button>
                </Link>
                <Link href="/resources/pre-school-brochure.pdf">
                  <Button variant="ghost" className="px-8 py-3 text-lg">
                    <Download className="mr-2 h-5 w-5" />
                    Download Brochure
                  </Button>
                </Link>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  COPPA Compliant
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  Secure & Private
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                  Mobile Ready
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6">
                <div className="aspect-video bg-gradient-to-br from-pink-100 to-yellow-100 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <Baby className="h-16 w-16 text-pink-600 mx-auto mb-4" />
                    <p className="text-gray-600">Child Development Dashboard</p>
                    <Link href="/demo/pre-school-dashboard">
                      <Button className="mt-4 bg-pink-600 hover:bg-pink-700 text-white">
                        View Live Demo
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-semibold">
                ⭐ 4.9/5 Rating
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-medium text-pink-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Designed for Early Childhood Care
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized features for pre-schools, daycare centers, and early learning programs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Age Groups Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Tailored for Every Age Group
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Age-appropriate tracking and development features for different stages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ageGroups.map((group, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{group.title}</h3>
                <ul className="space-y-2">
                  {group.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-pink-500 mr-2 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Connecting Parents to Their Child's Journey
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Bridge the gap between home and school with real-time updates, 
                photos, and developmental insights that keep parents engaged.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-yellow-50 p-8 rounded-2xl">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg text-gray-700 mb-4">
                  "As a working parent, UniERP gives me peace of mind. I can see what my daughter 
                  is doing throughout the day and feel connected to her learning experience."
                </blockquote>
                <div className="text-sm text-gray-500">
                  - Neha Patel, Parent<br />
                  Little Stars Pre-School, Pune
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Special Features for Pre-Schools
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Unique capabilities designed specifically for early childhood education
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Daily Photos</h3>
              <p className="text-gray-600">Capture and share special moments throughout the day</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Health Tracking</h3>
              <p className="text-gray-600">Monitor health, allergies, and medical information</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Music className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Activity Logs</h3>
              <p className="text-gray-600">Track songs, stories, games, and learning activities</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Parent Updates</h3>
              <p className="text-gray-600">Instant notifications and daily summary reports</p>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Security Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
            Safety & Security First
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Your child's safety and privacy are our top priorities
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure Data</h3>
              <p className="text-gray-600">All child data is encrypted and securely stored with restricted access</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Authorized Access</h3>
              <p className="text-gray-600">Only authorized parents and teachers can access child information</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <FileText className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Privacy Compliant</h3>
              <p className="text-gray-600">Full compliance with child privacy laws and regulations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Give Every Child the Best Start
          </h2>
          <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of pre-schools using UniERP to create meaningful connections 
            between children, parents, and teachers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-pink-600 hover:bg-gray-100 px-8 py-3 text-lg">
              Start Your Free Trial
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-pink-600 px-8 py-3 text-lg">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
