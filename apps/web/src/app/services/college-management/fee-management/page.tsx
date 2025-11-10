import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  CreditCard, 
  ArrowRight, 
  CheckCircle,
  DollarSign,
  Calculator,
  Shield,
  BarChart3,
  Clock,
  Users,
  Award,
  Target,
  Bell,
  FileText,
  TrendingUp,
  Star,
  Zap,
  Play,
  Phone,
  Smartphone,
  Globe,
  BookOpen
} from 'lucide-react'

export default function FeeManagementPage() {
  const features = [
    {
      icon: Calculator,
      title: "Multi-Tier Fee Structure Management",
      description: "Complex fee structures with semester-wise billing, category-based pricing, and flexible payment plans",
      details: [
        "Semester and annual fee structure design",
        "Category-based pricing (General, OBC, SC/ST, EWS)",
        "Course and specialization-specific fee management",
        "Hostel, transport, and additional service fees",
        "Late fee calculation with grace periods",
        "Fee revision and bulk update capabilities"
      ]
    },
    {
      icon: Award,
      title: "Scholarship & Financial Aid Management",
      description: "Comprehensive scholarship management with government scheme integration and merit-based awards",
      details: [
        "Merit and need-based scholarship processing",
        "Government scholarship scheme integration",
        "Corporate and alumni scholarship management",
        "Fee waiver and concession tracking",
        "Scholarship disbursement automation",
        "Beneficiary tracking and compliance reporting"
      ]
    },
    {
      icon: Smartphone,
      title: "Digital Payment Gateway Integration",
      description: "Multiple payment options with UPI, cards, net banking, and international payment support",
      details: [
        "Razorpay, PayU, and Paytm integration",
        "UPI payments with QR code generation",
        "International payment gateway for NRI students",
        "EMI and installment payment options",
        "Mobile wallet integration",
        "Cryptocurrency payment support (pilot)"
      ]
    },
    {
      icon: FileText,
      title: "Automated Billing & Invoicing",
      description: "Smart billing system with automated invoice generation, GST compliance, and receipt management",
      details: [
        "Automated semester fee bill generation",
        "GST-compliant invoice formatting",
        "Digital receipt with QR code verification",
        "Bulk billing and email distribution",
        "Custom invoice templates with college branding",
        "Invoice archival and retrieval system"
      ]
    },
    {
      icon: BarChart3,
      title: "Financial Analytics & Reporting",
      description: "Comprehensive financial insights with revenue tracking, collection analytics, and budget management",
      details: [
        "Real-time revenue and collection dashboards",
        "Outstanding dues tracking and analysis",
        "Department-wise revenue analytics",
        "Scholarship utilization and impact analysis",
        "Financial forecasting and budget planning",
        "Regulatory compliance reporting"
      ]
    },
    {
      icon: Bell,
      title: "Smart Reminder & Communication System",
      description: "Automated reminder system with multi-channel communication and escalation workflows",
      details: [
        "Automated SMS, email, and WhatsApp reminders",
        "Parent and student mobile app notifications",
        "Escalation workflows for overdue payments",
        "Personalized communication templates",
        "Multi-language notification support",
        "Payment link generation and sharing"
      ]
    }
  ]

  const feeCategories = [
    {
      title: "Academic Fees",
      description: "Core academic and examination fees",
      features: ["Tuition fees", "Examination fees", "Laboratory charges", "Library fees"],
      icon: BookOpen,
      color: "green"
    },
    {
      title: "Hostel & Accommodation",
      description: "Residential facility and accommodation charges",
      features: ["Room rent", "Mess charges", "Security deposit", "Maintenance fees"],
      icon: Users,
      color: "blue"
    },
    {
      title: "Additional Services",
      description: "Extra-curricular and support service fees",
      features: ["Transport fees", "Sports facilities", "Medical insurance", "Activity fees"],
      icon: Globe,
      color: "purple"
    },
    {
      title: "Miscellaneous Charges",
      description: "Administrative and miscellaneous fees",
      features: ["Registration fees", "ID card charges", "Convocation fees", "Alumni fees"],
      icon: FileText,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "97% Collection Rate",
      description: "Improved fee collection through automated reminders and flexible payment options",
      icon: Target,
      metric: "97%"
    },
    {
      title: "85% Time Reduction",
      description: "Reduced manual fee processing and administrative workload",
      icon: Clock,
      metric: "85%"
    },
    {
      title: "Real-time Tracking",
      description: "Instant payment confirmation and financial dashboard updates",
      icon: TrendingUp,
      metric: "Real-time"
    },
    {
      title: "100% Compliance",
      description: "Complete GST and regulatory compliance with automated reporting",
      icon: Shield,
      metric: "100%"
    }
  ]

  const useCases = [
    {
      title: "Jawaharlal Nehru University",
      challenge: "Managing complex fee structures for 20,000+ students across diverse programs with government scholarship integration",
      solution: "Implemented comprehensive fee management system with automated scholarship processing and government portal integration",
      results: [
        "Streamlined fee collection for 20K+ students",
        "Automated 95% of scholarship disbursements",
        "Reduced fee processing time by 80%",
        "Achieved 100% government compliance"
      ]
    },
    {
      title: "Amity University",
      challenge: "Handling multi-campus fee management with different fee structures and international student payments",
      solution: "Deployed unified fee management platform with multi-campus coordination and international payment gateway",
      results: [
        "Unified fee management across 12 campuses",
        "Enabled seamless international payments",
        "Improved collection rates by 30%",
        "Enhanced parent satisfaction by 45%"
      ]
    },
    {
      title: "SRM Institute of Science and Technology",
      challenge: "Managing large-scale fee collection for 50,000+ students with diverse payment preferences and scholarship schemes",
      solution: "Implemented scalable fee management system with multiple payment gateways and automated scholarship management",
      results: [
        "Successfully managed 50K+ student fee collection",
        "Integrated 15+ scholarship schemes",
        "Reduced outstanding dues by 65%",
        "Achieved 98% fee collection rate"
      ]
    }
  ]

  const integrations = [
    { name: "Government Portals", description: "Direct integration with scholarship and government schemes" },
    { name: "Banking Systems", description: "Real-time bank reconciliation and payment confirmation" },
    { name: "GST Portal", description: "Automated GST filing and compliance reporting" },
    { name: "Payment Gateways", description: "Multiple payment gateway integration for flexibility" },
    { name: "Accounting Software", description: "Integration with Tally, SAP, and other accounting systems" },
    { name: "Student Information System", description: "Seamless integration with academic and student records" },
    { name: "Mobile Applications", description: "Native mobile app integration for payments and tracking" },
    { name: "Communication Platforms", description: "SMS, email, and WhatsApp integration for notifications" }
  ]

  const scholarshipTypes = [
    "Merit-based scholarships and awards",
    "Need-based financial assistance",
    "Government scholarship schemes (Central & State)",
    "Corporate and industry scholarships",
    "Alumni and endowment scholarships",
    "Sports and cultural achievement awards",
    "Research and innovation grants",
    "International student scholarships"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
              <CreditCard className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Fee & Financial
              <span className="block text-green-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your college's financial operations with comprehensive fee management, automated scholarship processing, 
              and advanced analytics. Achieve 97% collection rates with 85% reduction in administrative workload.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                <Link href="/demo/college-management" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-3">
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
                <span>GST Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                <span>UGC Approved</span>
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
              Complete Financial Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for efficient college fee management and financial operations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-green-600" />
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

      {/* Scholarship Management Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Advanced Scholarship Management
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive scholarship and financial aid management with automated processing and government integration
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {scholarshipTypes.map((type, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{type}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="space-y-6">
                <div className="text-center">
                  <h4 className="font-semibold text-gray-900 mb-2">Scholarship Distribution</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Award className="h-12 w-12 text-green-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Merit Scholarships:</span>
                        <span className="font-semibold text-green-600">₹2.5 Cr</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Need-based Aid:</span>
                        <span className="font-semibold text-blue-600">₹1.8 Cr</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Government Schemes:</span>
                        <span className="font-semibold text-purple-600">₹3.2 Cr</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total Disbursed:</span>
                        <span className="font-semibold text-orange-600">₹7.5 Cr</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Categories Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Fee Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete fee structure management for all aspects of college operations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {feeCategories.map((category, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className={`flex items-center justify-center w-12 h-12 bg-${category.color}-100 rounded-lg mb-4 mx-auto`}>
                  <category.icon className={`h-6 w-6 text-${category.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{category.title}</h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <ul className="space-y-2">
                  {category.features.map((feature, idx) => (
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
              Measurable Financial Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in fee collection and financial management efficiency
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-medium text-green-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-green-600" />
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
              How major universities have transformed their financial management processes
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
              Connect with essential financial and administrative systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
                <Zap className="h-6 w-6 text-green-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-green-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Modernize Your College Financial Management
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have transformed their fee collection and financial operations with our comprehensive platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/college-management">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-green-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Financial Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
