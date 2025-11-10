import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  MessageCircle, 
  ArrowRight, 
  CheckCircle,
  Smartphone,
  Camera,
  Bell,
  Calendar,
  Users,
  Heart,
  Star,
  Phone,
  Zap,
  Shield,
  Target,
  TrendingUp,
  Award,
  Clock,
  Video,
  Mail,
  FileText,
  MessageSquare
} from 'lucide-react'

export default function ParentCommunicationPage() {
  const features = [
    {
      icon: Smartphone,
      title: "Real-Time Mobile Communication",
      description: "Instant communication platform with mobile app integration for seamless parent-teacher interaction",
      details: [
        "Real-time messaging and instant notifications",
        "Mobile app with push notification support",
        "Group messaging for class and school announcements",
        "Private messaging between parents and teachers",
        "Multi-language support for diverse families",
        "Offline message synchronization and delivery"
      ]
    },
    {
      icon: Camera,
      title: "Daily Photo & Video Sharing",
      description: "Secure photo and video sharing platform with privacy controls and family engagement features",
      details: [
        "Daily activity photos and video sharing",
        "Secure, private family galleries and albums",
        "Learning moment capture and documentation",
        "Milestone celebration photo sharing",
        "Privacy controls and permission management",
        "High-quality media storage and organization"
      ]
    },
    {
      icon: Bell,
      title: "Smart Notification System",
      description: "Intelligent notification management with customizable alerts and communication preferences",
      details: [
        "Customizable notification preferences and settings",
        "Emergency alert and urgent communication system",
        "Scheduled reminders for events and activities",
        "Pickup and drop-off notification alerts",
        "Health and safety update notifications",
        "Academic progress and milestone alerts"
      ]
    },
    {
      icon: Calendar,
      title: "Event & Activity Coordination",
      description: "Comprehensive event management with RSVP tracking, volunteer coordination, and family participation",
      details: [
        "Event calendar with RSVP and attendance tracking",
        "Volunteer opportunity coordination and signup",
        "Family activity planning and participation",
        "Parent-teacher conference scheduling",
        "School event and celebration coordination",
        "Community activity and field trip organization"
      ]
    },
    {
      icon: FileText,
      title: "Progress Reports & Documentation",
      description: "Digital progress sharing with comprehensive reports, portfolios, and development updates",
      details: [
        "Digital progress reports and development updates",
        "Learning portfolio sharing and collaboration",
        "Assessment results and milestone communication",
        "Goal setting and achievement tracking",
        "Individualized learning plan sharing",
        "Parent feedback and input collection"
      ]
    },
    {
      icon: Video,
      title: "Virtual Engagement Platform",
      description: "Video communication tools with virtual events, online conferences, and remote participation options",
      details: [
        "Virtual parent-teacher conferences and meetings",
        "Online family engagement events and activities",
        "Live streaming of special events and performances",
        "Virtual classroom visits and observations",
        "Remote learning support and guidance",
        "Digital family workshop and education sessions"
      ]
    }
  ]

  const communicationChannels = [
    {
      title: "Mobile App",
      description: "Comprehensive parent mobile application",
      features: ["Real-time messaging", "Photo sharing", "Event calendar", "Progress tracking"],
      icon: Smartphone,
      color: "orange"
    },
    {
      title: "Web Portal",
      description: "Full-featured web-based parent portal",
      features: ["Dashboard access", "Document sharing", "Communication history", "Account management"],
      icon: MessageSquare,
      color: "blue"
    },
    {
      title: "Email Integration",
      description: "Automated email communication system",
      features: ["Newsletter delivery", "Event reminders", "Progress reports", "Emergency alerts"],
      icon: Mail,
      color: "green"
    },
    {
      title: "Video Calls",
      description: "Virtual meeting and conference platform",
      features: ["Parent conferences", "Virtual events", "Live streaming", "Remote support"],
      icon: Video,
      color: "purple"
    }
  ]

  const benefits = [
    {
      title: "Parent Satisfaction",
      description: "Exceptional satisfaction with communication quality and frequency",
      icon: Heart,
      metric: "97%"
    },
    {
      title: "Engagement Rate",
      description: "High levels of parent participation and involvement",
      icon: Users,
      metric: "92%"
    },
    {
      title: "Response Time",
      description: "Rapid communication and feedback response times",
      icon: Clock,
      metric: "< 1 hour"
    },
    {
      title: "Family Connection",
      description: "Stronger family-school partnership and collaboration",
      icon: TrendingUp,
      metric: "89%"
    }
  ]

  const useCases = [
    {
      title: "Happy Kids Communication Hub",
      challenge: "Enhancing parent engagement for 300+ families with diverse communication preferences and technology comfort levels",
      solution: "Implemented multi-channel communication platform with mobile app, web portal, and automated messaging systems",
      results: [
        "Enhanced engagement for 300+ families",
        "Improved communication satisfaction by 95%",
        "Increased parent participation by 85%",
        "Reduced communication gaps by 90%"
      ]
    },
    {
      title: "Sunshine Family Network",
      challenge: "Coordinating communication across 15 centers with consistent messaging and family engagement standards",
      solution: "Deployed unified communication system with standardized messaging, centralized event coordination, and family engagement tracking",
      results: [
        "Unified communication across 15 centers",
        "Improved message consistency by 80%",
        "Enhanced family satisfaction by 90%",
        "Increased event participation by 75%"
      ]
    },
    {
      title: "Little Explorers Global Connect",
      challenge: "Supporting international families with multilingual communication and cultural sensitivity requirements",
      solution: "Developed inclusive communication platform with multi-language support, cultural adaptation, and global family engagement",
      results: [
        "Multilingual support for 20+ languages",
        "Improved international family engagement by 85%",
        "Enhanced cultural inclusion by 80%",
        "Achieved 95% family communication satisfaction"
      ]
    }
  ]

  const integrations = [
    { name: "Mobile Applications", description: "Native iOS and Android parent communication apps" },
    { name: "Email Platforms", description: "Integration with email marketing and communication systems" },
    { name: "SMS Services", description: "Text messaging and emergency notification systems" },
    { name: "Video Conferencing", description: "Virtual meeting and online event platforms" },
    { name: "Social Media", description: "Social media integration for community engagement" },
    { name: "Translation Services", description: "Multi-language communication and translation tools" },
    { name: "Calendar Systems", description: "Event scheduling and calendar synchronization" },
    { name: "Analytics Platforms", description: "Communication analytics and engagement tracking" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6">
              <MessageCircle className="h-8 w-8 text-orange-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Pre-School Parent Communication &
              <span className="block text-orange-600">Engagement</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform family engagement with comprehensive communication platform, real-time updates, 
              and multi-channel connectivity. Achieve 97% parent satisfaction with 92% engagement rate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3">
                <Link href="/demo/pre-school" className="flex items-center">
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
                <span>Family Focused</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-orange-500" />
                <span>Engagement Excellence</span>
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
              Complete Communication Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive parent engagement and family communication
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

      {/* Communication Channels Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Multi-Channel Communication
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive communication options to meet every family's preferences
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {communicationChannels.map((channel, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className={`flex items-center justify-center w-12 h-12 bg-${channel.color}-100 rounded-lg mb-4 mx-auto`}>
                  <channel.icon className={`h-6 w-6 text-${channel.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{channel.title}</h3>
                <p className="text-gray-600 mb-4">{channel.description}</p>
                <ul className="space-y-2">
                  {channel.features.map((feature, idx) => (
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
              Measurable Engagement Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in parent satisfaction and family engagement
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Success Stories from Engaged Communities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading preschools have transformed their family engagement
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
              Connect with essential communication and engagement platforms
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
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
            Strengthen Family-School Partnerships
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Join leading preschools that have transformed their family engagement with comprehensive communication platforms and real-time connectivity
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/pre-school">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-orange-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Engagement Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
