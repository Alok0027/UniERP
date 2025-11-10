'use client'

import { useState } from 'react'
import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  GraduationCap, Phone, Mail, MapPin, Clock, 
  Send, MessageSquare, HeadphonesIcon, Globe, 
  ArrowRight, CheckCircle, Users, Building
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'
import { FAQAccordion } from '../../components/faq-accordion'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    school: '',
    message: '',
    inquiry: 'general'
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Speak directly with our support team',
      contact: '+91-9876543210',
      availability: 'Mon-Fri, 9 AM - 6 PM IST',
      action: 'Call Now'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us your queries via email',
      contact: 'support@unierp.com',
      availability: '24/7 Response within 2 hours',
      action: 'Send Email'
    },
    {
      icon: MessageSquare,
      title: 'Live Chat',
      description: 'Chat with our support representatives',
      contact: 'Available on website',
      availability: 'Mon-Fri, 9 AM - 9 PM IST',
      action: 'Start Chat'
    },
    {
      icon: HeadphonesIcon,
      title: 'Technical Support',
      description: 'Get help with technical issues',
      contact: 'tech@unierp.com',
      availability: '24/7 Emergency Support',
      action: 'Get Help'
    }
  ]

  const officeLocations = [
    {
      city: 'New Delhi',
      address: 'A-123, Sector 63, Noida, Uttar Pradesh 201301',
      phone: '+91-11-4567-8901',
      email: 'delhi@unierp.com',
      type: 'Head Office'
    },
    {
      city: 'Mumbai',
      address: 'Office 456, Andheri East, Mumbai, Maharashtra 400069',
      phone: '+91-22-9876-5432',
      email: 'mumbai@unierp.com',
      type: 'Regional Office'
    },
    {
      city: 'Bangalore',
      address: 'Tech Park, Electronic City, Bangalore, Karnataka 560100',
      phone: '+91-80-1234-5678',
      email: 'bangalore@unierp.com',
      type: 'Tech Center'
    },
    {
      city: 'Chennai',
      address: 'IT Corridor, OMR, Chennai, Tamil Nadu 600096',
      phone: '+91-44-8765-4321',
      email: 'chennai@unierp.com',
      type: 'Support Center'
    }
  ]

  const supportStats = [
    { icon: Clock, number: '< 2 hrs', label: 'Average Response Time' },
    { icon: Users, number: '24/7', label: 'Support Availability' },
    { icon: CheckCircle, number: '99.5%', label: 'Issue Resolution Rate' },
    { icon: Building, number: '4', label: 'Office Locations' }
  ]

  const inquiryTypes = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'demo', label: 'Request Demo' },
    { value: 'pricing', label: 'Pricing Information' },
    { value: 'support', label: 'Technical Support' },
    { value: 'partnership', label: 'Partnership Opportunity' },
    { value: 'feedback', label: 'Feedback & Suggestions' }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-green-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Get in Touch with UniERP®
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Have questions about our school management system? Need support or want to schedule a demo? 
            We're here to help you transform your educational institution.
          </p>

          {/* Support Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {supportStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-green-600" />
                </div>
                <div className="text-3xl font-medium text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Multiple Ways to Reach Us</h2>
            <p className="text-lg text-gray-600">
              Choose the most convenient way to connect with our team
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <Card key={index} className="bg-white border border-gray-200 hover:shadow-lg transition-shadow text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <method.icon className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 mb-3">{method.title}</h3>
                  <p className="text-gray-600 mb-4">{method.description}</p>
                  <div className="text-lg font-semibold text-gray-900 mb-2">{method.contact}</div>
                  <div className="text-sm text-gray-500 mb-6">{method.availability}</div>
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    {method.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">Send Us a Message</h2>
              
              <Card className="bg-white border border-gray-200">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-normal text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-normal text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Enter your email"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-normal text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Enter your phone number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-normal text-gray-700 mb-2">
                          School/Institution
                        </label>
                        <input
                          type="text"
                          name="school"
                          value={formData.school}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Enter school name"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-normal text-gray-700 mb-2">
                        Inquiry Type
                      </label>
                      <select
                        name="inquiry"
                        value={formData.inquiry}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        {inquiryTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-normal text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Tell us about your requirements or questions..."
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-3">
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Office Information */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">Our Office Locations</h2>
              
              <div className="space-y-6">
                {officeLocations.map((office, index) => (
                  <Card key={index} className="bg-white border border-gray-200">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-medium text-gray-900 mb-1">{office.city}</h3>
                          <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">
                            {office.type}
                          </span>
                        </div>
                        <MapPin className="h-6 w-6 text-green-600" />
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-start">
                          <MapPin className="h-5 w-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{office.address}</span>
                        </div>
                        <div className="flex items-center">
                          <Phone className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{office.phone}</span>
                        </div>
                        <div className="flex items-center">
                          <Mail className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{office.email}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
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
              Quick answers to common questions
            </p>
          </div>
          
          <FAQAccordion
            items={[
              {
                question: 'How quickly do you respond to inquiries?',
                answer:
                  'We respond to all inquiries within 2 hours during business hours and within 24 hours on weekends.'
              },
              {
                question: 'Do you offer free demos?',
                answer:
                  'Yes! We provide free personalized demos to show you how UniERP can benefit your institution.'
              },
              {
                question: 'What support do you provide after implementation?',
                answer:
                  'We offer 24/7 technical support, training sessions, and regular system updates to ensure smooth operations.'
              },
              {
                question: 'Can I schedule a visit to your office?',
                answer:
                  'Absolutely! Contact us to schedule a visit to any of our office locations for an in-person consultation.'
              }
            ]}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-green-100">
            Let's discuss how UniERP® can transform your educational institution's operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Schedule Free Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 rounded-lg font-semibold">
              Call Us Now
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
                <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Always here to help you succeed with comprehensive school management solutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Contact Methods</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Phone Support</li>
                <li>Email Support</li>
                <li>Live Chat</li>
                <li>Technical Support</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Office Locations</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>New Delhi (Head Office)</li>
                <li>Mumbai (Regional)</li>
                <li>Bangalore (Tech Center)</li>
                <li>Chennai (Support)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>24/7 Availability</li>
                <li>&lt; 2 hrs Response</li>
                <li>99.5% Resolution Rate</li>
                <li>Free Training</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
