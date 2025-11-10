import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Building, 
  ArrowRight, 
  CheckCircle,
  Home,
  Bus,
  MapPin,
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
  Utensils,
  Bed,
  Route
} from 'lucide-react'

export default function HostelTransportPage() {
  const features = [
    {
      icon: Home,
      title: "Smart Hostel Management",
      description: "Comprehensive hostel operations with room allocation, occupancy tracking, and facility management",
      details: [
        "Intelligent room allocation based on preferences and availability",
        "Real-time occupancy tracking and capacity management",
        "Maintenance request and facility management system",
        "Visitor management and security integration",
        "Inventory management for hostel supplies and equipment",
        "Energy consumption monitoring and optimization"
      ]
    },
    {
      icon: Utensils,
      title: "Mess & Catering Management",
      description: "Complete mess operations with menu planning, nutrition tracking, and cost optimization",
      details: [
        "Digital menu planning with nutritional analysis",
        "Student meal preference and dietary requirement tracking",
        "Inventory management for food supplies and ingredients",
        "Cost optimization and budget management for mess operations",
        "Quality control and food safety compliance monitoring",
        "Feedback collection and menu improvement system"
      ]
    },
    {
      icon: Bus,
      title: "Transportation Management",
      description: "Advanced transport system with route optimization, vehicle tracking, and safety monitoring",
      details: [
        "GPS-enabled vehicle tracking and real-time location monitoring",
        "Route optimization for efficiency and cost reduction",
        "Student transportation registration and pass management",
        "Driver management and performance tracking",
        "Vehicle maintenance scheduling and compliance monitoring",
        "Emergency response and safety protocol implementation"
      ]
    },
    {
      icon: Shield,
      title: "Safety & Security Management",
      description: "Comprehensive safety protocols with access control, emergency response, and incident management",
      details: [
        "24/7 security monitoring with CCTV integration",
        "Access control system with smart card and biometric authentication",
        "Emergency alert system and evacuation procedures",
        "Incident reporting and investigation management",
        "Visitor registration and background verification",
        "Safety compliance and regulatory adherence monitoring"
      ]
    },
    {
      icon: BarChart3,
      title: "Analytics & Optimization",
      description: "Data-driven insights for facility utilization, cost optimization, and service improvement",
      details: [
        "Occupancy analytics and space utilization optimization",
        "Cost analysis and budget forecasting for operations",
        "Student satisfaction surveys and feedback analysis",
        "Energy consumption monitoring and sustainability metrics",
        "Predictive maintenance and facility lifecycle management",
        "Performance benchmarking and continuous improvement"
      ]
    },
    {
      icon: Users,
      title: "Student Services Integration",
      description: "Seamless integration with student services for enhanced residential experience",
      details: [
        "Student portal for room booking and service requests",
        "Mobile app for mess menu, transport schedules, and notifications",
        "Integration with academic calendar and examination schedules",
        "Laundry service management and scheduling",
        "Recreation facility booking and activity management",
        "Counseling and support service coordination"
      ]
    }
  ]

  const serviceCategories = [
    {
      title: "Accommodation Services",
      description: "Complete residential facility management",
      features: ["Room allocation", "Maintenance", "Housekeeping", "Security"],
      icon: Bed,
      color: "blue"
    },
    {
      title: "Dining Services",
      description: "Comprehensive mess and catering operations",
      features: ["Menu planning", "Nutrition tracking", "Quality control", "Cost management"],
      icon: Utensils,
      color: "green"
    },
    {
      title: "Transportation",
      description: "Safe and efficient transport services",
      features: ["Route planning", "Vehicle tracking", "Driver management", "Safety monitoring"],
      icon: Route,
      color: "purple"
    },
    {
      title: "Facility Management",
      description: "Infrastructure and utility management",
      features: ["Maintenance", "Energy management", "Waste management", "Landscaping"],
      icon: Settings,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "95% Occupancy Rate",
      description: "Optimal hostel occupancy with efficient room allocation",
      icon: Target,
      metric: "95%"
    },
    {
      title: "70% Cost Reduction",
      description: "Significant cost savings through optimized operations",
      icon: TrendingUp,
      metric: "70%"
    },
    {
      title: "Safety Score",
      description: "Excellent safety record with comprehensive monitoring",
      icon: Shield,
      metric: "A+"
    },
    {
      title: "Student Satisfaction",
      description: "High satisfaction with residential and transport services",
      icon: Award,
      metric: "4.6/5"
    }
  ]

  const useCases = [
    {
      title: "Indian Institute of Technology (IIT) Bombay",
      challenge: "Managing residential facilities for 10,000+ students across multiple hostels with diverse needs and safety requirements",
      solution: "Implemented comprehensive hostel management system with smart allocation, integrated mess management, and advanced security protocols",
      results: [
        "Streamlined accommodation for 10K+ students",
        "Improved facility utilization by 85%",
        "Enhanced safety and security compliance",
        "Reduced operational costs by 60%"
      ]
    },
    {
      title: "Jawaharlal Nehru University",
      challenge: "Coordinating transportation for 20,000+ students across Delhi NCR with complex route requirements and safety concerns",
      solution: "Deployed advanced transportation management with GPS tracking, route optimization, and real-time monitoring",
      results: [
        "Optimized transport for 20K+ students",
        "Improved route efficiency by 75%",
        "Enhanced safety with zero incidents",
        "Reduced transportation costs by 50%"
      ]
    },
    {
      title: "University of Hyderabad",
      challenge: "Managing integrated campus services including hostels, mess, and transport with sustainability and cost optimization goals",
      solution: "Implemented unified facility management with sustainability tracking, cost optimization, and student service integration",
      results: [
        "Integrated services for 15K+ students",
        "Achieved 40% energy savings",
        "Improved student satisfaction by 65%",
        "Enhanced operational efficiency by 80%"
      ]
    }
  ]

  const integrations = [
    { name: "Student Information Systems", description: "Integration with student records and academic data" },
    { name: "Financial Management", description: "Billing and payment integration for hostel and transport fees" },
    { name: "Security Systems", description: "CCTV, access control, and alarm system integration" },
    { name: "GPS Tracking", description: "Real-time vehicle and asset tracking systems" },
    { name: "Mobile Applications", description: "Student mobile apps for services and notifications" },
    { name: "Energy Management", description: "Smart energy monitoring and optimization systems" },
    { name: "Communication Platforms", description: "Automated notifications and emergency alert systems" },
    { name: "Maintenance Systems", description: "Facility maintenance and work order management" }
  ]

  const facilityFeatures = [
    "Smart room allocation and occupancy management",
    "Comprehensive mess and catering operations",
    "Advanced transportation with GPS tracking",
    "24/7 safety and security monitoring",
    "Data-driven analytics and optimization",
    "Integrated student services and support",
    "Sustainability and energy management",
    "Mobile-first student experience platform"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
              <Building className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              University Hostel & Transport
              <span className="block text-blue-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your university's residential and transportation services with smart facility management, 
              safety monitoring, and student-centric operations. Achieve 95% occupancy with 70% cost reduction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                <Link href="/demo/university-management" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3">
                <Link href="/contact">Schedule Demo</Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span>4.7/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span>Safety Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                <span>Smart Campus</span>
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
              Complete Facility Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive hostel and transportation management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-blue-600" />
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

      {/* Facility Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Advanced Facility Features
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive facility management capabilities for modern university operations
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {facilityFeatures.map((feature, index) => (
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
                  <h4 className="font-semibold text-gray-900 mb-2">Facility Excellence Metrics</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Brain className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Occupancy Rate:</span>
                        <span className="font-semibold text-blue-600">95%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Cost Reduction:</span>
                        <span className="font-semibold text-green-600">70%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Safety Score:</span>
                        <span className="font-semibold text-purple-600">A+</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Satisfaction:</span>
                        <span className="font-semibold text-orange-600">4.6/5</span>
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
              Complete support for all aspects of university facility management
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
              Measurable Facility Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in facility efficiency and student satisfaction
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-medium text-blue-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-blue-600" />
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
              Success Stories from Leading Universities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How premier universities have transformed their facility management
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
              Connect with essential facility and administrative systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
                <Zap className="h-6 w-6 text-blue-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Transform Your Campus Facilities
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join leading universities that have revolutionized their hostel and transportation management with smart technology and student-centric services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/university-management">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-blue-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Facility Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
