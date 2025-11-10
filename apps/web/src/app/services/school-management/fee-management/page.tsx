import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  CreditCard, 
  ArrowRight, 
  CheckCircle,
  Smartphone,
  Shield,
  BarChart3,
  Clock,
  Users,
  Award,
  Target,
  Bell,
  Calculator,
  Download,
  Upload,
  Star,
  TrendingUp,
  Zap,
  Play,
  Phone,
  DollarSign,
  Calendar,
  FileText
} from 'lucide-react'

export default function FeeManagementPage() {
  const features = [
    {
      icon: Smartphone,
      title: "Multi-Gateway Payment Processing",
      description: "Accept payments through UPI, cards, net banking, and digital wallets with instant confirmation",
      details: [
        "Razorpay, PayU, Paytm, and PhonePe integration",
        "UPI payments with QR code generation",
        "Credit/Debit card processing with EMI options",
        "Net banking for all major Indian banks",
        "Digital wallet support (Paytm, Google Pay, Amazon Pay)",
        "International payment gateway for NRI students"
      ]
    },
    {
      icon: Calculator,
      title: "Flexible Fee Structure Management",
      description: "Create complex fee structures with multiple categories, discounts, and installment plans",
      details: [
        "Multi-tier fee structures by class and category",
        "Scholarship and discount management system",
        "Installment plans with customizable schedules",
        "Late fee calculation with grace periods",
        "Sibling discounts and family packages",
        "Fee revision and bulk update capabilities"
      ]
    },
    {
      icon: Bell,
      title: "Automated Reminders & Notifications",
      description: "Smart reminder system with SMS, email, and WhatsApp notifications for due payments",
      details: [
        "Automated SMS and email reminders",
        "WhatsApp integration for instant notifications",
        "Customizable reminder schedules and templates",
        "Parent mobile app push notifications",
        "Overdue payment escalation system",
        "Multi-language notification support"
      ]
    },
    {
      icon: FileText,
      title: "Receipt & Invoice Management",
      description: "Automated receipt generation with digital signatures and tax compliance",
      details: [
        "Instant digital receipt generation",
        "GST-compliant invoice formatting",
        "Bulk receipt printing and email distribution",
        "Receipt customization with school branding",
        "Digital signature and authentication",
        "Receipt archival and retrieval system"
      ]
    },
    {
      icon: BarChart3,
      title: "Financial Analytics & Reporting",
      description: "Comprehensive financial insights with real-time dashboards and detailed reports",
      details: [
        "Real-time fee collection dashboard",
        "Outstanding dues tracking and analysis",
        "Payment trend analysis and forecasting",
        "Class-wise and category-wise collection reports",
        "Defaulter identification and follow-up reports",
        "Financial year-end reconciliation reports"
      ]
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Bank-grade security with PCI DSS compliance and comprehensive audit trails",
      details: [
        "PCI DSS compliant payment processing",
        "End-to-end encryption for all transactions",
        "Comprehensive audit logs and monitoring",
        "Role-based access control for financial data",
        "Automated backup and disaster recovery",
        "Regulatory compliance (RBI, SEBI guidelines)"
      ]
    }
  ]

  const benefits = [
    {
      title: "95% Collection Rate",
      description: "Automated reminders and multiple payment options increase collection efficiency",
      icon: Target,
      metric: "95%"
    },
    {
      title: "80% Time Savings",
      description: "Reduce manual fee processing and administrative workload significantly",
      icon: Clock,
      metric: "80%"
    },
    {
      title: "Real-time Tracking",
      description: "Instant payment confirmation and real-time financial dashboard updates",
      icon: TrendingUp,
      metric: "Instant"
    },
    {
      title: "Zero Errors",
      description: "Eliminate calculation errors and manual reconciliation mistakes",
      icon: Award,
      metric: "100%"
    }
  ]

  const paymentMethods = [
    {
      title: "UPI Payments",
      description: "Instant payments with QR codes and UPI IDs",
      features: ["QR code generation", "UPI ID payments", "Instant confirmation", "Low transaction fees"],
      icon: Smartphone
    },
    {
      title: "Card Payments",
      description: "Credit and debit cards with EMI options",
      features: ["All major cards accepted", "EMI facility available", "Secure 3D authentication", "International cards"],
      icon: CreditCard
    },
    {
      title: "Net Banking",
      description: "Direct bank transfers from all major banks",
      features: ["50+ banks supported", "Secure bank gateway", "Instant confirmation", "No additional charges"],
      icon: Shield
    },
    {
      title: "Digital Wallets",
      description: "Popular wallet integrations for convenience",
      features: ["Paytm, Google Pay", "Amazon Pay, PhonePe", "Wallet balance usage", "Cashback offers"],
      icon: DollarSign
    }
  ]

  const useCases = [
    {
      title: "Ryan International Schools",
      challenge: "Managing fee collection for 100+ branches with diverse fee structures across India",
      solution: "Implemented unified fee management system with branch-specific customizations",
      results: [
        "Increased collection rate from 78% to 96%",
        "Reduced fee processing time by 85%",
        "Eliminated manual reconciliation errors",
        "Improved parent satisfaction by 40%"
      ]
    },
    {
      title: "DAV Public School Network",
      challenge: "Streamlining fee collection for 700+ schools with varying local requirements",
      solution: "Deployed scalable fee management with regional payment gateway preferences",
      results: [
        "Standardized fee collection across all schools",
        "Reduced outstanding dues by 60%",
        "Automated 90% of fee-related communications",
        "Saved ₹2 crores annually in administrative costs"
      ]
    },
    {
      title: "Kendriya Vidyalaya Sangathan",
      challenge: "Managing government fee structures with transparency and audit requirements",
      solution: "Custom fee management with government compliance and audit trail features",
      results: [
        "100% transparency in fee collection",
        "Reduced audit preparation time by 70%",
        "Eliminated fee collection discrepancies",
        "Improved financial reporting accuracy"
      ]
    }
  ]

  const integrations = [
    { name: "Razorpay", description: "Leading payment gateway with comprehensive features" },
    { name: "PayU", description: "Secure payment processing with multiple options" },
    { name: "Paytm", description: "Popular digital wallet and payment solution" },
    { name: "WhatsApp Business", description: "Direct fee reminders and payment links" },
    { name: "SMS Gateways", description: "Bulk SMS for payment reminders and confirmations" },
    { name: "Accounting Software", description: "Integration with Tally, QuickBooks, and SAP" },
    { name: "Banking APIs", description: "Direct bank integration for reconciliation" },
    { name: "GST Portal", description: "Automated GST filing and compliance" }
  ]

  const pricing = [
    {
      name: "Starter",
      price: "₹1.5",
      period: "/student/month",
      description: "Perfect for small schools (up to 300 students)",
      features: [
        "Basic payment gateway integration",
        "Simple fee structure management",
        "Email and SMS reminders",
        "Basic reporting dashboard",
        "Receipt generation"
      ]
    },
    {
      name: "Professional",
      price: "₹3",
      period: "/student/month",
      description: "Ideal for medium schools (300-1500 students)",
      features: [
        "Multiple payment gateway options",
        "Advanced fee structure management",
        "WhatsApp integration",
        "Comprehensive analytics",
        "Installment plan management",
        "Parent mobile app"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "₹5",
      period: "/student/month",
      description: "For large schools and chains (1500+ students)",
      features: [
        "Custom payment gateway integration",
        "Multi-branch fee management",
        "Advanced analytics and forecasting",
        "Accounting software integration",
        "Dedicated account manager",
        "Custom training and support"
      ]
    }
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
              Fee Management
              <span className="block text-green-600">System</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your fee collection with automated payments, smart reminders, and comprehensive analytics. 
              Increase collection rates to 95% while reducing administrative workload by 80%.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                <Link href="/demo/school-management" className="flex items-center">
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
                <span>PCI DSS Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                <span>RBI Approved</span>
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
              Complete Fee Management Solution
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From payment processing to financial analytics - everything you need for efficient fee management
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

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Proven Financial Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Measurable improvements in fee collection efficiency and financial management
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

      {/* Payment Methods Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Multiple Payment Options
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Accept payments through all popular methods preferred by Indian parents
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {paymentMethods.map((method, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4 mx-auto">
                  <method.icon className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{method.title}</h3>
                <p className="text-gray-600 mb-4">{method.description}</p>
                <ul className="space-y-2">
                  {method.features.map((feature, idx) => (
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

      {/* Use Cases Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Leading Schools
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how major school networks have transformed their fee collection processes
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
              Seamless Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with popular payment gateways and financial systems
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

      {/* Pricing Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your school's size and requirements
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, index) => (
              <div key={index} className={`rounded-xl p-8 ${plan.popular ? 'bg-green-50 border-2 border-green-500 relative' : 'bg-white'}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-normal">Most Popular</span>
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
                <Button className={`w-full ${plan.popular ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-gray-600 hover:bg-gray-700 text-white'}`}>
                  <Link href="/demo/school-management">Get Started</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-green-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Ready to Streamline Your Fee Collection?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join over 1,000 schools that have improved their fee collection rates and reduced administrative workload
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-management">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-green-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Call Sales: +91-9876543210
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
