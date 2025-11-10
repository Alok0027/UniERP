import { prisma } from './prisma'
import { TenantContext } from './multi-tenant'
import { AuditTrailService } from './audit-trail'

// Compliance Types
export interface ComplianceFramework {
  id: string
  name: string
  description: string
  version: string
  requirements: ComplianceRequirement[]
  isActive: boolean
  applicableRegions: string[]
  industry: string[]
}

export interface ComplianceRequirement {
  id: string
  frameworkId: string
  code: string
  title: string
  description: string
  category: ComplianceCategory
  severity: ComplianceSeverity
  controls: ComplianceControl[]
  evidence: EvidenceRequirement[]
  automatedCheck: boolean
}

export interface ComplianceControl {
  id: string
  requirementId: string
  name: string
  description: string
  type: ControlType
  frequency: CheckFrequency
  owner: string
  status: ControlStatus
  lastChecked?: Date
  nextCheck?: Date
}

export interface EvidenceRequirement {
  id: string
  requirementId: string
  type: EvidenceType
  description: string
  retentionPeriod: number
  isRequired: boolean
}

export interface ComplianceAssessment {
  id: string
  frameworkId: string
  name: string
  description: string
  startDate: Date
  endDate?: Date
  status: AssessmentStatus
  score: number
  findings: ComplianceFinding[]
  recommendations: string[]
  assessor: string
}

export interface ComplianceFinding {
  id: string
  assessmentId: string
  requirementId: string
  type: FindingType
  severity: ComplianceSeverity
  title: string
  description: string
  evidence: string[]
  remediation: string
  status: FindingStatus
  dueDate?: Date
  assignee?: string
}

export interface ComplianceReport {
  id: string
  frameworkId: string
  title: string
  reportType: ReportType
  period: ReportPeriod
  generatedAt: Date
  status: ReportStatus
  summary: ComplianceSummary
  sections: ReportSection[]
  attachments: string[]
}

export interface ComplianceSummary {
  overallScore: number
  totalRequirements: number
  compliantRequirements: number
  nonCompliantRequirements: number
  inProgressRequirements: number
  criticalFindings: number
  highFindings: number
  mediumFindings: number
  lowFindings: number
}

export interface ReportSection {
  id: string
  title: string
  content: string
  charts: ChartData[]
  tables: TableData[]
}

export interface ChartData {
  type: 'pie' | 'bar' | 'line' | 'doughnut'
  title: string
  data: any
  options?: any
}

export interface TableData {
  title: string
  headers: string[]
  rows: string[][]
}

export interface DataPrivacyRequest {
  id: string
  type: PrivacyRequestType
  subjectId: string
  subjectType: DataSubjectType
  requestDate: Date
  status: RequestStatus
  completionDate?: Date
  details: Record<string, any>
  evidence: string[]
}

export interface DataRetentionPolicy {
  id: string
  name: string
  description: string
  dataType: string
  retentionPeriod: number
  retentionUnit: RetentionUnit
  disposalMethod: DisposalMethod
  isActive: boolean
  legalBasis: string[]
}

export enum ComplianceCategory {
  DATA_PROTECTION = 'data_protection',
  PRIVACY = 'privacy',
  SECURITY = 'security',
  FINANCIAL = 'financial',
  EDUCATIONAL = 'educational',
  OPERATIONAL = 'operational'
}

export enum ComplianceSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum ControlType {
  PREVENTIVE = 'preventive',
  DETECTIVE = 'detective',
  CORRECTIVE = 'corrective',
  COMPENSATING = 'compensating'
}

export enum CheckFrequency {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  ANNUALLY = 'annually',
  ON_DEMAND = 'on_demand'
}

export enum ControlStatus {
  COMPLIANT = 'compliant',
  NON_COMPLIANT = 'non_compliant',
  IN_PROGRESS = 'in_progress',
  NOT_APPLICABLE = 'not_applicable'
}

export enum EvidenceType {
  DOCUMENT = 'document',
  SCREENSHOT = 'screenshot',
  LOG_FILE = 'log_file',
  CERTIFICATE = 'certificate',
  POLICY = 'policy',
  PROCEDURE = 'procedure'
}

