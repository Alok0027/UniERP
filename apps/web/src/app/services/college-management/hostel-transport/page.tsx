import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Home, 
  ArrowRight, 
  CheckCircle,
  Bed,
  Bus,
  Users,
  MapPin,
  Clock,
  Shield,
  Utensils,
  Calendar,
  Target,
  TrendingUp,
  Award,
  Star,
  Zap,
  Play,
  Phone,
  Wifi,
  Settings,
  BarChart3
} from 'lucide-react'

export default function HostelTransportPage() {
  const features = [
    {
      icon: Bed,
      title: "Smart Room Allocation & Management",
      description: "Intelligent room assignment with preference matching, capacity optimization, and maintenance tracking",
      details: [
        "Automated room allocation based on preferences",
        "Multi-occupancy room management with compatibility matching",
        "Real-time occupancy tracking and availability",
        "Room maintenance scheduling and issue tracking",
        "Furniture and amenity inventory management",
        "Digital check-in/check-out processes"
      ]
    },
    {
      icon: Utensils,
      title: "Comprehensive Mess Management",
      description: "Complete mess operations with menu planning, dietary management, and food quality tracking",
      details: [
        "Digital menu planning and nutritional analysis",
        "Dietary preference and allergy management",
        "Food quality feedback and rating system",
        "Inventory management for mess supplies",
        "Vendor management and procurement tracking",
        "Waste management and sustainability metrics"
      ]
    },
    {
      icon: Bus,
      title: "Intelligent Transport Management",
      description: "Route optimization, vehicle tracking, and comprehensive transportation services management",
      details: [
        "GPS-enabled real-time vehicle tracking",
        "Route optimization and traffic analysis",
        "Student transport registration and allocation",
        "Driver management and performance tracking",
        "Vehicle maintenance scheduling and records",
        "Emergency response and safety protocols"
      ]
    },
    {
      icon: Shield,
      title: "Safety & Security Systems",
      description: "Comprehensive security management with access control, visitor management, and emergency protocols",
      details: [
        "RFID-based access control and monitoring",
        "Visitor registration and tracking system",
        "CCTV integration and incident management",
        "Emergency alert and evacuation procedures",
        "Night patrol scheduling and reporting",
        "Parent notification and communication system"
      ]
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Detailed analytics for occupancy, utilization, satisfaction, and operational efficiency",
      details: [
        "Occupancy rates and utilization analytics",
        "Student satisfaction surveys and feedback analysis",
        "Cost analysis and budget optimization",
        "Maintenance cost tracking and predictions",
        "Transport efficiency and route analytics",
        "Compliance reporting and audit trails"
      ]
    },
    {
      icon: Wifi,
      title: "Digital Services & Amenities",
      description: "Modern amenity management with Wi-Fi, laundry, recreation, and student services integration",
      details: [
        "Wi-Fi management and usage monitoring",
        "Laundry service scheduling and tracking",
        "Recreation facility booking and management",
        "Study room and common area reservations",
        "Complaint management and resolution tracking",
        "Student services integration and coordination"
      ]
    }
  ]

  const serviceCategories = [
    {
      title: "Accommodation Services",
      description: "Complete residential facility management",
      features: ["Room allocation", "Maintenance", "Housekeeping", "Security"],
      icon: Home,
      color: "orange"
    },
    {
      title: "Food & Nutrition",
      description: "Comprehensive mess and dining services",
      features: ["Menu planning", "Dietary management", "Quality control", "Feedback system"],
      icon: Utensils,
      color: "green"
    },
    {
      title: "Transportation",
      description: "Student transport and logistics management",
      features: ["Route planning", "Vehicle tracking", "Driver management", "Safety protocols"],
      icon: Bus,
      color: "blue"
    },
    {
      title: "Student Welfare",
      description: "Holistic student support and welfare services",
      features: ["Counseling support", "Health services", "Recreation facilities", "Emergency assistance"],
      icon: Users,
      color: "purple"
    }
  ]

  const benefits = [
    {
      title: "95% Occupancy Rate",
      description: "Optimized room allocation and student satisfaction leading to high occupancy",
      icon: Target,
      metric: "95%"
    },
    {
      title: "40% Cost Reduction",
      description: "Reduced operational costs through efficient resource management",
      icon: TrendingUp,
      metric: "40%"
    },
    {
      title: "Real-time Tracking",
      description: "Live tracking of transport, occupancy, and service delivery",
      icon: Clock,
      metric: "24/7"
    },
    {
      title: "Student Satisfaction",
      description: "High student satisfaction through quality services and facilities",
      icon: Award,
      metric: "92%"
    }
  ]

  const useCases = [
    {
      title: "Indian Institute of Technology (IIT) Bombay",
      challenge: "Managing 12,000+ hostel residents across 18 hostels with diverse requirements and maintaining high satisfaction levels",
      solution: "Implemented comprehensive hostel management system with smart allocation, mess management, and student services integration",
      results: [
        "Streamlined accommodation for 12K+ students",
        "Improved room allocation efficiency by 60%",
        "Enhanced mess satisfaction scores by 45%",
        "Reduced operational costs by 35%"
      ]
    },
    {
      title: "Manipal Academy of Higher Education",
      challenge: "Coordinating transport services for 28,000+ students across multiple campuses with complex route requirements",
      solution: "Deployed intelligent transport management system with GPS tracking, route optimization, and safety monitoring",
      results: [
        "Optimized transport for 28K+ students",
        "Reduced transport costs by 30%",
        "Improved route efficiency by 50%",
        "Enhanced safety compliance by 100%"
      ]
    },
    {
      title: "Vellore Institute of Technology",
      challenge: "Managing large-scale hostel operations for 40,000+ students with diverse dietary and accommodation needs",
      solution: "Implemented integrated hostel and mess management system with digital services and analytics",
      results: [
        "Successfully managed 40K+ student accommodation",
        "Improved mess quality ratings by 40%",
        "Reduced complaint resolution time by 70%",
        "Enhanced overall student satisfaction by 35%"
      ]
    }
  ]

  const integrations = [
    { name: "Student Information System", description: "Seamless integration with academic and student records" },
    { name: "Fee Management System", description: "Integrated billing for hostel and transport services" },
    { name: "Mobile Applications", description: "Student mobile apps for bookings, complaints, and tracking" },
    { name: "GPS Tracking Systems", description: "Real-time vehicle and asset tracking integration" },
    { name: "Access Control Systems", description: "RFID and biometric access control integration" },
    { name: "CCTV and Security", description: "Security camera and monitoring system integration" },
    { name: "Communication Platforms", description: "SMS, email, and app notification integration" },
    { name: "Vendor Management", description: "Supplier and service provider management systems" }
  ]

  const amenityFeatures = [
    "High-speed Wi-Fi connectivity",
    "24/7 power backup and utilities",
    "Modern laundry and dry cleaning services",
    "Recreation and sports facility booking",
    "Study rooms and library access",
    "Medical and health service integration",
    "Counseling and mental health support",
    "Cultural and social activity coordination"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6">
              <Home className="h-8 w-8 text-orange-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Hostel & Transport
              <span className="block text-orange-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your college's residential and transportation services with smart allocation, comprehensive management, 
              and advanced analytics. Achieve 95% occupancy rates with 40% cost reduction and 92% student satisfaction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3">
                <Link href="/demo/college-management" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-orange-600 text-orange-600 hover:bg-orange-50 px-8 py-3">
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
                <span>Safety Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                <span>UGC Compliant</span>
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
              Complete Residential & Transport Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for efficient hostel and transportation management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-orange-600" />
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

      {/* Amenities Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Modern Student Amenities
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive amenity management with digital services and student-centric facilities
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {amenityFeatures.map((feature, index) => (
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
                  <h4 className="font-semibold text-gray-900 mb-2">Service Utilization</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Home className="h-12 w-12 text-orange-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Room Occupancy:</span>
                        <span className="font-semibold text-orange-600">95%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Mess Satisfaction:</span>
                        <span className="font-semibold text-green-600">4.2/5</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Transport Usage:</span>
                        <span className="font-semibold text-blue-600">87%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Service Rating:</span>
                        <span className="font-semibold text-purple-600">4.5/5</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Service Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete support for all aspects of student residential and transport needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceCategories.map((category, index) => (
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
              Measurable Operational Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in service quality and operational efficiency
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-medium text-orange-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-orange-600" />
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
              Success Stories from Premier Institutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading universities have transformed their residential and transport services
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
              Connect with essential campus and administrative systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
                <Zap className="h-6 w-6 text-orange-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-orange-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Enhance Your Campus Living Experience
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have transformed their hostel and transport services with our comprehensive management platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/college-management">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-orange-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Campus Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
