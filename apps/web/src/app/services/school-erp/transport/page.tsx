import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Bus, 
  ArrowRight, 
  CheckCircle,
  MapPin,
  Shield,
  Clock,
  Users,
  BarChart3,
  Target,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Navigation,
  AlertTriangle,
  FileText,
  Smartphone,
  Award
} from 'lucide-react'

export default function SchoolTransportPage() {
  const features = [
    {
      icon: MapPin,
      title: "GPS Tracking & Real-Time Monitoring",
      description: "Advanced GPS tracking system with real-time bus location monitoring, route tracking, and live updates for parents and school",
      details: [
        "Real-time GPS tracking and location monitoring",
        "Live bus location updates for parents and school",
        "Route deviation alerts and notifications",
        "Speed monitoring and safety compliance tracking",
        "Geofencing and boundary alert system",
        "Historical route and timing analysis"
      ]
    },
    {
      icon: Navigation,
      title: "Route Optimization & Planning",
      description: "Intelligent route planning with optimization algorithms, traffic analysis, and efficient pickup/drop-off scheduling",
      details: [
        "AI-powered route optimization and planning",
        "Traffic pattern analysis and route adjustment",
        "Pickup and drop-off time optimization",
        "Multi-stop route planning and coordination",
        "Fuel efficiency and cost optimization",
        "Dynamic route adjustment based on conditions"
      ]
    },
    {
      icon: Shield,
      title: "Safety & Security Management",
      description: "Comprehensive safety protocols with driver monitoring, emergency response, and security compliance management",
      details: [
        "Driver behavior monitoring and safety scoring",
        "Emergency response and panic button system",
        "Student boarding and alighting verification",
        "CCTV integration and security monitoring",
        "Safety compliance and regulatory adherence",
        "Incident reporting and investigation system"
      ]
    },
    {
      icon: Users,
      title: "Student & Parent Communication",
      description: "Advanced communication system with real-time updates, notifications, and comprehensive parent engagement tools",
      details: [
        "Real-time bus arrival and departure notifications",
        "Parent mobile app with live tracking",
        "Student attendance tracking on buses",
        "Emergency communication and alert system",
        "Route change and delay notifications",
        "Parent feedback and communication platform"
      ]
    },
    {
      icon: FileText,
      title: "Fleet Management & Maintenance",
      description: "Complete fleet management with vehicle maintenance, driver management, and operational efficiency tracking",
      details: [
        "Vehicle maintenance scheduling and tracking",
        "Driver license and certification management",
        "Fuel consumption monitoring and optimization",
        "Vehicle inspection and compliance management",
        "Insurance and documentation tracking",
        "Fleet utilization and performance analytics"
      ]
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Comprehensive analytics with performance insights, cost analysis, and operational efficiency reporting",
      details: [
        "Transportation cost analysis and optimization",
        "Route efficiency and performance metrics",
        "Driver performance and safety analytics",
        "Student ridership and utilization analysis",
        "Fuel consumption and environmental impact tracking",
        "Comprehensive operational reporting and insights"
      ]
    }
  ]

  const transportServices = [
    {
      title: "Bus Fleet Management",
      description: "Complete school bus operations",
      features: ["GPS tracking", "Route planning", "Safety monitoring", "Maintenance"],
      icon: Bus,
      color: "blue"
    },
    {
      title: "Safety & Security",
      description: "Comprehensive safety protocols",
      features: ["Driver monitoring", "Emergency response", "CCTV integration", "Compliance"],
      icon: Shield,
      color: "green"
    },
    {
      title: "Parent Communication",
      description: "Real-time updates and engagement",
      features: ["Live tracking", "Notifications", "Mobile app", "Alerts"],
      icon: Smartphone,
      color: "purple"
    },
    {
      title: "Route Optimization",
      description: "Efficient route planning and management",
      features: ["AI optimization", "Traffic analysis", "Cost reduction", "Time efficiency"],
      icon: Navigation,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "Safety Compliance",
      description: "Perfect safety record with comprehensive monitoring and protocols",
      icon: Shield,
      metric: "100%"
    },
    {
      title: "Route Efficiency",
      description: "Significant improvement in route optimization and time management",
      icon: Navigation,
      metric: "85%"
    },
    {
      title: "Cost Reduction",
      description: "Substantial savings in transportation costs and fuel consumption",
      icon: Target,
      metric: "78%"
    },
    {
      title: "Parent Satisfaction",
      description: "High satisfaction with real-time tracking and communication",
      icon: TrendingUp,
      metric: "96%"
    }
  ]

  const useCases = [
    {
      title: "Bharti Public School Network",
      challenge: "Managing transportation for 50+ schools with 800+ buses, ensuring safety compliance and efficient route management",
      solution: "Implemented comprehensive transport management system with GPS tracking, route optimization, and safety monitoring",
      results: [
        "Streamlined transport for 50+ schools and 800+ buses",
        "Improved route efficiency by 80%",
        "Enhanced safety compliance by 100%",
        "Reduced transportation costs by 75%"
      ]
    },
    {
      title: "Modern School Transport Services",
      challenge: "Coordinating safe transportation for 15,000+ students across 25 schools with real-time parent communication",
      solution: "Deployed integrated transport platform with live tracking, parent app, and comprehensive safety protocols",
      results: [
        "Safe transport for 15,000+ students",
        "Improved parent satisfaction by 95%",
        "Enhanced safety monitoring by 90%",
        "Achieved zero safety incidents record"
      ]
    },
    {
      title: "Green Valley School District",
      challenge: "Optimizing transportation routes for 100+ buses while reducing environmental impact and operational costs",
      solution: "Implemented smart transport system with AI route optimization, fuel monitoring, and environmental impact tracking",
      results: [
        "Optimized routes for 100+ buses",
        "Reduced fuel consumption by 70%",
        "Improved operational efficiency by 85%",
        "Achieved 80% reduction in carbon footprint"
      ]
    }
  ]

  const integrations = [
    { name: "GPS Tracking Systems", description: "Real-time vehicle tracking and monitoring platforms" },
    { name: "Mobile Applications", description: "Parent and student mobile apps for live updates" },
    { name: "Safety Monitoring", description: "CCTV and security system integration" },
    { name: "Communication Platforms", description: "SMS, email, and push notification systems" },
    { name: "Fleet Management", description: "Vehicle maintenance and driver management systems" },
    { name: "Analytics Platforms", description: "Transportation analytics and reporting tools" },
    { name: "Emergency Services", description: "Emergency response and alert system integration" },
    { name: "School Information Systems", description: "Student data and attendance integration" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
              <Bus className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              K-12 Transport & Safety
              <span className="block text-blue-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform K-12 transportation with comprehensive GPS tracking, route optimization, 
              and safety management. Achieve 100% safety compliance with 85% efficiency improvement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                <Link href="/demo/school-erp" className="flex items-center">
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
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span>Safety First</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                <span>Transport Excellence</span>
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
              Complete Transport Management Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive K-12 transportation and safety management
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

      {/* Transport Services Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Transport Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete coverage of all K-12 transportation and safety requirements
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {transportServices.map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className={`flex items-center justify-center w-12 h-12 bg-${service.color}-100 rounded-lg mb-4 mx-auto`}>
                  <service.icon className={`h-6 w-6 text-${service.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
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
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Measurable Transport Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in safety, efficiency, and cost management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Transport Leaders
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading schools have transformed their transportation management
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
              Comprehensive System Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with essential transportation and safety management systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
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
            Secure Your School Transportation
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join leading schools that have transformed their transportation management with GPS tracking, route optimization, and comprehensive safety protocols
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-erp">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-blue-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Transport Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
