import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { 
  Shield, 
  ArrowRight, 
  CheckCircle,
  Lock,
  Eye,
  Users,
  FileText,
  Database,
  Globe,
  Smartphone,
  Award,
  Target,
  Clock,
  BarChart3,
  Star,
  TrendingUp,
  Zap,
  Play,
  Phone,
  Key,
  AlertTriangle,
  CheckSquare
} from 'lucide-react'

export default function SecurityCompliancePage() {
  const features = [
    {
      icon: Lock,
      title: "Multi-Factor Authentication & SSO",
      description: "Advanced authentication with biometric support, OTP verification, and single sign-on capabilities",
      details: [
        "Biometric authentication (fingerprint, face recognition)",
        "SMS and email-based OTP verification",
        "Google and Microsoft SSO integration",
        "Hardware token support for admin access",
        "Session management with automatic timeout",
        "Failed login attempt monitoring and blocking"
      ]
    },
    {
      icon: Users,
      title: "Role-Based Access Control (RBAC)",
      description: "Granular permission system with customizable roles and hierarchical access management",
      details: [
        "Pre-defined roles (Admin, Teacher, Student, Parent)",
        "Custom role creation with specific permissions",
        "Hierarchical access control by department/class",
        "Time-based access restrictions",
        "IP-based access control and geo-blocking",
        "Temporary access grants with expiration"
      ]
    },
    {
      icon: Database,
      title: "Data Encryption & Protection",
      description: "End-to-end encryption with secure data storage and transmission protocols",
      details: [
        "AES-256 encryption for data at rest",
        "TLS 1.3 for data in transit",
        "Database-level encryption with key rotation",
        "Encrypted backup storage with versioning",
        "Secure file upload and storage",
        "GDPR-compliant data anonymization"
      ]
    },
    {
      icon: Eye,
      title: "Comprehensive Audit Trails",
      description: "Complete activity logging with real-time monitoring and forensic analysis capabilities",
      details: [
        "Real-time user activity monitoring",
        "Detailed audit logs with timestamps",
        "Data access and modification tracking",
        "Login/logout activity with device info",
        "System configuration change logs",
        "Automated anomaly detection and alerts"
      ]
    },
    {
      icon: FileText,
      title: "Compliance Management",
      description: "Built-in compliance frameworks for educational data privacy and regulatory requirements",
      details: [
        "GDPR compliance with data subject rights",
        "FERPA compliance for student records",
        "ISO 27001 security framework alignment",
        "SOC 2 Type II compliance reporting",
        "Regular compliance audits and assessments",
        "Automated compliance monitoring and reporting"
      ]
    },
    {
      icon: AlertTriangle,
      title: "Incident Management & Response",
      description: "Automated threat detection with incident response workflows and security monitoring",
      details: [
        "Real-time security threat detection",
        "Automated incident response workflows",
        "Security incident ticketing and tracking",
        "Breach notification automation",
        "Forensic analysis and evidence collection",
        "Post-incident analysis and remediation"
      ]
    }
  ]

  const securityCertifications = [
    {
      name: "ISO 27001",
      description: "Information Security Management System certification",
      icon: Award,
      status: "Certified"
    },
    {
      name: "SOC 2 Type II",
      description: "Security, availability, and confidentiality controls",
      icon: CheckSquare,
      status: "Compliant"
    },
    {
      name: "GDPR",
      description: "General Data Protection Regulation compliance",
      icon: Shield,
      status: "Compliant"
    },
    {
      name: "FERPA",
      description: "Family Educational Rights and Privacy Act",
      icon: FileText,
      status: "Compliant"
    }
  ]

  const securityMetrics = [
    {
      title: "99.9% Uptime",
      description: "Guaranteed system availability with redundant infrastructure",
      icon: Target,
      metric: "99.9%"
    },
    {
      title: "Zero Breaches",
      description: "No security incidents in 5+ years of operation",
      icon: Shield,
      metric: "0"
    },
    {
      title: "24/7 Monitoring",
      description: "Round-the-clock security monitoring and threat detection",
      icon: Eye,
      metric: "24/7"
    },
    {
      title: "< 1 Min Response",
      description: "Average incident detection and response time",
      icon: Clock,
      metric: "< 1 Min"
    }
  ]

  const complianceFeatures = [
    {
      title: "Data Privacy Rights",
      description: "Complete GDPR compliance with data subject rights management",
      features: ["Right to access", "Right to rectification", "Right to erasure", "Data portability"]
    },
    {
      title: "Student Record Protection",
      description: "FERPA-compliant student information management",
      features: ["Directory information control", "Educational record access", "Consent management", "Disclosure tracking"]
    },
    {
      title: "Security Framework",
      description: "ISO 27001 aligned security management system",
      features: ["Risk assessment", "Security policies", "Incident management", "Continuous monitoring"]
    },
    {
      title: "Audit & Reporting",
      description: "SOC 2 compliant controls and reporting",
      features: ["Control testing", "Compliance reporting", "Third-party audits", "Remediation tracking"]
    }
  ]

  const useCases = [
    {
      title: "International School Network",
      challenge: "Managing student data across multiple countries with varying privacy regulations",
      solution: "Implemented comprehensive compliance framework with region-specific data handling",
      results: [
        "100% GDPR compliance across EU operations",
        "Successful regulatory audits in 5 countries",
        "Zero data privacy violations",
        "Reduced compliance costs by 60%"
      ]
    },
    {
      title: "Government School System",
      challenge: "Meeting strict government security requirements for sensitive student data",
      solution: "Deployed enhanced security controls with government-grade encryption and monitoring",
      results: [
        "Achieved government security certification",
        "Implemented zero-trust security model",
        "Reduced security incidents by 95%",
        "Passed all security audits with zero findings"
      ]
    }
  ]

  const integrations = [
    { name: "Active Directory", description: "Enterprise identity and access management integration" },
    { name: "SIEM Systems", description: "Security information and event management platforms" },
    { name: "Antivirus Solutions", description: "Enterprise antivirus and malware protection" },
    { name: "Backup Systems", description: "Automated backup and disaster recovery solutions" },
    { name: "VPN Services", description: "Secure remote access and network protection" },
    { name: "Compliance Tools", description: "Automated compliance monitoring and reporting" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-6">
              <Shield className="h-8 w-8 text-indigo-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
              Security & Compliance
              <span className="block text-indigo-600">Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Protect your school's sensitive data with bank-grade security, comprehensive compliance frameworks, 
              and 24/7 monitoring. Achieve 99.9% uptime with zero security breaches.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3">
                <Link href="/demo/school-management" className="flex items-center">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" className="border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-3">
                <Link href="/contact">Security Assessment</Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-500" />
                <span>ISO 27001 Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span>SOC 2 Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckSquare className="h-5 w-5 text-blue-500" />
                <span>GDPR Compliant</span>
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
              Enterprise-Grade Security Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive security controls designed specifically for educational institutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4">
                  <feature.icon className="h-6 w-6 text-indigo-600" />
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

      {/* Security Metrics Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Proven Security Track Record
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our security metrics demonstrate our commitment to protecting your data
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {securityMetrics.map((metric, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <div className="text-3xl font-medium text-indigo-600 mb-2">{metric.metric}</div>
                <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4 mx-auto">
                  <metric.icon className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{metric.title}</h3>
                <p className="text-gray-600 text-sm">{metric.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Security Certifications & Compliance
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Independently verified security standards and compliance frameworks
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {securityCertifications.map((cert, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4 mx-auto">
                  <cert.icon className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{cert.name}</h3>
                <p className="text-gray-600 mb-3">{cert.description}</p>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-normal bg-green-100 text-green-800">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  {cert.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
              Comprehensive Compliance Framework
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built-in compliance controls for educational data privacy and security regulations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {complianceFeatures.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.features.map((item, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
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
              Security Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How leading institutions have strengthened their security posture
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
              Security Integrations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with enterprise security tools and systems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-start p-4 bg-white rounded-lg shadow">
                <Zap className="h-6 w-6 text-indigo-500 mt-1 mr-3 flex-shrink-0" />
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
      <section className="py-20 px-4 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
            Secure Your School's Data Today
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of schools that trust our enterprise-grade security to protect their most sensitive data
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-3">
              <Link href="/demo/school-management">Start Security Assessment</Link>
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-indigo-700 px-8 py-3">
              <Link href="/contact" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Security Expert
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
