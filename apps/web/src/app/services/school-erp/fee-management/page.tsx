import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  CreditCard, 
  ArrowRight, 
  CheckCircle,
  DollarSign,
  Receipt,
  Award,
  BarChart3,
  Clock,
  Target,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Shield,
  Calculator,
  FileText,
  Smartphone,
  Bell,
  PiggyBank
} from 'lucide-react'

export default function SchoolFeeManagementPage() {
  const features = [
    {
      icon: Calculator,
      title: "Multi-Tier Fee Structure Management",
      description: "Flexible fee structures with grade-wise, category-wise, and scholarship-based fee calculation and management",
      details: [
        "Grade-wise and class-wise fee structure configuration",
        "Category-based fee differentiation (day scholar, hostel, transport)",
        "Sibling discount and family concession management",
        "Late fee calculation and penalty management",
        "Fee revision and annual increment handling",
        "Custom fee component creation and management"
      ]
    },
    {
      icon: Award,
      title: "Scholarship & Financial Aid Management",
      description: "Comprehensive scholarship program with merit-based awards, need-based assistance, and financial aid tracking",
      details: [
        "Merit-based scholarship calculation and allocation",
        "Need-based financial assistance evaluation",
        "Government scholarship integration and tracking",
        "Corporate sponsorship and CSR fund management",
        "Scholarship renewal and continuation criteria",
        "Financial aid impact analysis and reporting"
      ]
    },
    {
      icon: CreditCard,
      title: "Multi-Gateway Payment Processing",
      description: "Secure payment processing with multiple payment gateways, installment plans, and automated reconciliation",
      details: [
        "Multiple payment gateway integration (Razorpay, PayU, CCAvenue)",
        "Online fee payment portal with mobile app support",
        "Installment and EMI payment plan management",
        "Automatic payment reconciliation and matching",
        "Failed payment retry and notification system",
        "Payment security and PCI compliance management"
      ]
    },
    {
      icon: Receipt,
      title: "Billing & Invoice Management",
      description: "Automated billing system with invoice generation, payment tracking, and receipt management",
      details: [
        "Automated fee invoice generation and distribution",
        "Customizable invoice templates and branding",
        "Payment receipt generation and digital delivery",
        "Outstanding dues tracking and reminder system",
        "Bulk billing and batch processing capabilities",
        "Tax calculation and compliance management"
      ]
    },
    {
      icon: BarChart3,
      title: "Financial Analytics & Reporting",
      description: "Advanced financial analytics with revenue tracking, collection analysis, and comprehensive reporting",
      details: [
        "Revenue analysis and collection rate monitoring",
        "Outstanding dues analysis and aging reports",
        "Payment trend analysis and forecasting",
        "Scholarship impact and cost analysis",
        "Financial dashboard with real-time metrics",
        "Regulatory compliance and audit reporting"
      ]
    },
    {
      icon: Bell,
      title: "Automated Communication System",
      description: "Smart communication system with payment reminders, notifications, and parent engagement tools",
      details: [
        "Automated fee reminder and due date notifications",
        "Payment confirmation and receipt delivery",
        "Outstanding dues escalation and follow-up",
        "Parent portal for fee status and payment history",
        "SMS and email integration for notifications",
        "Mobile app push notifications for payments"
      ]
    }
  ]

  const feeCategories = [
    {
      title: "Academic Fees",
      description: "Core educational charges and academic services",
      features: ["Tuition fees", "Examination fees", "Library charges", "Laboratory fees"],
      icon: FileText,
      color: "green"
    },
    {
      title: "Facility Charges",
      description: "Infrastructure and facility usage fees",
      features: ["Hostel fees", "Transport charges", "Sports fees", "Activity charges"],
      icon: Shield,
      color: "blue"
    },
    {
      title: "Scholarships",
      description: "Merit and need-based financial assistance",
      features: ["Merit scholarships", "Need-based aid", "Government schemes", "Corporate sponsorship"],
      icon: Award,
      color: "purple"
    },
    {
      title: "Payment Plans",
      description: "Flexible payment options and installments",
      features: ["Monthly installments", "Quarterly payments", "Annual discounts", "Early bird offers"],
      icon: PiggyBank,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "99.5% Collection Rate",
      description: "Exceptional fee collection with automated reminders and easy payment options",
      icon: Target,
      metric: "99.5%"
    },
    {
      title: "Processing Time",
      description: "Significant reduction in fee processing and reconciliation time",
      icon: Clock,
      metric: "80%"
    },
    {
      title: "Payment Accuracy",
      description: "Near-perfect accuracy in payment processing and reconciliation",
      icon: CheckCircle,
      metric: "99.9%"
    },
    {
      title: "Parent Satisfaction",
      description: "High satisfaction with convenient payment options and transparency",
      icon: TrendingUp,
      metric: "95%"
    }
  ]

  const useCases = [
    {
      title: "Modern Public School Chain",
      challenge: "Managing fee collection for 50+ schools with 25,000+ students, diverse fee structures, and multiple payment methods",
      solution: "Implemented comprehensive fee management system with multi-school support, automated billing, and integrated payment processing",
      results: [
        "Streamlined fee management across 50+ schools",
        "Improved collection rate by 95%",
        "Reduced processing time by 85%",
        "Enhanced parent satisfaction by 90%"
      ]
    },
    {
      title: "St. Xavier's Educational Network",
      challenge: "Coordinating scholarship programs and financial aid across 30 schools with complex eligibility criteria and funding sources",
      solution: "Deployed advanced scholarship management system with automated eligibility assessment, fund tracking, and impact analysis",
      results: [
        "Managed scholarships across 30 schools",
        "Improved scholarship allocation efficiency by 80%",
        "Enhanced financial aid transparency by 90%",
        "Increased scholarship utilization by 75%"
      ]
    },
    {
      title: "Vidya Bharati School Group",
      challenge: "Implementing digital payment systems for 100+ schools in rural and urban areas with varying technology adoption",
      solution: "Developed flexible payment platform with multiple channels, offline support, and gradual digital transition management",
      results: [
        "Digital payment adoption across 100+ schools",
        "Improved payment convenience by 85%",
        "Reduced cash handling by 90%",
        "Enhanced financial transparency by 80%"
      ]
    }
  ]

  const integrations = [
    { name: "Payment Gateways", description: "Integration with multiple payment processors and banking systems" },
    { name: "Banking Systems", description: "Direct bank integration for automated reconciliation" },
    { name: "Accounting Software", description: "Financial accounting and bookkeeping system integration" },
    { name: "Student Information Systems", description: "Student data and academic record integration" },
    { name: "Government Portals", description: "Scholarship and financial aid program integration" },
    { name: "Communication Platforms", description: "SMS, email, and mobile notification systems" },
    { name: "Mobile Applications", description: "Parent and student mobile payment apps" },
    { name: "Analytics Platforms", description: "Financial analytics and business intelligence tools" }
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
              K-12 Fee & Financial
              <span className="block text-green-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform K-12 fee management with multi-tier structures, scholarship programs, 
              and automated payment processing. Achieve 99.5% collection rate with 80% time savings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                <Link href="/demo/school-erp" className="flex items-center">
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
                <span>4.8/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span>Secure Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-green-500" />
                <span>Financial Excellence</span>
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
              Everything you need for comprehensive K-12 fee and financial management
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

      {/* Fee Categories Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Fee Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete coverage of all K-12 fee structures and payment options
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {feeCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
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
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Measurable Financial Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in fee collection and financial management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Leading School Groups
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How major K-12 institutions have transformed their fee management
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
              Connect with essential financial and educational systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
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
            Optimize Your School's Financial Management
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join leading schools that have transformed their fee management with automated processing, scholarship programs, and comprehensive financial analytics
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-erp">Start Free 30-Day Trial</Link>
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
