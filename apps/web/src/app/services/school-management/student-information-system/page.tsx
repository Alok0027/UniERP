import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Users, 
  ArrowLeft,
  CheckCircle,
  ArrowRight,
  Star,
  FileText,
  Camera,
  Shield,
  Clock,
  Globe,
  Smartphone,
  Database,
  UserCheck,
  Award,
  Heart,
  Phone,
  Mail,
  MapPin,
  Calendar,
  BookOpen,
  GraduationCap
} from 'lucide-react'

export default function StudentInformationSystemPage() {
  const features = [
    {
      icon: Users,
      title: "Digital Student Profiles",
      description: "Comprehensive digital profiles with photos, personal information, and academic history",
      details: [
        "High-resolution student photographs",
        "Personal and family information",
        "Emergency contact details",
        "Academic performance tracking",
        "Behavioral records and achievements",
        "Custom fields for school-specific data"
      ]
    },
    {
      icon: FileText,
      title: "Document Management",
      description: "Secure storage and management of all student documents and certificates",
      details: [
        "Birth certificates and ID proofs",
        "Academic transcripts and mark sheets",
        "Medical records and vaccination certificates",
        "Transfer certificates and recommendations",
        "Digital signature verification",
        "Automated document expiry alerts"
      ]
    },
    {
      icon: Heart,
      title: "Health & Medical Records",
      description: "Complete health tracking with medical history, allergies, and emergency information",
      details: [
        "Medical history and current medications",
        "Allergy information and dietary restrictions",
        "Emergency medical contacts",
        "Health checkup records and reports",
        "Vaccination tracking and reminders",
        "Special medical needs documentation"
      ]
    },
    {
      icon: Award,
      title: "Achievement Tracking",
      description: "Track academic achievements, extracurricular activities, and awards",
      details: [
        "Academic awards and recognitions",
        "Sports and cultural achievements",
        "Leadership roles and responsibilities",
        "Community service participation",
        "Competition results and rankings",
        "Skill development certifications"
      ]
    },
    {
      icon: Users,
      title: "Parent & Guardian Management",
      description: "Complete family information with multiple contact options and relationships",
      details: [
        "Multiple parent/guardian profiles",
        "Relationship mapping and custody details",
        "Contact preferences and communication history",
        "Occupation and background information",
        "Emergency contact prioritization",
        "Parent portal access management"
      ]
    },
    {
      icon: GraduationCap,
      title: "Alumni Database",
      description: "Seamless transition from student to alumni with continued engagement",
      details: [
        "Automatic alumni profile creation",
        "Career tracking and achievements",
        "Contact information updates",
        "Alumni event participation",
        "Mentorship program connections",
        "Success story documentation"
      ]
    }
  ]

  const benefits = [
    "360-degree view of each student's journey",
    "Instant access to student information for teachers and staff",
    "Automated data validation and error checking",
    "Secure document storage with backup and recovery",
    "Parent portal integration for real-time updates",
    "Compliance with data protection regulations",
    "Mobile access for on-the-go information retrieval",
    "Integration with all other school modules",
    "Customizable fields for school-specific requirements",
    "Advanced search and filtering capabilities"
  ]

  const useCases = [
    {
      title: "Admission Process",
      description: "Streamline new student admissions with digital forms and document collection",
      icon: FileText
    },
    {
      title: "Parent-Teacher Meetings",
      description: "Quick access to student information during meetings and conferences",
      icon: Users
    },
    {
      title: "Medical Emergencies",
      description: "Instant access to medical information and emergency contacts",
      icon: Heart
    },
    {
      title: "Academic Planning",
      description: "Historical performance data for personalized learning plans",
      icon: BookOpen
    }
  ]

  const testimonials = [
    {
      name: "Dr. Sunita Verma",
      role: "Principal, Modern Public School",
      content: "The Student Information System has revolutionized how we manage student data. Everything is organized, secure, and easily accessible.",
      rating: 5
    },
    {
      name: "Rahul Sharma",
      role: "Class Teacher, Delhi Public School",
      content: "I can access any student's complete information within seconds. It has made parent meetings much more productive.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <section className="py-4 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/services/school-management" className="hover:text-blue-600">
              School Management
            </Link>
            <span>/</span>
            <span className="text-gray-900">Student Information System</span>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Link href="/services/school-management" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to School Management
              </Link>
              <h1 className="text-4xl md:text-5xl font-medium text-gray-900 mb-6">
                Student Information
                <span className="text-blue-600"> System</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive digital student profiles that provide a complete 360-degree view 
                of each student's academic journey, personal information, and achievements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/demo/student-information-system">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                    Try Live Demo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="px-8 py-3">
                    Request Quote
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6">
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <Users className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600">Student Profile Dashboard</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Complete Student Information Management
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to manage student information effectively
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-start text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Real-World Applications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how schools use our Student Information System in daily operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {useCases.map((useCase, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <useCase.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{useCase.title}</h3>
                <p className="text-gray-600">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Why Choose Our Student Information System?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive, secure, and user-friendly student data management 
                that grows with your school's needs.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-medium text-gray-900 mb-6">Key Statistics</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Data Accuracy Improvement:</span>
                  <span className="text-2xl font-medium text-blue-600">95%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Time Saved on Admin Tasks:</span>
                  <span className="text-2xl font-medium text-blue-600">60%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Parent Satisfaction:</span>
                  <span className="text-2xl font-medium text-blue-600">4.8/5</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Data Security Score:</span>
                  <span className="text-2xl font-medium text-blue-600">A+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              What Educators Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-4">"{testimonial.content}"</blockquote>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                    <UserCheck className="h-6 w-6 text-gray-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Ready to Digitize Student Information?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Transform how you manage student data with our comprehensive 
            Student Information System.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/demo/student-information-system">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 text-lg">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
