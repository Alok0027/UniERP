import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Shield, 
  ArrowRight, 
  CheckCircle,
  Heart,
  AlertTriangle,
  Phone,
  Camera,
  FileText,
  Users,
  Clock,
  Target,
  TrendingUp,
  Star,
  Zap,
  Activity,
  Eye,
  Lock,
  Thermometer,
  Stethoscope,
  Baby
} from 'lucide-react'

export default function HealthSafetyPage() {
  const features = [
    {
      icon: Heart,
      title: "Health Monitoring & Medical Care",
      description: "Comprehensive health tracking with medical records, vaccination management, and wellness monitoring",
      details: [
        "Digital health records and medical history tracking",
        "Vaccination schedule management and reminders",
        "Daily health check-ins and symptom monitoring",
        "Medication administration and tracking",
        "Allergy and medical condition management",
        "Growth and development milestone tracking"
      ]
    },
    {
      icon: Shield,
      title: "Safety Protocol Management",
      description: "Complete safety framework with risk assessment, incident prevention, and compliance monitoring",
      details: [
        "Comprehensive safety protocol development and implementation",
        "Risk assessment and hazard identification procedures",
        "Safety equipment inspection and maintenance schedules",
        "Child supervision and staff-to-child ratio monitoring",
        "Playground and facility safety compliance checks",
        "Safety training and drill coordination"
      ]
    },
    {
      icon: AlertTriangle,
      title: "Emergency Response System",
      description: "Advanced emergency management with response protocols, communication systems, and crisis coordination",
      details: [
        "Emergency response plan development and testing",
        "Crisis communication and parent notification system",
        "Emergency contact management and coordination",
        "Medical emergency response and first aid protocols",
        "Natural disaster and evacuation procedures",
        "Incident command and coordination systems"
      ]
    },
    {
      icon: Eye,
      title: "Security & Access Control",
      description: "Comprehensive security management with access control, visitor management, and surveillance systems",
      details: [
        "Secure entry and exit control systems",
        "Visitor registration and background verification",
        "CCTV monitoring and surveillance management",
        "Child pickup authorization and verification",
        "Staff background checks and security clearance",
        "Perimeter security and facility protection"
      ]
    },
    {
      icon: FileText,
      title: "Incident Documentation & Reporting",
      description: "Complete incident management with documentation, investigation, and regulatory reporting",
      details: [
        "Incident reporting and documentation system",
        "Investigation procedures and follow-up tracking",
        "Regulatory compliance and reporting requirements",
        "Parent communication and notification protocols",
        "Corrective action planning and implementation",
        "Trend analysis and prevention strategies"
      ]
    },
    {
      icon: Users,
      title: "Staff Training & Compliance",
      description: "Comprehensive staff development with safety training, certification management, and compliance monitoring",
      details: [
        "Safety training program development and delivery",
        "Certification tracking and renewal management",
        "CPR and first aid training coordination",
        "Child protection and abuse prevention training",
        "Emergency response drill participation",
        "Compliance monitoring and performance evaluation"
      ]
    }
  ]

  const safetyAreas = [
    {
      title: "Health Management",
      description: "Comprehensive child health and wellness",
      features: ["Medical records", "Vaccinations", "Health monitoring", "Medication tracking"],
      icon: Stethoscope,
      color: "red"
    },
    {
      title: "Safety Protocols",
      description: "Complete safety framework and procedures",
      features: ["Risk assessment", "Safety equipment", "Supervision", "Compliance"],
      icon: Shield,
      color: "blue"
    },
    {
      title: "Emergency Response",
      description: "Crisis management and emergency procedures",
      features: ["Response plans", "Communication", "Medical emergency", "Evacuation"],
      icon: AlertTriangle,
      color: "orange"
    },
    {
      title: "Security Systems",
      description: "Access control and facility security",
      features: ["Access control", "Visitor management", "Surveillance", "Background checks"],
      icon: Lock,
      color: "purple"
    }
  ]

  const benefits = [
    {
      title: "99.9% Safety Record",
      description: "Exceptional safety performance with comprehensive monitoring",
      icon: Shield,
      metric: "99.9%"
    },
    {
      title: "Response Time",
      description: "Rapid emergency response and incident management",
      icon: Clock,
      metric: "< 2 min"
    },
    {
      title: "Parent Confidence",
      description: "High parent trust in safety and health management",
      icon: Heart,
      metric: "98%"
    },
    {
      title: "Compliance Rate",
      description: "Perfect regulatory compliance and certification",
      icon: Target,
      metric: "100%"
    }
  ]

  const useCases = [
    {
      title: "KidZone Safety First Centers",
      challenge: "Implementing comprehensive health and safety protocols across 25 centers with diverse age groups and complex regulatory requirements",
      solution: "Deployed integrated health and safety management system with real-time monitoring, automated compliance tracking, and emergency response coordination",
      results: [
        "Achieved 99.9% safety record across 25 centers",
        "Improved emergency response time by 80%",
        "Enhanced regulatory compliance by 100%",
        "Increased parent confidence by 95%"
      ]
    },
    {
      title: "Little Angels Secure Care Network",
      challenge: "Managing health and safety for 500+ children with special needs and complex medical requirements across multiple locations",
      solution: "Implemented specialized health management system with medical integration, individualized care plans, and enhanced safety protocols",
      results: [
        "Successful care for 500+ children with special needs",
        "Improved health outcome tracking by 90%",
        "Enhanced safety protocol compliance by 95%",
        "Achieved zero serious incidents record"
      ]
    },
    {
      title: "Sunshine Wellness Preschools",
      challenge: "Establishing comprehensive wellness programs with health monitoring, nutrition tracking, and family health education",
      solution: "Developed integrated wellness platform with health tracking, nutrition management, and family engagement tools",
      results: [
        "Improved child health outcomes by 85%",
        "Enhanced family health awareness by 80%",
        "Reduced illness-related absences by 70%",
        "Achieved wellness program participation rate of 95%"
      ]
    }
  ]

  const integrations = [
    { name: "Medical Record Systems", description: "Integration with healthcare providers and medical databases" },
    { name: "Emergency Services", description: "Direct connection with local emergency response services" },
    { name: "Parent Communication", description: "Real-time health and safety updates to families" },
    { name: "Regulatory Systems", description: "Compliance tracking and regulatory reporting integration" },
    { name: "Security Platforms", description: "Access control and surveillance system integration" },
    { name: "Training Management", description: "Staff certification and training tracking systems" },
    { name: "Insurance Systems", description: "Incident reporting and insurance claim management" },
    { name: "Analytics Platforms", description: "Safety performance and health outcome analytics" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-pink-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
              <Shield className="h-8 w-8 text-red-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Pre-School Health & Safety
              <span className="block text-red-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform childcare safety with comprehensive health monitoring, emergency response systems, 
              and complete safety protocols. Achieve 99.9% safety record with 100% compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
                <Link href="/demo/pre-school" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 px-8 py-3">
                <Link href="/contact">Schedule Demo</Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span>4.9/5 Safety Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span>Safety Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                <span>Child Protection</span>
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
              Complete Health & Safety Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive childcare health and safety management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-red-600" />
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

      {/* Safety Areas Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Core Safety Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive coverage of all health and safety management needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {safetyAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className={`flex items-center justify-center w-12 h-12 bg-${area.color}-100 rounded-lg mb-4 mx-auto`}>
                  <area.icon className={`h-6 w-6 text-${area.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{area.title}</h3>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <ul className="space-y-2">
                  {area.features.map((feature, idx) => (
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
              Measurable Safety Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in safety performance and health outcomes
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-3xl font-medium text-red-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-red-600" />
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
              Success Stories from Safety-First Centers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading childcare centers have achieved exceptional safety standards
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
              Connect with essential health, safety, and emergency response systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                <Zap className="h-6 w-6 text-red-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-red-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Ensure Maximum Child Safety
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Join leading childcare centers that have achieved exceptional safety standards with comprehensive health monitoring and emergency response systems
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/pre-school">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-red-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Safety Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
