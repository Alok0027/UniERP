import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  CreditCard, 
  ArrowRight, 
  CheckCircle,
  Calculator,
  Receipt,
  Bell,
  BarChart3,
  Clock,
  Target,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Shield,
  DollarSign,
  FileText,
  Smartphone,
  Calendar,
  PiggyBank
} from 'lucide-react'

export default function PreSchoolFeeManagementPage() {
  const features = [
    {
      icon: Calculator,
      title: "Flexible Fee Structure Management",
      description: "Comprehensive fee structure with age-based pricing, program-specific rates, and family discount options",
      details: [
        "Age-based fee structure configuration and management",
        "Program-specific pricing (full-time, part-time, drop-in)",
        "Sibling discount and family rate management",
        "Seasonal and promotional pricing options",
        "Late pickup fee calculation and tracking",
        "Additional service charges and activity fees"
      ]
    },
    {
      icon: CreditCard,
      title: "Multi-Channel Payment Processing",
      description: "Secure payment processing with multiple payment options, installment plans, and automated collection",
      details: [
        "Multiple payment gateway integration and processing",
        "Online payment portal with mobile app support",
        "Automatic recurring payment setup and management",
        "Cash, check, and digital payment acceptance",
        "Payment plan and installment options",
        "Failed payment retry and notification system"
      ]
    },
    {
      icon: Receipt,
      title: "Automated Billing & Invoicing",
      description: "Streamlined billing system with automated invoice generation, payment tracking, and receipt management",
      details: [
        "Automated monthly billing and invoice generation",
        "Customizable invoice templates and branding",
        "Digital receipt generation and delivery",
        "Outstanding balance tracking and management",
        "Payment reminder and notification system",
        "Tax calculation and compliance reporting"
      ]
    },
    {
      icon: Bell,
      title: "Payment Reminder & Communication",
      description: "Smart communication system with payment reminders, notifications, and family engagement tools",
      details: [
        "Automated payment reminder and due date notifications",
        "Overdue payment escalation and follow-up",
        "Payment confirmation and receipt delivery",
        "Family communication about fee changes",
        "SMS and email integration for notifications",
        "Mobile app push notifications for payments"
      ]
    },
    {
      icon: BarChart3,
      title: "Financial Analytics & Reporting",
      description: "Comprehensive financial analytics with revenue tracking, collection analysis, and business insights",
      details: [
        "Revenue analysis and collection rate monitoring",
        "Payment trend analysis and forecasting",
        "Outstanding dues analysis and aging reports",
        "Family payment history and behavior analysis",
        "Financial dashboard with real-time metrics",
        "Regulatory compliance and audit reporting"
      ]
    },
    {
      icon: PiggyBank,
      title: "Subsidy & Aid Management",
      description: "Complete subsidy management with government assistance, scholarship tracking, and financial aid coordination",
      details: [
        "Government subsidy and assistance program integration",
        "Scholarship and financial aid application tracking",
        "Sliding scale fee calculation based on income",
        "Corporate sponsorship and CSR fund management",
        "Community support and donation tracking",
        "Financial assistance impact analysis and reporting"
      ]
    }
  ]

  const feeCategories = [
    {
      title: "Tuition Fees",
      description: "Core childcare and education charges",
      features: ["Monthly tuition", "Registration fees", "Activity charges", "Material costs"],
      icon: FileText,
      color: "emerald"
    },
    {
      title: "Program Options",
      description: "Flexible program-based pricing",
      features: ["Full-time care", "Part-time programs", "Drop-in services", "Extended hours"],
      icon: Clock,
      color: "blue"
    },
    {
      title: "Additional Services",
      description: "Optional services and activities",
      features: ["Meal programs", "Transportation", "Special activities", "Field trips"],
      icon: Calendar,
      color: "purple"
    },
    {
      title: "Financial Aid",
      description: "Assistance and subsidy programs",
      features: ["Government subsidies", "Scholarships", "Sliding scale", "Family discounts"],
      icon: PiggyBank,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "Collection Rate",
      description: "Exceptional fee collection with automated reminders and easy payment options",
      icon: Target,
      metric: "98%"
    },
    {
      title: "Processing Time",
      description: "Significant reduction in billing and payment processing time",
      icon: Clock,
      metric: "75%"
    },
    {
      title: "Payment Accuracy",
      description: "Near-perfect accuracy in payment processing and reconciliation",
      icon: CheckCircle,
      metric: "99.8%"
    },
    {
      title: "Family Satisfaction",
      description: "High satisfaction with payment convenience and transparency",
      icon: TrendingUp,
      metric: "94%"
    }
  ]

  const useCases = [
    {
      title: "Little Learners Childcare Network",
      challenge: "Managing fee collection for 20 centers with 800+ families, diverse payment preferences, and complex subsidy programs",
      solution: "Implemented comprehensive fee management system with automated billing, multi-channel payments, and subsidy integration",
      results: [
        "Streamlined fee management for 800+ families",
        "Improved collection rate by 92%",
        "Reduced billing time by 80%",
        "Enhanced family satisfaction by 88%"
      ]
    },
    {
      title: "Sunshine Early Care Centers",
      challenge: "Coordinating payment processing across 15 locations with varying fee structures and family financial assistance needs",
      solution: "Deployed unified payment platform with flexible fee structures, financial aid management, and centralized reporting",
      results: [
        "Unified payment processing across 15 centers",
        "Improved payment convenience by 85%",
        "Enhanced financial aid management by 90%",
        "Increased operational efficiency by 70%"
      ]
    },
    {
      title: "Rainbow Kids Inclusive Care",
      challenge: "Supporting diverse families with varying financial capabilities through flexible payment options and assistance programs",
      solution: "Developed inclusive payment system with sliding scale fees, multiple payment options, and comprehensive financial support",
      results: [
        "Inclusive payment options for 500+ diverse families",
        "Improved financial accessibility by 80%",
        "Enhanced family retention by 85%",
        "Achieved 95% payment satisfaction rate"
      ]
    }
  ]

  const integrations = [
    { name: "Payment Gateways", description: "Integration with multiple payment processors and banking systems" },
    { name: "Accounting Software", description: "Financial accounting and bookkeeping system integration" },
    { name: "Government Portals", description: "Subsidy and assistance program integration" },
    { name: "Banking Systems", description: "Direct bank integration for automated reconciliation" },
    { name: "Communication Platforms", description: "SMS, email, and mobile notification systems" },
    { name: "Mobile Applications", description: "Parent payment and account management apps" },
    { name: "Analytics Platforms", description: "Financial analytics and business intelligence tools" },
    { name: "Compliance Systems", description: "Tax and regulatory compliance management" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6">
              <CreditCard className="h-8 w-8 text-emerald-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Pre-School Fee & Financial
              <span className="block text-emerald-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform childcare fee management with flexible structures, automated billing, 
              and comprehensive payment processing. Achieve 98% collection rate with 75% time savings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3">
                <Link href="/demo/pre-school" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-3">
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
                <DollarSign className="h-5 w-5 text-emerald-500" />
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
              Everything you need for comprehensive pre-school fee and payment management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-emerald-600" />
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
              Complete coverage of all pre-school fee structures and payment options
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
                <div className="text-3xl font-medium text-emerald-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-emerald-600" />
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
              Success Stories from Leading Centers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How premier childcare centers have transformed their fee management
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
              Connect with essential financial and payment processing systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                <Zap className="h-6 w-6 text-emerald-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-emerald-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Optimize Your Childcare Financial Management
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join leading childcare centers that have transformed their fee management with automated billing, flexible payment options, and comprehensive financial tracking
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/pre-school">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-emerald-700 px-8 py-3">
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
