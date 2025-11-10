import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  CreditCard, 
  ArrowRight, 
  CheckCircle,
  DollarSign,
  PieChart,
  Shield,
  BarChart3,
  Clock,
  Award,
  Target,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Brain,
  Users,
  Globe,
  Settings,
  Database,
  Receipt
} from 'lucide-react'

export default function FeeManagementPage() {
  const features = [
    {
      icon: DollarSign,
      title: "Multi-Tier Fee Structure Management",
      description: "Comprehensive fee management with flexible structures, category-wise pricing, and automated calculation systems",
      details: [
        "Multi-tier fee structures for different programs and categories",
        "Dynamic fee calculation based on student profile and eligibility",
        "Category-wise fee management (General, SC/ST, OBC, International)",
        "Semester and annual fee structure configuration",
        "Late fee calculation and penalty management",
        "Fee revision and approval workflow automation"
      ]
    },
    {
      icon: Award,
      title: "Scholarship & Financial Aid Management",
      description: "Complete scholarship lifecycle management with eligibility tracking, disbursement, and compliance monitoring",
      details: [
        "Merit and need-based scholarship program management",
        "Automated eligibility verification and application processing",
        "Government scholarship integration (NSP, State portals)",
        "Corporate and institutional scholarship tracking",
        "Scholarship disbursement and renewal management",
        "Financial aid counseling and support services"
      ]
    },
    {
      icon: CreditCard,
      title: "Multi-Gateway Payment Processing",
      description: "Secure payment processing with multiple gateway support, installment options, and real-time transaction tracking",
      details: [
        "Multiple payment gateway integration (Razorpay, PayU, CCAvenue)",
        "Installment and EMI payment options with approval workflow",
        "Real-time payment tracking and reconciliation",
        "Failed payment retry mechanism and notification system",
        "Digital receipt generation and automated acknowledgment",
        "Payment analytics and transaction monitoring"
      ]
    },
    {
      icon: BarChart3,
      title: "Financial Analytics & Reporting",
      description: "Advanced financial analytics with revenue tracking, budget analysis, and predictive financial modeling",
      details: [
        "Real-time revenue tracking and financial dashboard",
        "Budget vs actual analysis with variance reporting",
        "Student fee collection analytics and trend analysis",
        "Scholarship utilization and impact measurement",
        "Financial forecasting and predictive modeling",
        "Regulatory compliance reporting and audit trails"
      ]
    },
    {
      icon: Users,
      title: "Student Financial Services",
      description: "Comprehensive student financial support with counseling, planning, and assistance programs",
      details: [
        "Student financial counseling and planning services",
        "Fee waiver and concession management system",
        "Emergency financial assistance program coordination",
        "Student loan facilitation and tracking",
        "Work-study program integration and payment management",
        "Financial literacy programs and workshops"
      ]
    },
    {
      icon: Shield,
      title: "Compliance & Audit Management",
      description: "Complete financial compliance with audit trails, regulatory reporting, and governance frameworks",
      details: [
        "Comprehensive audit trails for all financial transactions",
        "Regulatory compliance reporting (UGC, AICTE, Income Tax)",
        "Financial governance and approval workflow management",
        "Anti-money laundering (AML) compliance monitoring",
        "Financial data security and privacy protection",
        "External audit support and documentation management"
      ]
    }
  ]

  const feeCategories = [
    {
      title: "Academic Fees",
      description: "Core academic and educational charges",
      features: ["Tuition fees", "Laboratory charges", "Library fees", "Examination fees"],
      icon: Receipt,
      color: "green"
    },
    {
      title: "Hostel & Facilities",
      description: "Accommodation and facility-related charges",
      features: ["Hostel fees", "Mess charges", "Utility bills", "Maintenance fees"],
      icon: Settings,
      color: "blue"
    },
    {
      title: "Additional Services",
      description: "Supplementary services and activities",
      features: ["Transport fees", "Sports fees", "Cultural activities", "Insurance"],
      icon: Users,
      color: "purple"
    },
    {
      title: "International Programs",
      description: "Special charges for international students",
      features: ["Visa processing", "International fees", "Exchange programs", "Global mobility"],
      icon: Globe,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "99.5% Collection Rate",
      description: "High fee collection efficiency with automated reminders and tracking",
      icon: Target,
      metric: "99.5%"
    },
    {
      title: "75% Time Reduction",
      description: "Automated financial processes reducing administrative overhead",
      icon: Clock,
      metric: "75%"
    },
    {
      title: "Financial Accuracy",
      description: "Precise financial calculations and error-free processing",
      icon: Shield,
      metric: "99.9%"
    },
    {
      title: "Student Satisfaction",
      description: "High satisfaction with transparent and flexible fee management",
      icon: Award,
      metric: "4.7/5"
    }
  ]

  const useCases = [
    {
      title: "University of Mumbai",
      challenge: "Managing complex fee structures for 300,000+ students across 700+ affiliated colleges with diverse programs and scholarship schemes",
      solution: "Implemented comprehensive fee management system with multi-tier structures, automated scholarship processing, and real-time financial analytics",
      results: [
        "Streamlined fee management for 300K+ students",
        "Improved fee collection efficiency by 85%",
        "Automated scholarship processing for 50K+ recipients",
        "Reduced financial processing time by 70%"
      ]
    },
    {
      title: "Anna University",
      challenge: "Coordinating fee collection across 550+ engineering colleges with varying fee structures and government scholarship integration",
      solution: "Deployed unified fee management platform with college-specific configurations, government portal integration, and centralized reporting",
      results: [
        "Unified fee management across 550+ colleges",
        "Seamless government scholarship integration",
        "Improved financial transparency by 90%",
        "Enhanced compliance and audit readiness"
      ]
    },
    {
      title: "Jawaharlal Nehru University",
      challenge: "Managing international student fee structures with multiple currencies and complex financial aid programs",
      solution: "Implemented advanced fee management with multi-currency support, international payment gateways, and comprehensive financial aid tracking",
      results: [
        "Streamlined international fee management",
        "Improved payment processing efficiency by 80%",
        "Enhanced financial aid program effectiveness",
        "Reduced payment-related queries by 60%"
      ]
    }
  ]

  const integrations = [
    { name: "Payment Gateways", description: "Multiple payment gateway integration for secure transactions" },
    { name: "Banking Systems", description: "Direct integration with banking systems for reconciliation" },
    { name: "Government Portals", description: "NSP and state scholarship portal integration" },
    { name: "Accounting Software", description: "ERP and accounting system integration for financial management" },
    { name: "Student Information Systems", description: "Seamless integration with student records and academic data" },
    { name: "Communication Platforms", description: "Automated notifications and payment reminders" },
    { name: "Analytics Platforms", description: "Advanced financial analytics and business intelligence" },
    { name: "Compliance Systems", description: "Regulatory reporting and audit management integration" }
  ]

  const financialFeatures = [
    "Multi-tier fee structures with flexible configuration",
    "Comprehensive scholarship and financial aid management",
    "Secure multi-gateway payment processing",
    "Real-time financial analytics and reporting",
    "Student financial services and counseling",
    "Complete compliance and audit management",
    "International payment and currency support",
    "Automated financial workflows and approvals"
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
              University Fee & Financial
              <span className="block text-green-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your university's financial operations with comprehensive fee management, automated scholarship processing, 
              and advanced analytics. Achieve 99.5% collection rate with 75% time reduction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                <Link href="/demo/university-management" className="flex items-center">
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
                <span>Secure & Compliant</span>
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
              Everything you need for comprehensive university financial operations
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

      {/* Financial Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Advanced Financial Features
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive financial management capabilities for modern university operations
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {financialFeatures.map((feature, index) => (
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
                  <h4 className="font-semibold text-gray-900 mb-2">Financial Excellence Metrics</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Brain className="h-12 w-12 text-green-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Collection Rate:</span>
                        <span className="font-semibold text-green-600">99.5%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Time Reduction:</span>
                        <span className="font-semibold text-blue-600">75%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Accuracy Rate:</span>
                        <span className="font-semibold text-purple-600">99.9%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Satisfaction:</span>
                        <span className="font-semibold text-orange-600">4.7/5</span>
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
              Complete support for all types of university fees and charges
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
              Quantifiable improvements in financial efficiency and transparency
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
              Success Stories from Major Universities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading universities have transformed their financial management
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
            Transform Your University Finances
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have revolutionized their financial management with comprehensive fee processing and analytics
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/university-management">Start Free 30-Day Trial</Link>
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
