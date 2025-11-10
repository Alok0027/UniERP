import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  BookOpen, 
  ArrowRight, 
  CheckCircle,
  Brain,
  Palette,
  Music,
  Target,
  BarChart3,
  Clock,
  Award,
  TrendingUp,
  Star,
  Phone,
  Zap,
  Heart,
  Users,
  Globe,
  Settings,
  Database,
  Shield,
  Calendar,
  FileText,
  Smile,
  Camera,
  Play
} from 'lucide-react'

export default function LearningPage() {
  const features = [
    {
      icon: Brain,
      title: "Cognitive Development Programs",
      description: "Age-appropriate cognitive development activities with problem-solving, memory enhancement, and critical thinking skills",
      details: [
        "Problem-solving activities and logical thinking exercises",
        "Memory enhancement games and cognitive challenges",
        "Pattern recognition and sequencing activities",
        "Critical thinking and decision-making skill development",
        "Attention span building and focus improvement exercises",
        "Executive function development and self-regulation training"
      ]
    },
    {
      icon: Palette,
      title: "Creative Arts & Expression",
      description: "Comprehensive creative development with art, craft, music, and dramatic play activities",
      details: [
        "Art and craft activities with various mediums and techniques",
        "Music and rhythm development with instruments and songs",
        "Dramatic play and storytelling for imagination development",
        "Creative writing and early literacy skill building",
        "Dance and movement activities for physical expression",
        "Digital creativity and basic technology integration"
      ]
    },
    {
      icon: BookOpen,
      title: "Language & Literacy Development",
      description: "Complete language development program with reading readiness, vocabulary building, and communication skills",
      details: [
        "Phonics and early reading skill development",
        "Vocabulary building through interactive activities",
        "Listening and comprehension skill enhancement",
        "Speaking and communication confidence building",
        "Pre-writing skills and fine motor development",
        "Multilingual support and cultural language exposure"
      ]
    },
    {
      icon: Target,
      title: "STEM Learning Foundation",
      description: "Early STEM education with hands-on experiments, mathematical concepts, and scientific exploration",
      details: [
        "Basic mathematical concepts through play and exploration",
        "Science experiments and nature discovery activities",
        "Technology integration with age-appropriate tools",
        "Engineering challenges and building activities",
        "Mathematical reasoning and number sense development",
        "Scientific observation and inquiry skill building"
      ]
    },
    {
      icon: Users,
      title: "Social & Emotional Learning",
      description: "Comprehensive social-emotional development with relationship skills, empathy building, and emotional regulation",
      details: [
        "Emotional recognition and regulation skill development",
        "Social interaction and friendship building activities",
        "Empathy and kindness cultivation exercises",
        "Conflict resolution and problem-solving skills",
        "Self-confidence and independence building",
        "Cultural awareness and diversity appreciation"
      ]
    },
    {
      icon: Play,
      title: "Play-Based Learning Integration",
      description: "Structured play-based learning with educational games, outdoor activities, and experiential learning",
      details: [
        "Educational games and interactive learning activities",
        "Outdoor exploration and nature-based learning",
        "Sensory play and tactile learning experiences",
        "Role-playing and imaginative play scenarios",
        "Physical activity integration with learning objectives",
        "Free play and child-directed learning opportunities"
      ]
    }
  ]

  const learningAreas = [
    {
      title: "Language Arts",
      description: "Reading, writing, and communication skills",
      features: ["Phonics", "Vocabulary", "Storytelling", "Pre-writing"],
      icon: BookOpen,
      color: "green"
    },
    {
      title: "Mathematics",
      description: "Number sense and mathematical reasoning",
      features: ["Counting", "Patterns", "Shapes", "Measurement"],
      icon: Target,
      color: "blue"
    },
    {
      title: "Science",
      description: "Scientific exploration and discovery",
      features: ["Experiments", "Nature study", "Observation", "Inquiry"],
      icon: Brain,
      color: "purple"
    },
    {
      title: "Creative Arts",
      description: "Artistic expression and creativity",
      features: ["Art", "Music", "Drama", "Movement"],
      icon: Palette,
      color: "orange"
    }
  ]

  const benefits = [
    {
      title: "95% School Readiness",
      description: "Children achieving kindergarten readiness milestones",
      icon: Target,
      metric: "95%"
    },
    {
      title: "Development Growth",
      description: "Accelerated cognitive and social development",
      icon: TrendingUp,
      metric: "85%"
    },
    {
      title: "Parent Satisfaction",
      description: "High satisfaction with learning programs and progress",
      icon: Heart,
      metric: "4.9/5"
    },
    {
      title: "Learning Engagement",
      description: "Active participation and enthusiasm for learning",
      icon: Smile,
      metric: "98%"
    }
  ]

  const useCases = [
    {
      title: "Bright Minds Early Learning Center",
      challenge: "Implementing comprehensive early learning curriculum for 300+ children with diverse developmental needs and learning styles",
      solution: "Deployed integrated learning management system with play-based curriculum, developmental tracking, and personalized learning paths",
      results: [
        "Enhanced learning outcomes for 300+ children",
        "Improved school readiness by 90%",
        "Increased parent engagement by 80%",
        "Achieved 95% developmental milestone success"
      ]
    },
    {
      title: "Little Scholars Montessori Network",
      challenge: "Standardizing Montessori-based learning across 20 centers while maintaining individualized learning approaches",
      solution: "Implemented adaptive learning platform with Montessori methodology integration, progress tracking, and teacher collaboration tools",
      results: [
        "Standardized quality across 20 centers",
        "Improved learning consistency by 85%",
        "Enhanced teacher collaboration by 70%",
        "Increased child independence by 75%"
      ]
    },
    {
      title: "Rainbow Kids Development Center",
      challenge: "Supporting children with special needs through inclusive learning programs with therapeutic integration",
      solution: "Developed specialized learning system with therapeutic support, individualized education plans, and family collaboration",
      results: [
        "Successful inclusion for 150+ children with special needs",
        "Improved developmental outcomes by 80%",
        "Enhanced family satisfaction by 90%",
        "Achieved therapeutic goal success rate of 85%"
      ]
    }
  ]

  const integrations = [
    { name: "Assessment Tools", description: "Developmental assessment and milestone tracking integration" },
    { name: "Parent Apps", description: "Mobile apps for parent engagement and progress sharing" },
    { name: "Learning Platforms", description: "Educational content and interactive learning tools" },
    { name: "Documentation Systems", description: "Learning portfolio and progress documentation" },
    { name: "Communication Tools", description: "Teacher-parent communication and collaboration platforms" },
    { name: "Therapeutic Services", description: "Integration with speech, occupational, and physical therapy" },
    { name: "Curriculum Resources", description: "Educational resource libraries and activity databases" },
    { name: "Analytics Platforms", description: "Learning analytics and developmental progress tracking" }
  ]

  const learningFeatures = [
    "Age-appropriate cognitive development programs",
    "Creative arts and expression activities",
    "Language and literacy skill development",
    "STEM learning foundation building",
    "Social and emotional learning integration",
    "Play-based learning methodology",
    "Individualized learning path creation",
    "Comprehensive progress tracking and assessment"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
              <BookOpen className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Pre-School Early Learning &
              <span className="block text-green-600">Development</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform early childhood education with comprehensive learning programs, developmental tracking, 
              and play-based methodology. Achieve 95% school readiness with 85% development growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                <Link href="/demo/pre-school" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-3">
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
                <span>Child Development</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-green-500" />
                <span>Play-Based Learning</span>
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
              Complete Early Learning Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for comprehensive early childhood education and development
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-green-600" />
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

      {/* Learning Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Advanced Learning Features
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive early childhood education capabilities for modern preschool operations
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {learningFeatures.map((feature, index) => (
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
                  <h4 className="font-semibold text-gray-900 mb-2">Learning Excellence Metrics</h4>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <Brain className="h-12 w-12 text-green-400 mx-auto mb-4" />
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">School Readiness:</span>
                        <span className="font-semibold text-green-600">95%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Development Growth:</span>
                        <span className="font-semibold text-blue-600">85%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Parent Satisfaction:</span>
                        <span className="font-semibold text-purple-600">4.9/5</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Engagement:</span>
                        <span className="font-semibold text-orange-600">98%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Areas Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Core Learning Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive curriculum covering all essential early childhood development areas
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {learningAreas.map((area, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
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
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Measurable Learning Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable improvements in child development and learning outcomes
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-medium text-green-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-green-600" />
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
              Success Stories from Leading Preschools
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How premier early childhood centers have transformed their learning programs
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
              Connect with essential early learning and child development systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
                <Zap className="h-6 w-6 text-green-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-green-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Transform Early Childhood Learning
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join leading preschools that have revolutionized their learning programs with comprehensive development tracking and play-based methodology
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/pre-school">Start Free 30-Day Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-green-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Learning Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