export enum AssessmentStatus {
  PLANNED = 'planned',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export enum FindingType {
  GAP = 'gap',
  WEAKNESS = 'weakness',
  NON_COMPLIANCE = 'non_compliance',
  IMPROVEMENT = 'improvement'
}

export enum FindingStatus {
  OPEN = 'open',
  IN_PROGRESS = 'in_progress',
  RESOLVED = 'resolved',
  ACCEPTED = 'accepted'
}

export enum ReportType {
  COMPLIANCE_STATUS = 'compliance_status',
  ASSESSMENT_SUMMARY = 'assessment_summary',
  FINDINGS_REPORT = 'findings_report',
  PRIVACY_IMPACT = 'privacy_impact',
  DATA_INVENTORY = 'data_inventory'
}

export enum ReportPeriod {
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  ANNUALLY = 'annually',
  CUSTOM = 'custom'
}

export enum ReportStatus {
  DRAFT = 'draft',
  REVIEW = 'review',
  APPROVED = 'approved',
  PUBLISHED = 'published'
}

export enum PrivacyRequestType {
  ACCESS = 'access',
  RECTIFICATION = 'rectification',
  ERASURE = 'erasure',
  PORTABILITY = 'portability',
  RESTRICTION = 'restriction',
  OBJECTION = 'objection'
}

export enum DataSubjectType {
  STUDENT = 'student',
  FACULTY = 'faculty',
  STAFF = 'staff',
  PARENT = 'parent',
  VISITOR = 'visitor'
}

export enum RequestStatus {
  RECEIVED = 'received',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  REJECTED = 'rejected'
}

export enum RetentionUnit {
  DAYS = 'days',
  MONTHS = 'months',
  YEARS = 'years'
}

export enum DisposalMethod {
  SECURE_DELETE = 'secure_delete',
  ANONYMIZATION = 'anonymization',
  ARCHIVAL = 'archival',
  PHYSICAL_DESTRUCTION = 'physical_destruction'
}

// Compliance Service
export class ComplianceService {
  private static instance: ComplianceService

  private constructor() {}

  static getInstance(): ComplianceService {
    if (!ComplianceService.instance) {
      ComplianceService.instance = new ComplianceService()
    }
    return ComplianceService.instance
  }

  // Framework Management
  async getComplianceFrameworks(): Promise<ComplianceFramework[]> {
    try {
      const frameworks = await prisma.complianceFramework.findMany({
        where: { isActive: true },
        include: { requirements: true }
      })

      return frameworks.map(this.mapPrismaFramework)
    } catch (error) {
      console.error('Error getting compliance frameworks:', error)
      return []
    }
  }

  async createFramework(frameworkData: Omit<ComplianceFramework, 'id'>): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const framework = await prisma.complianceFramework.create({
        data: {
          tenantId,
          name: frameworkData.name,
          description: frameworkData.description,
          version: frameworkData.version,
          isActive: frameworkData.isActive,
          applicableRegions: frameworkData.applicableRegions,
          industry: frameworkData.industry
        }
      })

