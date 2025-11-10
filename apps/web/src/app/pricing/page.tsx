'use client'

import { useState } from 'react'
import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  Check, ArrowRight, GraduationCap, MessageSquare, 
  Users, CreditCard, UserCheck, FileText, Clock, 
  Bus, BarChart3, Building, Calendar, Shield, ChevronDown
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(true)
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  const pricingPlans = [
    {
      name: 'Basic',
      price: isYearly ? '0' : '0',
      originalPrice: null,
      period: isYearly ? '/ year (forever free)' : '/ month',
      monthlyNote: '₹0 / month',
      description: 'Perfect for small institutions or testing.',
      features: [
        'Student Management',
        'Fees Management', 
        'Attendance Management',
        'Progress Report',
        'Certificates'
      ],
      buttonText: 'Get Started Free',
      buttonStyle: 'bg-blue-600 hover:bg-blue-700 text-white',
      popular: false,
      border: 'border-gray-200'
    },
    {
      name: 'Standard',
      price: isYearly ? '15,000' : '1,250',
      originalPrice: isYearly ? '24,000' : '2,000',
      period: isYearly ? '/ year' : '/ month',
      monthlyNote: isYearly ? '1250 / month' : null,
      description: 'Ideal for growing institutions with enhanced needs.',
      features: [
        'Everything in Basic +',
        'Max Students: 200',
        'Users: Up to 2',
        'Transport Management',
        'Biometric Attendance'
      ],
      buttonText: 'Choose Standard',
      buttonStyle: 'bg-green-600 hover:bg-green-700 text-white',
      popular: true,
      border: 'border-green-500'
    },
    {
      name: 'Enterprise',
      price: isYearly ? '15' : '15',
      originalPrice: null,
      period: '/ per student',
      monthlyNote: '/ per month',
      description: 'Best for large institutions needing advanced features.',
      features: [
        'Everything in Standard +',
        'Online Fees Payment Gateway',
        'API & Integrations: WhatsApp, calendly, Tata tele IVR, Tally, Zoho, Salesforce',
        'Students: 200 and above',
        'GPS Tracking Integration'
      ],
      buttonText: 'Contact Sales',
      buttonStyle: 'bg-blue-600 hover:bg-blue-700 text-white',
      popular: false,
      border: 'border-gray-200'
    }
  ]

  const allFeatures = [
    { icon: Users, name: 'Student Management', basic: true, standard: true, enterprise: true },
    { icon: CreditCard, name: 'Fees Management', basic: true, standard: true, enterprise: true },
    { icon: UserCheck, name: 'Attendance Management', basic: true, standard: true, enterprise: true },
    { icon: FileText, name: 'Progress Report', basic: true, standard: true, enterprise: true },
    { icon: Shield, name: 'Certificates', basic: true, standard: true, enterprise: true },
    { icon: Bus, name: 'Transport Management', basic: false, standard: true, enterprise: true },
    { icon: Clock, name: 'Biometric Attendance', basic: false, standard: true, enterprise: true },
    { icon: CreditCard, name: 'Online Payment Gateway', basic: false, standard: false, enterprise: true },
    { icon: BarChart3, name: 'Advanced Analytics', basic: false, standard: false, enterprise: true },
    { icon: MessageSquare, name: 'WhatsApp Integration', basic: false, standard: false, enterprise: true },
    { icon: Calendar, name: 'Calendar Integration', basic: false, standard: false, enterprise: true },
    { icon: Building, name: 'Multi-Campus Support', basic: false, standard: false, enterprise: true }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Affordable Pricing for the Best AI School ERP in India
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Our Pricing Plan
          </p>

          {/* Pricing Toggle */}
          <div className="flex items-center justify-center mb-12">
            <span className={`mr-3 ${!isYearly ? 'text-gray-900 font-normal' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isYearly ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isYearly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`ml-3 ${isYearly ? 'text-gray-900 font-normal' : 'text-gray-500'}`}>
              Yearly
            </span>
            {isYearly && (
              <span className="ml-2 text-sm text-green-600 font-normal">Save up to 20%</span>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.border} ${plan.popular ? 'ring-2 ring-green-500' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-normal">
                      Recommended
                    </div>
                  </div>
                )}
                
                <CardContent className="p-8">
                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-medium text-gray-900 mb-2">{plan.name}</h3>
                    
                    <div className="mb-4">
                      {plan.originalPrice && (
                        <div className="text-lg text-gray-500 line-through">
                          ₹{plan.originalPrice}
                        </div>
                      )}
                      <div className="flex items-baseline justify-center">
                        <span className="text-4xl font-medium text-gray-900">₹{plan.price}</span>
                        <span className="text-gray-600 ml-1">{plan.period}</span>
                      </div>
                      {plan.monthlyNote && (
                        <div className="text-sm text-gray-500 mt-1">{plan.monthlyNote}</div>
                      )}
                    </div>
                    
                    <p className="text-gray-600 text-sm">{plan.description}</p>
                  </div>

                  {/* Features List */}
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                    
                    {index < 2 && (
                      <button className="text-blue-600 text-sm font-normal hover:text-blue-700">
                        View more
                      </button>
                    )}
                    
                    {index === 2 && (
                      <button className="text-blue-600 text-sm font-normal hover:text-blue-700">
                        View more
                      </button>
                    )}
                  </div>

                  {/* CTA Button */}
                  <Button className={`w-full ${plan.buttonStyle}`}>
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Integrations */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <button className="text-blue-600 hover:text-blue-700 font-normal">
            See optional integrations charges →
          </button>
        </div>
      </section>

      {/* Custom Plan Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium text-gray-900 mb-4">Need a custom plan?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            We understand that every institution has unique requirements. Contact our sales team for a 
            customized solution that fits your specific needs.
          </p>
          
          <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold">
            <MessageSquare className="mr-2 h-5 w-5" />
            Contact Sales
          </Button>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Compare All Features</h2>
            <p className="text-lg text-gray-600">
              See what's included in each plan
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-normal text-gray-900">Features</th>
                    <th className="px-6 py-4 text-center text-sm font-normal text-gray-900">Basic</th>
                    <th className="px-6 py-4 text-center text-sm font-normal text-gray-900">Standard</th>
                    <th className="px-6 py-4 text-center text-sm font-normal text-gray-900">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {allFeatures.map((feature, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">
                        <div className="flex items-center gap-3">
                          <feature.icon className="h-5 w-5 text-gray-600" />
                          {feature.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {feature.basic ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {feature.standard ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {feature.enterprise ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">
              Common questions about our pricing and plans
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: "Is there a free trial available?",
                answer: "Yes! Our Basic plan is forever free and perfect for small institutions to get started. You can also request a demo of our Standard and Enterprise plans."
              },
              {
                question: "Can I upgrade or downgrade my plan anytime?",
                answer: "Absolutely! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle, and we'll prorate any differences."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards, debit cards, UPI, net banking, and bank transfers. For Enterprise plans, we also offer invoice-based billing."
              },
              {
                question: "Is there a setup fee?",
                answer: "No setup fees for Basic and Standard plans. For Enterprise plans, setup and onboarding support is included in the annual subscription."
              },
              {
                question: "Do you offer discounts for multiple years?",
                answer: "Yes! Annual plans come with up to 20% savings compared to monthly billing. We also offer special discounts for multi-year commitments."
              },
              {
                question: "What kind of support is included?",
                answer: "All plans include email support. Standard and Enterprise plans get priority support with phone and chat options. Enterprise customers get dedicated account management."
              }
            ].map((faq, index) => (
              <Card key={index} className="bg-white border border-gray-200 overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                    <ChevronDown 
                      className={`h-5 w-5 text-gray-500 transition-transform duration-300 ease-in-out flex-shrink-0 ${
                        openFAQ === index ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </div>
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Transform Your School Management?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of schools already using UniERP® to streamline their operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Affordable and comprehensive school management system for educational institutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Plans</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Basic (Free)</li>
                <li>Standard</li>
                <li>Enterprise</li>
                <li>Custom Solutions</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Student Management</li>
                <li>Fees Management</li>
                <li>Attendance Tracking</li>
                <li>Report Generation</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>24/7 Email Support</li>
                <li>Phone Support</li>
                <li>Live Chat</li>
                <li>Training & Onboarding</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
