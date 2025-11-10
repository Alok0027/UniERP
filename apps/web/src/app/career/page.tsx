'use client'

import { Button, Card, CardContent } from '@college-erp/ui'
import { 
  GraduationCap, Briefcase, MapPin, Clock, Users, 
  ArrowRight, Code, Palette, HeadphonesIcon, TrendingUp,
  Heart, Coffee, Zap, Award, Globe, CheckCircle
} from 'lucide-react'
import { ModernNavbar } from '../../components/modern-navbar'

export default function CareerPage() {
  const companyStats = [
    { icon: Users, number: '200+', label: 'Team Members' },
    { icon: Globe, number: '25+', label: 'Countries Served' },
    { icon: Award, number: '15+', label: 'Industry Awards' },
    { icon: TrendingUp, number: '5 Years', label: 'Market Leadership' }
  ]

  const openPositions = [
    {
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
      location: 'Bangalore',
      type: 'Full-time',
      experience: '3-5 years',
      skills: ['React', 'Node.js', 'TypeScript', 'MongoDB'],
      description: 'Build and maintain our core school management platform with modern technologies.',
      icon: Code
    },
    {
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'Mumbai',
      type: 'Full-time',
      experience: '2-4 years',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
      description: 'Design intuitive and beautiful interfaces for our educational software.',
      icon: Palette
    },
    {
      title: 'Customer Success Manager',
      department: 'Support',
      location: 'Delhi',
      type: 'Full-time',
      experience: '2-3 years',
      skills: ['Communication', 'Problem Solving', 'CRM', 'Training'],
      description: 'Help schools succeed with our platform and ensure customer satisfaction.',
      icon: HeadphonesIcon
    },
    {
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      experience: '3-6 years',
      skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
      description: 'Maintain and scale our cloud infrastructure to serve millions of users.',
      icon: Zap
    },
    {
      title: 'Business Development Executive',
      department: 'Sales',
      location: 'Chennai',
      type: 'Full-time',
      experience: '1-3 years',
      skills: ['Sales', 'Negotiation', 'Relationship Building', 'EdTech'],
      description: 'Drive growth by building relationships with educational institutions.',
      icon: TrendingUp
    },
    {
      title: 'Quality Assurance Engineer',
      department: 'Engineering',
      location: 'Pune',
      type: 'Full-time',
      experience: '2-4 years',
      skills: ['Testing', 'Automation', 'Selenium', 'API Testing'],
      description: 'Ensure our software meets the highest quality standards for schools.',
      icon: CheckCircle
    }
  ]

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance, mental health support, and wellness programs'
    },
    {
      icon: Coffee,
      title: 'Work-Life Balance',
      description: 'Flexible working hours, remote work options, and unlimited PTO policy'
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Learning stipend, conference attendance, and clear career progression paths'
    },
    {
      icon: Users,
      title: 'Great Culture',
      description: 'Inclusive environment, team events, and collaborative work atmosphere'
    }
  ]

  const workCulture = [
    {
      title: 'Innovation First',
      description: 'We encourage creative thinking and innovative solutions to educational challenges.',
      percentage: '95%'
    },
    {
      title: 'Learning & Growth',
      description: 'Continuous learning opportunities with access to courses, conferences, and mentorship.',
      percentage: '90%'
    },
    {
      title: 'Work-Life Balance',
      description: 'Flexible schedules and remote work options to maintain healthy work-life balance.',
      percentage: '88%'
    },
    {
      title: 'Impact & Purpose',
      description: 'Make a real difference in education by building tools that help millions of students.',
      percentage: '92%'
    }
  ]

  const hiringProcess = [
    {
      step: '1',
      title: 'Application Review',
      description: 'We review your application and resume within 48 hours',
      duration: '1-2 days'
    },
    {
      step: '2',
      title: 'Initial Screening',
      description: 'Phone or video call to discuss your background and interest',
      duration: '30 minutes'
    },
    {
      step: '3',
      title: 'Technical Assessment',
      description: 'Role-specific technical evaluation or case study',
      duration: '1-2 hours'
    },
    {
      step: '4',
      title: 'Final Interview',
      description: 'Meet with the team and leadership for cultural fit assessment',
      duration: '45 minutes'
    },
    {
      step: '5',
      title: 'Offer & Onboarding',
      description: 'Receive offer and start your journey with comprehensive onboarding',
      duration: '1 week'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Modern Navbar */}
      <ModernNavbar />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-orange-50 via-white to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-medium text-gray-900 mb-6 leading-tight">
            Join Our Mission to Transform Education
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Be part of a team that's revolutionizing how schools operate. Build innovative solutions 
            that impact millions of students, teachers, and parents across India.
          </p>

          {/* Company Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {companyStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-orange-600" />
                </div>
                <div className="text-3xl font-medium text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold">
            View Open Positions
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Current Openings</h2>
            <p className="text-lg text-gray-600">
              Join our growing team and help shape the future of education technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {openPositions.map((position, index) => (
              <Card key={index} className="bg-white border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                        <position.icon className="h-6 w-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-gray-900 mb-1">{position.title}</h3>
                        <p className="text-gray-600">{position.department}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      {position.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-2" />
                      {position.type} • {position.experience}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-6">{position.description}</p>
                  
                  <div className="mb-6">
                    <div className="text-sm font-normal text-gray-900 mb-2">Required Skills:</div>
                    <div className="flex flex-wrap gap-2">
                      {position.skills.map((skill, skillIndex) => (
                        <span key={skillIndex} className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                    Apply Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Why Work With Us?</h2>
            <p className="text-lg text-gray-600">
              We believe in taking care of our team so they can do their best work
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="bg-white border border-gray-200 text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <benefit.icon className="h-8 w-8 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Work Culture */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Our Work Culture</h2>
            <p className="text-lg text-gray-600">
              What our employees love about working at UniERP®
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {workCulture.map((culture, index) => (
              <Card key={index} className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-medium text-gray-900">{culture.title}</h3>
                    <div className="text-2xl font-medium text-orange-600">{culture.percentage}</div>
                  </div>
                  <p className="text-gray-700">{culture.description}</p>
                  <div className="mt-4 bg-white rounded-full h-2">
                    <div 
                      className="bg-orange-600 h-2 rounded-full transition-all duration-1000"
                      style={{ width: culture.percentage }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Our Hiring Process</h2>
            <p className="text-lg text-gray-600">
              A transparent and efficient process designed to find the right fit
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {hiringProcess.map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-orange-600 text-white rounded-full mx-auto mb-4 flex items-center justify-center text-xl font-medium">
                  {process.step}
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">{process.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{process.description}</p>
                <div className="text-xs text-orange-600 font-normal">{process.duration}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Employee Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium text-gray-900 mb-4">What Our Team Says</h2>
            <p className="text-lg text-gray-600">
              Hear from our employees about their experience at UniERP®
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                role: 'Senior Developer',
                quote: 'Working at UniERP has been an incredible journey. The learning opportunities and supportive team make it a great place to grow.',
                image: 'PS'
              },
              {
                name: 'Rahul Kumar',
                role: 'Product Manager',
                quote: 'I love how our work directly impacts education. Every feature we build helps schools serve their students better.',
                image: 'RK'
              },
              {
                name: 'Anita Gupta',
                role: 'UX Designer',
                quote: 'The creative freedom and collaborative environment here allow me to do my best work and create meaningful user experiences.',
                image: 'AG'
              }
            ].map((testimonial, index) => (
              <Card key={index} className="bg-white border border-gray-200">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-white font-medium text-lg">{testimonial.image}</span>
                  </div>
                  <blockquote className="text-gray-700 italic mb-6">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="text-lg font-medium text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.role}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Make an Impact?</h2>
          <p className="text-xl mb-8 text-orange-100">
            Join our team and help us build the future of education technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold">
              Browse All Positions
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-3 rounded-lg font-semibold">
              Submit Resume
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
                <div className="w-8 h-8 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-medium">UniERP</span>
                <span className="text-sm text-blue-400 ml-1">®</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Join our mission to transform education through innovative technology solutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Open Positions</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Engineering</li>
                <li>Design</li>
                <li>Sales & Marketing</li>
                <li>Customer Success</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Benefits</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Health & Wellness</li>
                <li>Work-Life Balance</li>
                <li>Career Growth</li>
                <li>Great Culture</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Company</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>200+ Team Members</li>
                <li>25+ Countries Served</li>
                <li>15+ Industry Awards</li>
                <li>5 Years Leadership</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
