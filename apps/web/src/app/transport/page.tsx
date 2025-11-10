'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  Bus, MapPin, Shield, Bell, Route, Users, 
  CheckCircle, Star, Building, ArrowRight, GraduationCap,
  Zap, Cloud, Monitor, BarChart3, Smartphone, Clock
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'
import { FAQAccordion } from '../../components/faq-accordion'

export default function TransportPage() {
  const whyChooseStats = [
    { icon: Star, number: '99.9%', label: 'GPS Accuracy' },
    { icon: Building, number: '180+', label: 'Schools Using' },
    { icon: Users, number: '50K+', label: 'Students Tracked Daily' }
  ]

  const featuresList = [
    {
      icon: MapPin,
      title: 'Real-Time GPS Tracking',
      description: 'Live location tracking of all school buses with precise GPS coordinates and route monitoring.'
    },
    {
      icon: Bell,
      title: 'Parent Notifications',
      description: 'Instant alerts to parents when the bus reaches pickup/drop points and estimated arrival times.'
    },
    {
      icon: Route,
      title: 'Route Optimization',
      description: 'Smart route planning to minimize travel time, fuel consumption, and ensure timely pickups.'
    },
    {
      icon: Shield,
      title: 'Safety Monitoring',
      description: 'Speed monitoring, geofencing alerts, and emergency buttons for enhanced student safety.'
    },
    {
      icon: Users,
      title: 'Student Attendance',
      description: 'Digital attendance tracking when students board and alight from buses with RFID/biometric systems.'
    }
  ]

  const benefitsForAll = [
    {
      title: 'Smart Transport Management',
      features: [
        {
          icon: Bus,
          title: 'Fleet Management',
          description: 'Monitor entire bus fleet, driver assignments, maintenance schedules, and fuel consumption in one dashboard.'
        },
        {
          icon: Clock,
          title: 'Time Optimization',
          description: 'Reduce waiting times with accurate ETAs and optimized routes for maximum efficiency.'
        }
      ]
    }
  ]

  const faqData = [
    {
      question: "How accurate is the GPS tracking?",
      answer: "Our GPS tracking system provides 99.9% accuracy with real-time location updates every 30 seconds, ensuring parents always know exactly where their child's bus is."
    },
    {
      question: "Do parents get notifications about bus arrivals?",
      answer: "Yes! Parents receive instant SMS, WhatsApp, and app notifications when the bus is approaching their stop, arrives at school, and during any delays or route changes."
    },
    {
      question: "Can we monitor driver behavior and speed?",
      answer: "Absolutely! The system monitors speed limits, harsh braking, rapid acceleration, and route deviations with instant alerts to administrators for any violations."
    },
    {
      question: "What happens in case of emergencies?",
      answer: "Each bus is equipped with emergency buttons that instantly alert school administrators, parents, and local authorities with precise location coordinates."
    },
    {
      question: "How is student attendance tracked on buses?",
      answer: "Students use RFID cards or biometric systems to check in/out of buses. Parents and schools receive real-time notifications about boarding and alighting."
    },
    {
      question: "Can we optimize routes automatically?",
      answer: "Yes, our AI-powered system analyzes traffic patterns, student locations, and time constraints to suggest optimal routes that save time and fuel."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-cyan-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Advanced Transport & GPS Tracking System
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-4xl mx-auto">
            A safe, transparent, and efficient school transport system with live GPS tracking for parents 
            and smart tools for admins. Ensure student safety with real-time monitoring and automated alerts.
          </p>
          
          <div className="border-t border-gray-300 w-full max-w-4xl mx-auto mb-12"></div>
        </div>
      </section>

      {/* Why Schools Need + Why Choose Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Side - Why Schools Need */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-6">Why Schools Need Smart Transport Management</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Student safety during transportation is a top priority for schools and parents. Traditional transport 
                management lacks visibility, real-time tracking, and emergency response capabilities. Smart transport 
                systems provide complete transparency, safety monitoring, and peace of mind for all stakeholders.
              </p>
            </div>

            {/* Right Side - Why Choose */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-medium text-gray-900 mb-6">Why choose UniERP® Transport</h3>
              <p className="text-gray-600 mb-6">
                Most comprehensive transport management solution for student safety.
              </p>
              
              <div className="grid grid-cols-3 gap-6 mb-6">
                {whyChooseStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="h-6 w-6 text-cyan-600 mr-2" />
                      <span className="text-2xl font-medium text-gray-900">{stat.number}</span>
                    </div>
                    <p className="text-xs text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              <Button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white">
                Book a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features with Flow Visualization */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Features List */}
            <div className="space-y-8">
              {featuresList.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - Transport Visualization */}
            <div className="relative">
              <div className="bg-gradient-to-br from-cyan-100 to-blue-100 rounded-3xl p-8 text-center">
                <div className="w-full h-80 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <Bus className="h-16 w-16 text-white" />
                    </div>
                    <p className="text-gray-600">GPS Transport Tracking</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-6 w-6 text-cyan-600" />
                    <div>
                      <div className="text-xs text-gray-500">Location</div>
                      <div className="font-medium text-cyan-600">Live</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 border">
                  <div className="flex items-center gap-2">
                    <Shield className="h-6 w-6 text-green-600" />
                    <div>
                      <div className="text-xs text-gray-500">Safety</div>
                      <div className="font-medium text-green-600">Secure</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-medium text-gray-900 mb-4">
              Benefits of Smart Transport Management Software for Schools, Parents & Students
            </h2>
            <div className="border-t border-gray-300 w-full max-w-4xl mx-auto mb-12"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* For Schools & Administrators */}
            <div className="text-center">
              <div className="w-12 h-12 bg-cyan-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-cyan-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Schools & Administrators</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-cyan-600" />
                    <h4 className="font-normal text-gray-900">Complete Fleet Visibility</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Monitor all buses, routes, drivers, and maintenance schedules from a centralized dashboard.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-cyan-600" />
                    <h4 className="font-normal text-gray-900">Enhanced Safety Compliance</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Ensure compliance with safety regulations through automated monitoring and reporting.</p>
                </div>
              </div>
            </div>

            {/* For Parents */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Parents</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">Real-Time Peace of Mind</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Track your child's bus in real-time and receive notifications about pickup and drop-off times.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <h4 className="font-normal text-gray-900">Instant Communication</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Get immediate alerts about delays, route changes, or any safety concerns via SMS and app notifications.</p>
                </div>
              </div>
            </div>

            {/* For Students */}
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">For Students</h3>
              
              <div className="space-y-6 text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-normal text-gray-900">Safe & Secure Travel</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Enhanced safety with GPS tracking, emergency buttons, and trained drivers following monitored routes.</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <h4 className="font-normal text-gray-900">Reliable Transportation</h4>
                  </div>
                  <p className="text-gray-600 text-sm">Consistent, punctual service with optimized routes and real-time tracking for dependable school transport.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Transport Management */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">Smart Transport Management</h2>
              
              <div className="space-y-6">
                {benefitsForAll[0].features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-5 w-5 text-cyan-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Mobile Mockup */}
            <div className="relative">
              <div className="bg-gradient-to-br from-cyan-100 to-blue-100 rounded-3xl p-8 text-center">
                <div className="w-64 h-96 bg-white rounded-3xl shadow-xl mx-auto flex items-center justify-center border-8 border-gray-800">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Smartphone className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-gray-600 text-sm">Parent Tracking App</p>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-cyan-200 rounded-lg flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-cyan-600" />
                </div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-blue-200 rounded-lg flex items-center justify-center">
                  <Bell className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Laptop Mockup */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-100 to-cyan-50 rounded-3xl p-8">
                {/* Laptop Frame */}
                <div className="relative">
                  <div className="w-full h-80 bg-gray-800 rounded-t-2xl p-4">
                    <div className="w-full h-full bg-white rounded-lg shadow-inner flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg mx-auto mb-4 flex items-center justify-center">
                          <Monitor className="h-8 w-8 text-white" />
                        </div>
                        <p className="text-gray-600 text-sm">Transport Management Dashboard</p>
                      </div>
                    </div>
                  </div>
                  {/* Laptop Base */}
                  <div className="w-full h-4 bg-gray-300 rounded-b-2xl"></div>
                  <div className="w-32 h-2 bg-gray-400 rounded-full mx-auto"></div>
                </div>
              </div>
            </div>

            {/* Right Side - How it Works */}
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">How Smart Transport Tracking Works</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-Time GPS Tracking</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Advanced GPS devices provide precise location data with 30-second updates for complete visibility.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Cloud className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Cloud-Based Monitoring</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">All tracking data is securely stored in the cloud with instant access from any device.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Analytics</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">Comprehensive reports on routes, fuel efficiency, driver performance, and safety metrics.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">
              Common questions about transport and GPS tracking management
            </p>
          </div>
          
          <FAQAccordion items={faqData} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Enhance Student Transport Safety?</h2>
          <p className="text-xl mb-8 text-cyan-100">
            Join hundreds of schools using UniERP® for safe, transparent, and efficient student transportation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-cyan-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-cyan-600 px-8 py-3 rounded-lg font-semibold">
              Book a Demo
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
                <div className="w-8 h-8 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Advanced transport and GPS tracking system for student safety and peace of mind.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Transport Features</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Real-Time GPS Tracking</li>
                <li>Parent Notifications</li>
                <li>Route Optimization</li>
                <li>Safety Monitoring</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Benefits</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Enhanced Safety</li>
                <li>Real-Time Visibility</li>
                <li>Automated Alerts</li>
                <li>Fleet Management</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>GPS Device Installation</li>
                <li>Driver Training</li>
                <li>24/7 Monitoring</li>
                <li>Technical Support</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
