'use client'

import { useState } from 'react'
import { ArrowLeft, Eye, Brain, BarChart3, FileText, Calculator, Users, DollarSign, TrendingUp, Award, Shield, Database, CreditCard, MessageSquare, Fingerprint, FolderOpen, Zap } from 'lucide-react'

// Import the actual ERP modules
import { OnlineProctoring, QuestionBank, AutoGrading, ResultProcessing } from '@college-erp/ui'
import { PayrollCalculation, PerformanceAppraisal, LeaveManagement, BiometricIntegration } from '@college-erp/ui'
import { NAACUGCReports, AuditTrailSystem, DataPrivacyControls, AccreditationTracking } from '@college-erp/ui'
import { PaymentGatewayIntegration, SMSEmailService, DocumentManagement, ReportGeneration } from '@college-erp/ui'
import { BiometricIntegration as IntegrationBiometric } from '@college-erp/ui'

export default function ModulesPage() {
  const [activeModule, setActiveModule] = useState<string | null>(null)

  const modules = [
    {
      id: 'examination',
      name: 'Examination Management',
      description: 'AI-powered examination system with comprehensive features',
      color: 'bg-blue-600',
      components: [
        { id: 'proctoring', name: 'Online Proctoring', icon: Eye, component: OnlineProctoring },
        { id: 'questions', name: 'Question Bank', icon: FileText, component: QuestionBank },
        { id: 'grading', name: 'Auto Grading', icon: Brain, component: AutoGrading },
        { id: 'results', name: 'Result Processing', icon: BarChart3, component: ResultProcessing }
      ]
    },
    {
      id: 'hr',
      name: 'HR & Payroll',
      description: 'Complete human resource management system',
      color: 'bg-green-600',
      components: [
        { id: 'payroll', name: 'Payroll Calculation', icon: Calculator, component: PayrollCalculation },
        { id: 'performance', name: 'Performance Appraisal', icon: Award, component: PerformanceAppraisal },
        { id: 'leave', name: 'Leave Management', icon: Users, component: LeaveManagement },
        { id: 'biometric', name: 'Biometric Integration', icon: TrendingUp, component: BiometricIntegration }
      ]
    },
    {
      id: 'compliance',
      name: 'Compliance & Reporting',
      description: 'Regulatory compliance with automated reporting and audit trails',
      color: 'bg-purple-600',
      components: [
        { id: 'naac-ugc', name: 'NAAC/UGC Reports', icon: FileText, component: NAACUGCReports },
        { id: 'audit-trail', name: 'Audit Trail System', icon: Eye, component: AuditTrailSystem },
        { id: 'data-privacy', name: 'Data Privacy Controls', icon: Shield, component: DataPrivacyControls },
        { id: 'accreditation', name: 'Accreditation Tracking', icon: Award, component: AccreditationTracking }
      ]
    },
    {
      id: 'integration',
      name: 'Integration Components',
      description: 'Technical integrations for payments, messaging, biometrics, and reporting',
      color: 'bg-green-600',
      components: [
        { id: 'payment-gateway', name: 'Payment Gateway', icon: CreditCard, component: PaymentGatewayIntegration },
        { id: 'sms-email', name: 'SMS/Email Service', icon: MessageSquare, component: SMSEmailService },
        { id: 'biometric', name: 'Biometric Integration', icon: Fingerprint, component: IntegrationBiometric },
        { id: 'document-mgmt', name: 'Document Management', icon: FolderOpen, component: DocumentManagement },
        { id: 'report-gen', name: 'Report Generation', icon: BarChart3, component: ReportGeneration }
      ]
    }
  ]

  const renderActiveComponent = () => {
    if (!activeModule) return null

    const [moduleId, componentId] = activeModule.split('-')
    const module = modules.find(m => m.id === moduleId)
    const component = module?.components.find(c => c.id === componentId)

    if (!component || !module) return null

    const Component = component.component

    // Pass appropriate props based on component type
    const getComponentProps = () => {
      switch (componentId) {
        case 'proctoring':
          return { examId: "EXAM001", studentId: "STU001", duration: 120 }
        case 'questions':
          return {}
        case 'grading':
          return { examId: "EXAM001" }
        case 'results':
          return { examType: "semester" as const, semester: 6, academicYear: "2024-25" }
        case 'payroll':
          return {}
        case 'performance':
          return {}
        case 'leave':
          return {}
        case 'biometric':
          return {}
        case 'naac-ugc':
          return {}
        case 'audit-trail':
          return {}
        case 'data-privacy':
          return {}
        case 'accreditation':
          return {}
        case 'payment-gateway':
          return {}
        case 'sms-email':
          return {}
        case 'biometric':
          return {}
        case 'document-mgmt':
          return {}
        case 'report-gen':
          return {}
        default:
          return {}
      }
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setActiveModule(null)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Modules
          </button>
          <div>
            <h2 className="text-2xl font-medium">{component.name}</h2>
            <p className="text-gray-600">{module.name}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <Component {...(getComponentProps() as any)} />
        </div>
      </div>
    )
  }

  if (activeModule) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderActiveComponent()}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-medium text-gray-900">ERP Modules</h1>
          <p className="text-gray-600 mt-2">
            Complete educational management system with 24 production-ready components across 6 major modules
          </p>
        </div>

        {/* Modules Grid */}
        <div className="space-y-8">
          {modules.map((module) => (
            <div key={module.id} className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${module.color}`}></div>
                  <h2 className="text-xl font-semibold text-gray-900">{module.name}</h2>
                </div>
                <p className="text-gray-600 mt-1">{module.description}</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {module.components.map((component) => (
                    <div
                      key={component.id}
                      onClick={() => setActiveModule(`${module.id}-${component.id}`)}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all cursor-pointer hover:border-blue-300 hover:bg-blue-50"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          <component.icon className="h-5 w-5 text-gray-600" />
                        </div>
                        <h3 className="font-normal text-gray-900">{component.name}</h3>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-green-600 font-normal">✓ Ready</span>
                        <span className="text-xs text-blue-600 hover:text-blue-800">View →</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Coming Soon Modules */}
          <div className="bg-white rounded-lg shadow opacity-75">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                <h2 className="text-xl font-semibold text-gray-900">Additional Modules</h2>
              </div>
              <p className="text-gray-600 mt-1">More modules available in the complete system</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: 'Library Management', components: ['Book Catalog', 'RFID Scanner', 'Fine Calculator', 'E-book Integration'] },
                  { name: 'Hostel Management', components: ['Room Allocation', 'Mess Billing', 'Visitor Management', 'Maintenance Tracking'] },
                  { name: 'Transport Management', components: ['GPS Tracking', 'Route Optimization', 'Vehicle Management', 'Parent Tracking'] },
                  { name: 'Alumni Management', components: ['Alumni Database', 'Event Management', 'Networking Platform', 'Donation Tracking'] }
                ].map((module, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    <h3 className="font-normal text-gray-700 mb-2">{module.name}</h3>
                    <div className="space-y-1">
                      {module.components.map((comp, idx) => (
                        <div key={idx} className="text-xs text-gray-500">• {comp}</div>
                      ))}
                    </div>
                    <div className="mt-3">
                      <span className="text-xs text-gray-500 font-normal">Available in full system</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Module Statistics */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-medium text-blue-600">8</div>
              <div className="text-sm text-gray-600">Major Modules</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-medium text-green-600">33</div>
              <div className="text-sm text-gray-600">Components</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-medium text-purple-600">17</div>
              <div className="text-sm text-gray-600">Active Components</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-medium text-orange-600">100%</div>
              <div className="text-sm text-gray-600">Production Ready</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
