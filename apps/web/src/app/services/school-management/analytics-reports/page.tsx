import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  BarChart3, 
  ArrowRight, 
  CheckCircle,
  TrendingUp,
  PieChart,
  LineChart,
  Users,
  GraduationCap,
  DollarSign,
  Calendar,
  FileText,
  Download,
  Eye,
  Target,
  Clock,
  Award,
  Star,
  Zap,
  Play,
  Phone,
  Brain,
  Filter,
  Share
} from 'lucide-react'

export default function AnalyticsReportsPage() {
  const features = [
    {
      icon: TrendingUp,
      title: "Real-time Performance Dashboards",
      description: "Interactive dashboards with live data visualization and customizable widgets for instant insights",
      details: [
        "Real-time student performance tracking",
        "Live attendance and engagement metrics",
        "Financial performance indicators",
        "Staff productivity analytics",
        "Customizable dashboard widgets",
        "Mobile-responsive dashboard design"
      ]
    },
    {
      icon: FileText,
      title: "Custom Report Builder",
      description: "Drag-and-drop report builder with advanced filtering and scheduling capabilities",
      details: [
        "Drag-and-drop report creation interface",
        "Advanced filtering and grouping options",
        "Automated report scheduling and delivery",
        "Custom report templates library",
        "Multi-format export (PDF, Excel, CSV)",
        "Report sharing and collaboration tools"
      ]
    },
    {
      icon: Brain,
      title: "AI-Powered Predictive Analytics",
      description: "Machine learning algorithms for student performance prediction and early intervention alerts",
      details: [
        "Student performance prediction models",
        "Early warning system for at-risk students",
        "Attendance pattern analysis and forecasting",
        "Financial trend prediction and budgeting",
        "Resource optimization recommendations",
        "Automated insight generation and alerts"
      ]
    },
    {
      icon: Users,
      title: "Student Performance Analytics",
      description: "Comprehensive student analytics with individual and cohort performance tracking",
      details: [
        "Individual student progress tracking",
        "Class and grade-level performance comparison",
        "Subject-wise performance analysis",
        "Learning outcome achievement tracking",
        "Behavioral pattern analysis",
        "Parent engagement correlation metrics"
      ]
    },
    {
      icon: DollarSign,
      title: "Financial Analytics & Budgeting",
      description: "Complete financial insights with budget tracking, revenue analysis, and cost optimization",
      details: [
        "Revenue and expense tracking dashboards",
        "Budget vs actual performance analysis",
        "Fee collection efficiency metrics",
        "Cost per student calculations",
        "Financial forecasting and projections",
        "Profitability analysis by program/grade"
      ]
    },
    {
      icon: Calendar,
      title: "Operational Analytics",
      description: "Comprehensive operational metrics covering attendance, resource utilization, and efficiency",
      details: [
        "Attendance trends and pattern analysis",
        "Teacher workload and efficiency metrics",
        "Classroom and resource utilization rates",
        "Administrative process efficiency",
        "Parent-teacher communication analytics",
        "Event and activity participation tracking"
      ]
    }
  ]

  const reportTypes = [
    {
      title: "Academic Reports",
      description: "Comprehensive academic performance and progress reports",
      features: ["Grade reports", "Progress cards", "Subject analysis", "Learning outcomes"],
      icon: GraduationCap
    },
    {
      title: "Financial Reports",
      description: "Detailed financial analysis and budget tracking reports",
      features: ["Revenue analysis", "Expense tracking", "Budget reports", "Fee collection"],
      icon: DollarSign
    },
    {
      title: "Attendance Reports",
      description: "Student and staff attendance tracking and analysis",
      features: ["Daily attendance", "Monthly summaries", "Trend analysis", "Defaulter reports"],
      icon: Calendar
    },
    {
      title: "Operational Reports",
      description: "School operations and administrative efficiency reports",
      features: ["Resource utilization", "Staff performance", "Process efficiency", "Compliance reports"],
      icon: BarChart3
    }
  ]

  const benefits = [
    {
      title: "Data-Driven Decisions",
      description: "Make informed decisions with comprehensive analytics and insights",
      icon: Brain,
      metric: "85%"
    },
    {
      title: "Time Savings",
      description: "Reduce report generation time from hours to minutes",
      icon: Clock,
      metric: "90%"
    },
    {
      title: "Performance Improvement",
      description: "Schools see measurable improvement in student outcomes",
      icon: TrendingUp,
      metric: "25%"
    },
    {
      title: "Cost Optimization",
      description: "Identify cost savings opportunities through detailed analysis",
      icon: Target,
      metric: "15%"
    }
  ]

  const useCases = [
    {
      title: "Cambridge International Schools",
      challenge: "Tracking student performance across multiple assessment criteria and international standards",
      solution: "Implemented comprehensive analytics platform with custom KPIs and predictive modeling",
      results: [
        "Improved student performance prediction accuracy by 40%",
        "Reduced report generation time by 85%",
        "Increased parent engagement through data transparency",
        "Enhanced teacher effectiveness with performance insights"
      ]
    },
    {
      title: "State Education Department",
      challenge: "Managing performance data for 500+ schools with standardized reporting requirements",
      solution: "Deployed centralized analytics platform with automated compliance reporting",
      results: [
        "Standardized reporting across all schools",
        "Reduced compliance reporting time by 70%",
        "Improved data accuracy and consistency",
        "Enhanced policy decision-making with district-wide insights"
      ]
    },
    {
      title: "Private School Chain",
      challenge: "Comparing performance across 50+ branches with different demographics and resources",
      solution: "Implemented multi-branch analytics with benchmarking and best practice identification",
      results: [
        "Identified top-performing practices for replication",
        "Improved underperforming branches by 30%",
        "Optimized resource allocation across branches",
        "Enhanced franchise support with data-driven insights"
      ]
    }
  ]

  const integrations = [
    { name: "Google Analytics", description: "Website and digital engagement tracking" },
    { name: "Microsoft Power BI", description: "Advanced business intelligence and visualization" },
    { name: "Tableau", description: "Professional data visualization and analysis" },
    { name: "Excel/Google Sheets", description: "Seamless data export and manipulation" },
    { name: "SMS/Email APIs", description: "Automated report delivery and alerts" },
    { name: "Learning Management Systems", description: "Academic data integration and analysis" },
    { name: "Financial Systems", description: "Accounting and financial data integration" },
    { name: "Government Portals", description: "Automated compliance and regulatory reporting" }
  ]

  const dashboardFeatures = [
    "Real-time data visualization",
    "Customizable widget layouts",
    "Interactive charts and graphs",
    "Drill-down capabilities",
    "Mobile-responsive design",
    "Role-based access control",
    "Automated data refresh",
    "Export and sharing options"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Analytics & Reports
              <span className="block text-purple-600">Dashboard</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your school data into actionable insights with AI-powered analytics, real-time dashboards, 
              and comprehensive reporting. Make data-driven decisions that improve student outcomes by 25%.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
                <Link href="/demo/school-management" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50 px-8 py-3">
                <Link href="/contact">View Demo Dashboard</Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span>4.8/5 User Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-500" />
                <span>AI-Powered Insights</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                <span>Education Analytics Leader</span>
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
              Comprehensive Analytics Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to transform your school data into actionable insights
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-purple-600" />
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

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Measurable Impact on School Performance
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See the quantifiable benefits schools achieve with our analytics platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-medium text-purple-600 mb-2">{benefit.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4 mx-auto">
                  <benefit.icon className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Report Types Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Report Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Generate detailed reports across all aspects of your school operations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reportTypes.map((type, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4 mx-auto">
                  <type.icon className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{type.title}</h3>
                <p className="text-gray-600 mb-4">{type.description}</p>
                <ul className="space-y-2">
                  {type.features.map((feature, idx) => (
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

      {/* Dashboard Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-6">
                Interactive Dashboard Features
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Powerful dashboard capabilities that put all your school data at your fingertips
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {dashboardFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-gray-900">Student Performance</h4>
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
                <div className="bg-gray-100 rounded-lg h-32 flex items-center justify-center">
                  <BarChart3 className="h-16 w-16 text-purple-400" />
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-medium text-purple-600">92%</div>
                    <div className="text-sm text-gray-600">Pass Rate</div>
                  </div>
                  <div>
                    <div className="text-2xl font-medium text-green-600">8.4</div>
                    <div className="text-sm text-gray-600">Avg Grade</div>
                  </div>
                  <div>
                    <div className="text-2xl font-medium text-blue-600">95%</div>
                    <div className="text-sm text-gray-600">Attendance</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Analytics Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading schools have transformed their decision-making with data analytics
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
              Powerful Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with popular analytics tools and data sources
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
                <Zap className="h-6 w-6 text-purple-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Turn Your School Data into Actionable Insights
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of schools using our analytics platform to make data-driven decisions and improve student outcomes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-management">Start Free Analytics Trial</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-purple-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Play className="mr-2 h-5 w-5" />
                Watch Analytics Demo
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