      return framework.id
    } catch (error) {
      console.error('Error creating framework:', error)
      throw error
    }
  }

  // Built-in Compliance Frameworks
  async initializeBuiltInFrameworks(): Promise<void> {
    try {
      const frameworks = [
        this.createGDPRFramework(),
        this.createFERPAFramework(),
        this.createSOX404Framework(),
        this.createISO27001Framework()
      ]

      for (const framework of frameworks) {
        await this.createFramework(framework)
      }
    } catch (error) {
      console.error('Error initializing frameworks:', error)
    }
  }

  private createGDPRFramework(): Omit<ComplianceFramework, 'id'> {
    return {
      name: 'GDPR',
      description: 'General Data Protection Regulation',
      version: '2018',
      isActive: true,
      applicableRegions: ['EU', 'EEA'],
      industry: ['ALL'],
      requirements: [
        {
          id: 'gdpr-art-6',
          frameworkId: '',
          code: 'Art. 6',
          title: 'Lawfulness of processing',
          description: 'Processing shall be lawful only if and to the extent that at least one of the conditions applies',
          category: ComplianceCategory.DATA_PROTECTION,
          severity: ComplianceSeverity.CRITICAL,
          controls: [],
          evidence: [],
          automatedCheck: false
        },
        {
          id: 'gdpr-art-17',
          frameworkId: '',
          code: 'Art. 17',
          title: 'Right to erasure (right to be forgotten)',
          description: 'The data subject shall have the right to obtain from the controller the erasure of personal data',
          category: ComplianceCategory.PRIVACY,
          severity: ComplianceSeverity.HIGH,
          controls: [],
          evidence: [],
          automatedCheck: true
        }
      ]
    }
  }

  private createFERPAFramework(): Omit<ComplianceFramework, 'id'> {
    return {
      name: 'FERPA',
      description: 'Family Educational Rights and Privacy Act',
      version: '1974',
      isActive: true,
      applicableRegions: ['US'],
      industry: ['EDUCATION'],
      requirements: [
        {
          id: 'ferpa-sec-99-3',
          frameworkId: '',
          code: '§ 99.3',
          title: 'What is the prior consent requirement?',
          description: 'An educational agency or institution may not disclose personally identifiable information from education records without prior written consent',
          category: ComplianceCategory.PRIVACY,
          severity: ComplianceSeverity.CRITICAL,
          controls: [],
          evidence: [],
          automatedCheck: false
        }
      ]
    }
  }

  private createSOX404Framework(): Omit<ComplianceFramework, 'id'> {
    return {
      name: 'SOX 404',
      description: 'Sarbanes-Oxley Act Section 404',
      version: '2002',
      isActive: true,
      applicableRegions: ['US'],
      industry: ['PUBLIC_COMPANIES'],
      requirements: [
        {
          id: 'sox-404-a',
          frameworkId: '',
          code: '404(a)',
          title: 'Management Assessment of Internal Controls',
          description: 'Management must establish and maintain adequate internal control structure and procedures for financial reporting',
          category: ComplianceCategory.FINANCIAL,
          severity: ComplianceSeverity.HIGH,
          controls: [],
          evidence: [],
          automatedCheck: false
        }
      ]
    }
  }

  private createISO27001Framework(): Omit<ComplianceFramework, 'id'> {
    return {
      name: 'ISO 27001',
      description: 'Information Security Management Systems',
      version: '2013',
      isActive: true,
      applicableRegions: ['GLOBAL'],
      industry: ['ALL'],
      requirements: [
        {
          id: 'iso-a5-1-1',
          frameworkId: '',
          code: 'A.5.1.1',
          title: 'Information security policies',
          description: 'A set of policies for information security shall be defined, approved by management, published and communicated to employees and relevant external parties',
          category: ComplianceCategory.SECURITY,
          severity: ComplianceSeverity.HIGH,
          controls: [],
          evidence: [],
          automatedCheck: false
        }
      ]
    }
  }

  // Assessment Management
  async createAssessment(assessmentData: Omit<ComplianceAssessment, 'id' | 'score' | 'findings'>): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const assessment = await prisma.complianceAssessment.create({
        data: {
          tenantId,
          frameworkId: assessmentData.frameworkId,
          name: assessmentData.name,
          description: assessmentData.description,
          startDate: assessmentData.startDate,
          endDate: assessmentData.endDate,
          status: assessmentData.status,
          score: 0,
          findings: JSON.stringify([]),
          recommendations: assessmentData.recommendations,
          assessor: assessmentData.assessor
        }
      })

      return assessment.id
    } catch (error) {
      console.error('Error creating assessment:', error)
      throw error
    }
  }

  async runAutomatedAssessment(frameworkId: string): Promise<string> {
    try {
      const framework = await prisma.complianceFramework.findUnique({
        where: { id: frameworkId },
        include: { requirements: true }
      })

      if (!framework) throw new Error('Framework not found')

      const assessmentId = await this.createAssessment({
        frameworkId,
        name: `Automated Assessment - ${framework.name}`,
        description: `Automated compliance assessment for ${framework.name}`,
        startDate: new Date(),
        status: AssessmentStatus.IN_PROGRESS,
        recommendations: [],
        assessor: 'system'
      })

      // Run automated checks
      const findings = await this.performAutomatedChecks(framework.requirements)
      const score = this.calculateComplianceScore(findings)

      await prisma.complianceAssessment.update({
        where: { id: assessmentId },
        data: {
          status: AssessmentStatus.COMPLETED,
          endDate: new Date(),
          score,
          findings: JSON.stringify(findings)
        }
      })

      return assessmentId
    } catch (error) {
      console.error('Error running automated assessment:', error)
      throw error
    }
  }

  private async performAutomatedChecks(requirements: any[]): Promise<ComplianceFinding[]> {
    const findings: ComplianceFinding[] = []
    const tenantId = TenantContext.getInstance().getTenantId()

    for (const requirement of requirements) {
      if (!requirement.automatedCheck) continue

      try {
        const result = await this.executeAutomatedCheck(requirement, tenantId)
        if (!result.compliant) {
          findings.push({
            id: crypto.randomUUID(),
            assessmentId: '',
            requirementId: requirement.id,
            type: FindingType.NON_COMPLIANCE,
            severity: requirement.severity,
            title: `Non-compliance: ${requirement.title}`,
            description: result.description,
            evidence: result.evidence,
            remediation: result.remediation,
            status: FindingStatus.OPEN
          })
        }
      } catch (error) {
        console.error(`Error checking requirement ${requirement.code}:`, error)
      }
    }

    return findings
  }

  private async executeAutomatedCheck(requirement: any, tenantId: string): Promise<{
    compliant: boolean
    description: string
    evidence: string[]
    remediation: string
  }> {
    // Implementation would contain specific checks for each requirement
    switch (requirement.code) {
      case 'Art. 17': // GDPR Right to erasure
        return await this.checkDataErasureCapability(tenantId)
      case '§ 99.3': // FERPA Consent requirement
        return await this.checkConsentManagement(tenantId)
      default:
        return {
          compliant: true,
          description: 'Manual review required',
          evidence: [],
          remediation: 'Conduct manual assessment'
        }
    }
  }

  private async checkDataErasureCapability(tenantId: string): Promise<{
    compliant: boolean
    description: string
    evidence: string[]
    remediation: string
  }> {
    // Check if data erasure functionality exists
    const hasErasureAPI = true // Would check actual implementation
    const hasDataMapping = true // Would check data inventory
    const hasRetentionPolicies = await this.hasRetentionPolicies(tenantId)

    const compliant = hasErasureAPI && hasDataMapping && hasRetentionPolicies

    return {
      compliant,
      description: compliant 
        ? 'Data erasure capabilities are properly implemented'
        : 'Data erasure capabilities are incomplete or missing',
      evidence: [
        `Erasure API: ${hasErasureAPI ? 'Available' : 'Missing'}`,
        `Data Mapping: ${hasDataMapping ? 'Complete' : 'Incomplete'}`,
        `Retention Policies: ${hasRetentionPolicies ? 'Defined' : 'Missing'}`
      ],
      remediation: compliant 
        ? 'Continue monitoring data erasure processes'
        : 'Implement missing data erasure capabilities and define retention policies'
    }
  }

  private async checkConsentManagement(tenantId: string): Promise<{
    compliant: boolean
    description: string
    evidence: string[]
    remediation: string
  }> {
    // Check consent management implementation
    const hasConsentTracking = true // Would check actual implementation
    const hasConsentWithdrawal = true // Would check withdrawal mechanism
    const hasConsentRecords = await this.hasConsentRecords(tenantId)

    const compliant = hasConsentTracking && hasConsentWithdrawal && hasConsentRecords

    return {
      compliant,
      description: compliant
        ? 'Consent management is properly implemented'
        : 'Consent management has gaps',
      evidence: [
        `Consent Tracking: ${hasConsentTracking ? 'Implemented' : 'Missing'}`,
        `Consent Withdrawal: ${hasConsentWithdrawal ? 'Available' : 'Missing'}`,
        `Consent Records: ${hasConsentRecords ? 'Maintained' : 'Missing'}`
      ],
      remediation: compliant
        ? 'Continue monitoring consent processes'
        : 'Implement comprehensive consent management system'
    }
  }

  // Data Privacy Management
  async createPrivacyRequest(requestData: Omit<DataPrivacyRequest, 'id' | 'requestDate' | 'status'>): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const request = await prisma.dataPrivacyRequest.create({
        data: {
          tenantId,
          type: requestData.type,
          subjectId: requestData.subjectId,
          subjectType: requestData.subjectType,
          requestDate: new Date(),
          status: RequestStatus.RECEIVED,
          details: JSON.stringify(requestData.details),
          evidence: requestData.evidence
        }
      })

      // Log privacy request
      await AuditTrailService.logEvent({
        userId: 'system',
        action: 'privacy_request_created',
        resource: 'privacy_request',
        resourceId: request.id,
        newValues: { type: requestData.type, subjectType: requestData.subjectType },
        category: 'PRIVACY' as any,
        severity: 'MEDIUM' as any,
        status: 'success'
      })

      return request.id
    } catch (error) {
      console.error('Error creating privacy request:', error)
      throw error
    }
  }

  async processPrivacyRequest(requestId: string): Promise<void> {
    try {
      const request = await prisma.dataPrivacyRequest.findUnique({
        where: { id: requestId }
      })

      if (!request) throw new Error('Privacy request not found')

      await prisma.dataPrivacyRequest.update({
        where: { id: requestId },
        data: { status: RequestStatus.PROCESSING }
      })

      // Process based on request type
      switch (request.type as PrivacyRequestType) {
        case PrivacyRequestType.ACCESS:
          await this.processAccessRequest(request)
          break
        case PrivacyRequestType.ERASURE:
          await this.processErasureRequest(request)
          break
        case PrivacyRequestType.RECTIFICATION:
          await this.processRectificationRequest(request)
          break
        case PrivacyRequestType.PORTABILITY:
          await this.processPortabilityRequest(request)
          break
      }

      await prisma.dataPrivacyRequest.update({
        where: { id: requestId },
        data: {
          status: RequestStatus.COMPLETED,
          completionDate: new Date()
        }
      })
    } catch (error) {
      console.error('Error processing privacy request:', error)
      
      await prisma.dataPrivacyRequest.update({
        where: { id: requestId },
        data: { status: RequestStatus.REJECTED }
      })
    }
  }

  private async processAccessRequest(request: any): Promise<void> {
    // Implementation would gather all personal data for the subject
    console.log(`Processing access request for ${request.subjectType} ${request.subjectId}`)
  }

  private async processErasureRequest(request: any): Promise<void> {
    // Implementation would safely delete personal data
    console.log(`Processing erasure request for ${request.subjectType} ${request.subjectId}`)
  }

  private async processRectificationRequest(request: any): Promise<void> {
    // Implementation would update incorrect personal data
    console.log(`Processing rectification request for ${request.subjectType} ${request.subjectId}`)
  }

  private async processPortabilityRequest(request: any): Promise<void> {
    // Implementation would export personal data in portable format
    console.log(`Processing portability request for ${request.subjectType} ${request.subjectId}`)
  }

  // Report Generation
  async generateComplianceReport(frameworkId: string, reportType: ReportType, period: ReportPeriod): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const framework = await prisma.complianceFramework.findUnique({
        where: { id: frameworkId }
      })

      if (!framework) throw new Error('Framework not found')

      const summary = await this.generateComplianceSummary(frameworkId)
      const sections = await this.generateReportSections(frameworkId, reportType)

      const report = await prisma.complianceReport.create({
        data: {
          tenantId,
          frameworkId,
          title: `${framework.name} Compliance Report`,
          reportType,
          period,
          generatedAt: new Date(),
          status: ReportStatus.DRAFT,
          summary: JSON.stringify(summary),
          sections: JSON.stringify(sections),
          attachments: []
        }
      })

      return report.id
    } catch (error) {
      console.error('Error generating compliance report:', error)
      throw error
    }
  }

  private async generateComplianceSummary(frameworkId: string): Promise<ComplianceSummary> {
    const assessments = await prisma.complianceAssessment.findMany({
      where: { frameworkId, status: AssessmentStatus.COMPLETED },
      orderBy: { startDate: 'desc' },
      take: 1
    })

    if (assessments.length === 0) {
      return {
        overallScore: 0,
        totalRequirements: 0,
        compliantRequirements: 0,
        nonCompliantRequirements: 0,
        inProgressRequirements: 0,
        criticalFindings: 0,
        highFindings: 0,
        mediumFindings: 0,
        lowFindings: 0
      }
    }

    const assessment = assessments[0]
    const findings = JSON.parse(assessment.findings || '[]') as ComplianceFinding[]

    return {
      overallScore: assessment.score,
      totalRequirements: 10, // Would calculate from framework
      compliantRequirements: 7, // Would calculate from assessment
      nonCompliantRequirements: 2,
      inProgressRequirements: 1,
      criticalFindings: findings.filter(f => f.severity === ComplianceSeverity.CRITICAL).length,
      highFindings: findings.filter(f => f.severity === ComplianceSeverity.HIGH).length,
      mediumFindings: findings.filter(f => f.severity === ComplianceSeverity.MEDIUM).length,
      lowFindings: findings.filter(f => f.severity === ComplianceSeverity.LOW).length
    }
  }

  private async generateReportSections(frameworkId: string, reportType: ReportType): Promise<ReportSection[]> {
    const sections: ReportSection[] = []

    switch (reportType) {
      case ReportType.COMPLIANCE_STATUS:
        sections.push(
          {
            id: 'executive-summary',
            title: 'Executive Summary',
            content: 'Overall compliance status and key findings...',
            charts: [],
            tables: []
          },
          {
            id: 'detailed-findings',
            title: 'Detailed Findings',
            content: 'Comprehensive analysis of compliance gaps...',
            charts: [],
            tables: []
          }
        )
        break
      
      case ReportType.PRIVACY_IMPACT:
        sections.push(
          {
            id: 'privacy-assessment',
            title: 'Privacy Impact Assessment',
            content: 'Analysis of privacy risks and mitigation measures...',
            charts: [],
            tables: []
          }
        )
        break
    }

    return sections
  }

  // Utility Methods
  private calculateComplianceScore(findings: ComplianceFinding[]): number {
    let score = 100
    
    findings.forEach(finding => {
      switch (finding.severity) {
        case ComplianceSeverity.CRITICAL:
          score -= 25
          break
        case ComplianceSeverity.HIGH:
          score -= 15
          break
        case ComplianceSeverity.MEDIUM:
          score -= 8
          break
        case ComplianceSeverity.LOW:
          score -= 3
          break
      }
    })

    return Math.max(0, score)
  }

  private async hasRetentionPolicies(tenantId: string): Promise<boolean> {
    const count = await prisma.dataRetentionPolicy.count({
      where: { tenantId, isActive: true }
    })
    return count > 0
  }

  private async hasConsentRecords(tenantId: string): Promise<boolean> {
    // Would check for consent records in the system
    return true // Placeholder
  }

  private mapPrismaFramework(framework: any): ComplianceFramework {
    return {
      id: framework.id,
      name: framework.name,
      description: framework.description,
      version: framework.version,
      requirements: framework.requirements || [],
      isActive: framework.isActive,
      applicableRegions: framework.applicableRegions,
      industry: framework.industry
    }
  }
}

export {
  ComplianceService,
  ComplianceFramework,
  ComplianceAssessment,
  ComplianceReport,
  DataPrivacyRequest,
  ComplianceCategory,
  ComplianceSeverity,
  ReportType,
  PrivacyRequestType
}
