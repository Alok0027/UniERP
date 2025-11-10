'use client'

import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  GraduationCap, Users, Building, MapPin, Star, 
  CheckCircle, ArrowRight, Globe, Award, TrendingUp
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'

export default function ClientsPage() {
  const clientStats = [
    { icon: Building, number: '500+', label: 'Schools & Colleges' },
    { icon: Users, number: '2M+', label: 'Students Managed' },
    { icon: Globe, number: '25+', label: 'States Covered' },
    { icon: Star, number: '4.9/5', label: 'Client Satisfaction' }
  ]

  const featuredClients = [
    {
      name: 'Delhi Public School',
      location: 'New Delhi',
      students: '5,000+',
      type: 'K-12 School',
      testimonial: 'UniERP has transformed our school management completely. The efficiency gains are remarkable.',
      logo: 'DPS'
    },
    {
      name: 'Kendriya Vidyalaya',
      location: 'Mumbai',
      students: '3,500+',
      type: 'Central School',
      testimonial: 'Best investment we made for our school. Parents love the transparency and real-time updates.',
      logo: 'KV'
    },
    {
      name: 'DAV Public School',
      location: 'Bangalore',
      students: '4,200+',
      type: 'Private School',
      testimonial: 'The automated fee management and attendance tracking has saved us countless hours.',
      logo: 'DAV'
    },
    {
      name: 'Ryan International',
      location: 'Pune',
      students: '6,000+',
      type: 'International School',
      testimonial: 'UniERP\'s comprehensive features make it the perfect solution for large educational institutions.',
      logo: 'RIS'
    }
  ]

  const clientCategories = [
    {
      category: 'K-12 Schools',
      count: '350+',
      description: 'Primary and secondary schools across India',
      features: ['Student Management', 'Fee Collection', 'Attendance Tracking', 'Parent Communication']
    },
    {
      category: 'Colleges & Universities',
      count: '120+',
      description: 'Higher education institutions',
      features: ['Course Management', 'Examination System', 'Hostel Management', 'Library Management']
    },
    {
      category: 'Coaching Institutes',
      count: '80+',
      description: 'Competitive exam preparation centers',
      features: ['Batch Management', 'Test Series', 'Performance Analytics', 'Fee Management']
    }
  ]

  const successStories = [
    {
      school: 'St. Mary\'s Convent School',
      challenge: 'Manual fee collection and attendance tracking',
      solution: 'Implemented UniERP\'s automated systems',
      result: '70% reduction in administrative work, 95% parent satisfaction',
      improvement: '70%'
    },
    {
      school: 'Modern Public School',
      challenge: 'Poor parent-school communication',
      solution: 'Deployed multi-channel communication system',
      result: '90% improvement in parent engagement, real-time updates',
      improvement: '90%'
    },
    {
      school: 'Sunshine Academy',
      challenge: 'Complex timetable and resource management',
      solution: 'Automated scheduling and resource allocation',
      result: '60% time savings, zero scheduling conflicts',
      improvement: '60%'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Trusted by Leading Educational Institutions Across India
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Join hundreds of schools and colleges that have transformed their operations with UniERP®. 
            From small schools to large universities, we power education management nationwide.
          </p>

          {/* Client Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {clientStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-3xl font-medium text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Clients */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Featured Clients</h2>
            <p className="text-lg text-gray-600">
              Meet some of our prestigious educational partners
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredClients.map((client, index) => (
              <Card key={index} className="bg-white border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center mb-4">
                        <span className="text-white font-medium text-lg">{client.logo}</span>
                      </div>
                      <h3 className="text-xl font-medium text-gray-900 mb-2">{client.name}</h3>
                      <div className="flex items-center text-gray-600 mb-1">
                        <MapPin className="h-4 w-4 mr-2" />
                        {client.location}
                      </div>
                      <div className="flex items-center text-gray-600 mb-1">
                        <Users className="h-4 w-4 mr-2" />
                        {client.students} Students
                      </div>
                      <div className="text-sm text-blue-600 font-normal">{client.type}</div>
                    </div>
                  </div>
                  
                  <blockquote className="text-gray-700 italic leading-relaxed">
                    "{client.testimonial}"
                  </blockquote>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Our Client Portfolio</h2>
            <p className="text-lg text-gray-600">
              Serving diverse educational institutions with tailored solutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {clientCategories.map((category, index) => (
              <Card key={index} className="bg-white border border-gray-200">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-medium text-blue-600 mb-2">{category.count}</div>
                  <h3 className="text-xl font-medium text-gray-900 mb-4">{category.category}</h3>
                  <p className="text-gray-600 mb-6">{category.description}</p>
                  
                  <div className="space-y-2">
                    {category.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Success Stories</h2>
            <p className="text-lg text-gray-600">
              Real transformations achieved by our clients
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <Card key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">{story.school}</h3>
                    <div className="flex items-center text-green-600 font-medium">
                      <TrendingUp className="h-5 w-5 mr-1" />
                      {story.improvement}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm font-normal text-red-600 mb-1">Challenge:</div>
                      <div className="text-sm text-gray-700">{story.challenge}</div>
                    </div>
                    
                    <div>
                      <div className="text-sm font-normal text-blue-600 mb-1">Solution:</div>
                      <div className="text-sm text-gray-700">{story.solution}</div>
                    </div>
                    
                    <div>
                      <div className="text-sm font-normal text-green-600 mb-1">Result:</div>
                      <div className="text-sm text-gray-700">{story.result}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Industry Recognition</h2>
            <p className="text-lg text-gray-600 mb-8">
              Trusted and recognized by leading educational bodies
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {[
              'Government of India Recognised',
              'Award Winning Software',
              'ISO 27001 Certified',
              'NASSCOM Member'
            ].map((recognition, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Award className="h-8 w-8 text-yellow-600" />
                </div>
                <div className="text-sm font-normal text-gray-900">{recognition}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Join Our Growing Family of Satisfied Clients</h2>
          <p className="text-xl mb-8 text-blue-100">
            Experience the transformation that hundreds of educational institutions have already achieved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Become Our Client
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold">
              View Case Studies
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
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Trusted by 500+ educational institutions across India for comprehensive school management.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Client Types</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>K-12 Schools</li>
                <li>Colleges & Universities</li>
                <li>Coaching Institutes</li>
                <li>International Schools</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Success Metrics</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>2M+ Students Managed</li>
                <li>25+ States Covered</li>
                <li>4.9/5 Client Satisfaction</li>
                <li>99.9% Uptime</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Recognition</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Government Recognised</li>
                <li>Award Winning</li>
                <li>ISO Certified</li>
                <li>Industry Leader</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
