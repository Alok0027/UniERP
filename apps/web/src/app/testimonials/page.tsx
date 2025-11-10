'use client'

import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  GraduationCap, Star, Quote, Users, Building, 
  ArrowRight, Play, CheckCircle, Award, Heart
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'

export default function TestimonialsPage() {
  const testimonialStats = [
    { icon: Star, number: '4.9/5', label: 'Average Rating' },
    { icon: Users, number: '1000+', label: 'Happy Reviews' },
    { icon: Building, number: '500+', label: 'Satisfied Schools' },
    { icon: Heart, number: '98%', label: 'Would Recommend' }
  ]

  const featuredTestimonials = [
    {
      name: 'Dr. Priya Sharma',
      position: 'Principal',
      school: 'Delhi Public School, Gurgaon',
      image: 'PS',
      rating: 5,
      testimonial: 'UniERP has completely transformed our school operations. The automated fee management system alone has saved us 15 hours per week. Our parents love the real-time updates and transparency.',
      highlight: 'Saved 15 hours per week',
      category: 'Principal'
    },
    {
      name: 'Rajesh Kumar',
      position: 'Administrator',
      school: 'St. Mary\'s Convent School, Mumbai',
      image: 'RK',
      rating: 5,
      testimonial: 'The attendance tracking and parent communication features are outstanding. We\'ve seen a 40% improvement in parent engagement since implementing UniERP.',
      highlight: '40% improvement in engagement',
      category: 'Administrator'
    },
    {
      name: 'Mrs. Anita Gupta',
      position: 'Parent',
      school: 'Modern Public School, Bangalore',
      image: 'AG',
      rating: 5,
      testimonial: 'As a parent, I love how I can track my child\'s progress, fees, and attendance in real-time. The app is user-friendly and keeps me connected with the school.',
      highlight: 'Real-time tracking',
      category: 'Parent'
    },
    {
      name: 'Prof. Vikram Singh',
      position: 'Academic Director',
      school: 'Ryan International School, Delhi',
      image: 'VS',
      rating: 5,
      testimonial: 'The comprehensive reporting and analytics help us make data-driven decisions. Student performance tracking has never been this detailed and insightful.',
      highlight: 'Data-driven decisions',
      category: 'Academic'
    }
  ]

  const videoTestimonials = [
    {
      name: 'Dr. Meera Joshi',
      school: 'Kendriya Vidyalaya, Pune',
      thumbnail: 'MJ',
      duration: '2:45',
      title: 'How UniERP Transformed Our School Management'
    },
    {
      name: 'Mr. Suresh Patel',
      school: 'DAV Public School, Ahmedabad',
      thumbnail: 'SP',
      duration: '3:20',
      title: 'Complete Digital Transformation Journey'
    },
    {
      name: 'Mrs. Kavita Reddy',
      school: 'Narayana Schools, Hyderabad',
      thumbnail: 'KR',
      duration: '2:15',
      title: 'Parent Satisfaction & Communication Excellence'
    }
  ]

  const categoryTestimonials = {
    principals: [
      {
        name: 'Dr. Amit Verma',
        school: 'Lotus Valley International School',
        quote: 'UniERP\'s comprehensive dashboard gives me complete visibility into all school operations.',
        rating: 5
      },
      {
        name: 'Mrs. Sunita Rao',
        school: 'The Heritage School',
        quote: 'The ROI on UniERP was evident within the first month of implementation.',
        rating: 5
      }
    ],
    teachers: [
      {
        name: 'Mr. Ravi Krishnan',
        school: 'Bharatiya Vidya Bhavan',
        quote: 'Attendance marking and grade management has become so much easier and faster.',
        rating: 5
      },
      {
        name: 'Ms. Pooja Agarwal',
        school: 'Cambridge School',
        quote: 'The parent communication features help me stay connected with families effortlessly.',
        rating: 5
      }
    ],
    parents: [
      {
        name: 'Mr. Deepak Malhotra',
        school: 'Parent at DPS Noida',
        quote: 'I can track everything about my child\'s education from anywhere. It\'s fantastic!',
        rating: 5
      },
      {
        name: 'Mrs. Priyanka Shah',
        school: 'Parent at Jamnabai Narsee School',
        quote: 'The transparency in fee management and real-time updates are game-changers.',
        rating: 5
      }
    ]
  }

  const successMetrics = [
    {
      metric: '95%',
      description: 'Reduction in Administrative Work',
      icon: CheckCircle
    },
    {
      metric: '80%',
      description: 'Faster Fee Collection',
      icon: CheckCircle
    },
    {
      metric: '90%',
      description: 'Improved Parent Satisfaction',
      icon: CheckCircle
    },
    {
      metric: '75%',
      description: 'Time Savings in Operations',
      icon: CheckCircle
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-purple-50 via-white to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            What Our Clients Say About UniERP®
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Discover how educational institutions across India have transformed their operations 
            and achieved remarkable results with our comprehensive school management system.
          </p>

          {/* Testimonial Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {testimonialStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-purple-600" />
                </div>
                <div className="text-3xl font-medium text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Featured Success Stories</h2>
            <p className="text-lg text-gray-600">
              Real experiences from our valued clients
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredTestimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4">
                        <span className="text-white font-medium text-lg">{testimonial.image}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{testimonial.name}</h3>
                        <p className="text-gray-600">{testimonial.position}</p>
                        <p className="text-sm text-gray-500">{testimonial.school}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <div className="relative mb-4">
                    <Quote className="h-8 w-8 text-purple-200 absolute -top-2 -left-2" />
                    <blockquote className="text-gray-700 leading-relaxed pl-6">
                      {testimonial.testimonial}
                    </blockquote>
                  </div>
                  
                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="text-sm font-normal text-purple-600 mb-1">Key Achievement:</div>
                    <div className="text-sm text-purple-800 font-semibold">{testimonial.highlight}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Video Testimonials</h2>
            <p className="text-lg text-gray-600">
              Watch our clients share their transformation stories
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {videoTestimonials.map((video, index) => (
              <Card key={index} className="bg-white border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="relative">
                  <div className="w-full h-48 bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium text-2xl">{video.thumbnail}</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center group-hover:bg-opacity-50 transition-all">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <Play className="h-8 w-8 text-purple-600 ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white text-sm px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{video.title}</h3>
                  <p className="text-gray-600 mb-1">{video.name}</p>
                  <p className="text-sm text-gray-500">{video.school}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Category-wise Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Testimonials by Role</h2>
            <p className="text-lg text-gray-600">
              Feedback from different stakeholders in the education ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Principals */}
            <div>
              <h3 className="text-xl font-medium text-gray-900 mb-6 text-center">Principals & Directors</h3>
              <div className="space-y-6">
                {categoryTestimonials.principals.map((testimonial, index) => (
                  <Card key={index} className="bg-blue-50 border border-blue-200">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <blockquote className="text-gray-700 mb-4 italic">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="text-sm">
                        <div className="font-semibold text-gray-900">{testimonial.name}</div>
                        <div className="text-gray-600">{testimonial.school}</div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Teachers */}
            <div>
              <h3 className="text-xl font-medium text-gray-900 mb-6 text-center">Teachers & Faculty</h3>
              <div className="space-y-6">
                {categoryTestimonials.teachers.map((testimonial, index) => (
                  <Card key={index} className="bg-green-50 border border-green-200">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <blockquote className="text-gray-700 mb-4 italic">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="text-sm">
                        <div className="font-semibold text-gray-900">{testimonial.name}</div>
                        <div className="text-gray-600">{testimonial.school}</div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Parents */}
            <div>
              <h3 className="text-xl font-medium text-gray-900 mb-6 text-center">Parents & Students</h3>
              <div className="space-y-6">
                {categoryTestimonials.parents.map((testimonial, index) => (
                  <Card key={index} className="bg-purple-50 border border-purple-200">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <blockquote className="text-gray-700 mb-4 italic">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="text-sm">
                        <div className="font-semibold text-gray-900">{testimonial.name}</div>
                        <div className="text-gray-600">{testimonial.school}</div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium mb-4">Proven Results Across All Clients</h2>
            <p className="text-xl text-purple-100">
              Consistent improvements achieved by our educational partners
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {successMetrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <metric.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl font-medium mb-2">{metric.metric}</div>
                <div className="text-purple-100">{metric.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium text-gray-900 mb-8">Awards & Recognition</h2>
          
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {[
              'Best School ERP 2023',
              'Customer Choice Award',
              'Innovation Excellence',
              'Top Rated Software'
            ].map((award, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Award className="h-8 w-8 text-yellow-600" />
                </div>
                <div className="text-sm font-normal text-gray-900">{award}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Join Our Success Stories?</h2>
          <p className="text-xl mb-8 text-purple-100">
            Experience the transformation that hundreds of schools have already achieved with UniERP®.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Start Your Success Story
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3 rounded-lg font-semibold">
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
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Trusted by thousands of educators, parents, and students across India.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Testimonial Categories</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Principals & Directors</li>
                <li>Teachers & Faculty</li>
                <li>Parents & Students</li>
                <li>Administrators</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Success Metrics</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>4.9/5 Average Rating</li>
                <li>1000+ Happy Reviews</li>
                <li>98% Would Recommend</li>
                <li>500+ Satisfied Schools</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Recognition</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Best School ERP 2023</li>
                <li>Customer Choice Award</li>
                <li>Innovation Excellence</li>
                <li>Top Rated Software</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
