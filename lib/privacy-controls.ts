import { prisma } from './prisma'
import { TenantContext } from './multi-tenant'
import { SecurityService } from './security'

// Privacy Controls Types
export interface DataClassification {
  id: string
  name: string
  level: ClassificationLevel
  description: string
  handlingRequirements: string[]
  retentionPeriod: number
  accessRestrictions: AccessRestriction[]
}

export interface ConsentRecord {
  id: string
  subjectId: string
  subjectType: DataSubjectType
  purpose: ProcessingPurpose
  legalBasis: LegalBasis
  consentGiven: boolean
  consentDate: Date
  withdrawalDate?: Date
  source: ConsentSource
  evidence: string
  isActive: boolean
}

export interface DataProcessingActivity {
  id: string
  name: string
  description: string
  controller: string
  processor?: string
  purposes: ProcessingPurpose[]
  legalBasis: LegalBasis[]
  dataCategories: DataCategory[]
  dataSubjects: DataSubjectType[]
  recipients: string[]
  retentionPeriod: number
  securityMeasures: string[]
  isActive: boolean
}

export interface PrivacyImpactAssessment {
  id: string
  name: string
  description: string
  activityId: string
  assessor: string
  startDate: Date
  completionDate?: Date
  status: PIAStatus
  riskLevel: RiskLevel
  findings: PIAFinding[]
  mitigations: PIAMitigation[]
  approvalStatus: ApprovalStatus
}

export interface PIAFinding {
  id: string
  title: string
  description: string
  riskLevel: RiskLevel
  likelihood: Likelihood
  impact: Impact
  category: RiskCategory
}

export interface PIAMitigation {
  id: string
  findingId: string
  description: string
  implementation: string
  responsible: string
  dueDate: Date
  status: MitigationStatus
}

export interface DataSubjectRight {
  id: string
  subjectId: string
  subjectType: DataSubjectType
  rightType: SubjectRightType
  requestDate: Date
  status: RequestStatus
  response?: string
  completionDate?: Date
  evidence: string[]
}

export interface DataBreach {
  id: string
  title: string
  description: string
  discoveryDate: Date
  reportDate?: Date
  breachType: BreachType
  affectedRecords: number
  affectedSubjects: string[]
  dataTypes: DataCategory[]
  cause: BreachCause
  severity: BreachSeverity
  status: BreachStatus
  containmentActions: string[]
  notificationRequired: boolean
  regulatoryReported: boolean
}

export interface AnonymizationRule {
  id: string
  name: string
  description: string
  dataType: string
  technique: AnonymizationTechnique
  parameters: Record<string, any>
  isActive: boolean
}

export enum ClassificationLevel {
  PUBLIC = 'public',
  INTERNAL = 'internal',
  CONFIDENTIAL = 'confidential',
  RESTRICTED = 'restricted'
}

export enum DataSubjectType {
  STUDENT = 'student',
  FACULTY = 'faculty',
  STAFF = 'staff',
  PARENT = 'parent',
  VISITOR = 'visitor',
  APPLICANT = 'applicant'
}

export enum ProcessingPurpose {
  EDUCATION_DELIVERY = 'education_delivery',
  STUDENT_MANAGEMENT = 'student_management',
  ACADEMIC_RECORDS = 'academic_records',
  FINANCIAL_MANAGEMENT = 'financial_management',
  COMMUNICATION = 'communication',
  SAFETY_SECURITY = 'safety_security',
  LEGAL_COMPLIANCE = 'legal_compliance',
  MARKETING = 'marketing'
}

export enum LegalBasis {
  CONSENT = 'consent',
  CONTRACT = 'contract',
  LEGAL_OBLIGATION = 'legal_obligation',
  VITAL_INTERESTS = 'vital_interests',
  PUBLIC_TASK = 'public_task',
  LEGITIMATE_INTERESTS = 'legitimate_interests'
}

export enum ConsentSource {
  WEB_FORM = 'web_form',
  PAPER_FORM = 'paper_form',
  VERBAL = 'verbal',
  ELECTRONIC_SIGNATURE = 'electronic_signature',
  IMPLIED = 'implied'
}

export enum DataCategory {
  PERSONAL_IDENTIFIERS = 'personal_identifiers',
  CONTACT_INFORMATION = 'contact_information',
  ACADEMIC_RECORDS = 'academic_records',
  FINANCIAL_INFORMATION = 'financial_information',
  HEALTH_INFORMATION = 'health_information',
  BIOMETRIC_DATA = 'biometric_data',
  BEHAVIORAL_DATA = 'behavioral_data',
  SPECIAL_CATEGORIES = 'special_categories'
}

export enum PIAStatus {
  DRAFT = 'draft',
  IN_REVIEW = 'in_review',
  COMPLETED = 'completed',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

export enum RiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum Likelihood {
  VERY_LOW = 'very_low',
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  VERY_HIGH = 'very_high'
}

export enum Impact {
  NEGLIGIBLE = 'negligible',
  MINOR = 'minor',
  MODERATE = 'moderate',
  MAJOR = 'major',
  SEVERE = 'severe'
}

export enum RiskCategory {
  PRIVACY = 'privacy',
  SECURITY = 'security',
  COMPLIANCE = 'compliance',
  OPERATIONAL = 'operational',
  REPUTATIONAL = 'reputational'
}

export enum MitigationStatus {
  PLANNED = 'planned',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  DEFERRED = 'deferred'
}

export enum SubjectRightType {
  ACCESS = 'access',
  RECTIFICATION = 'rectification',
  ERASURE = 'erasure',
  RESTRICTION = 'restriction',
  PORTABILITY = 'portability',
  OBJECTION = 'objection'
}

export enum RequestStatus {
  RECEIVED = 'received',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  REJECTED = 'rejected'
}

export enum BreachType {
  CONFIDENTIALITY = 'confidentiality',
  INTEGRITY = 'integrity',
  AVAILABILITY = 'availability'
}

export enum BreachCause {
  HUMAN_ERROR = 'human_error',
  SYSTEM_FAILURE = 'system_failure',
  MALICIOUS_ATTACK = 'malicious_attack',
  NATURAL_DISASTER = 'natural_disaster',
  THIRD_PARTY = 'third_party'
}

export enum BreachSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum BreachStatus {
  DISCOVERED = 'discovered',
  CONTAINED = 'contained',
  INVESTIGATED = 'investigated',
  RESOLVED = 'resolved'
}

export enum ApprovalStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

export enum AnonymizationTechnique {
  MASKING = 'masking',
  PSEUDONYMIZATION = 'pseudonymization',
  GENERALIZATION = 'generalization',
  SUPPRESSION = 'suppression',
  PERTURBATION = 'perturbation'
}

export interface AccessRestriction {
  role: string
  permissions: string[]
  conditions: string[]
}

// Privacy Controls Service
export class PrivacyControlsService {
  private static instance: PrivacyControlsService
  private securityService: SecurityService

  private constructor() {
    this.securityService = SecurityService.getInstance()
  }

  static getInstance(): PrivacyControlsService {
    if (!PrivacyControlsService.instance) {
      PrivacyControlsService.instance = new PrivacyControlsService()
    }
    return PrivacyControlsService.instance
  }

  // Data Classification
  async classifyData(data: any, context: string): Promise<ClassificationLevel> {
    try {
      // Analyze data content to determine classification
      const containsPII = this.containsPersonalData(data)
      const containsSensitive = this.containsSensitiveData(data)
      const isHealthData = this.containsHealthData(data)
      const isFinancialData = this.containsFinancialData(data)

      if (isHealthData || isFinancialData) {
        return ClassificationLevel.RESTRICTED
      } else if (containsSensitive || containsPII) {
        return ClassificationLevel.CONFIDENTIAL
      } else if (context === 'internal') {
        return ClassificationLevel.INTERNAL
      } else {
        return ClassificationLevel.PUBLIC
      }
    } catch (error) {
      console.error('Data classification error:', error)
      return ClassificationLevel.CONFIDENTIAL // Default to higher security
    }
  }

  async createDataClassification(classificationData: Omit<DataClassification, 'id'>): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const classification = await prisma.dataClassification.create({
        data: {
          tenantId,
          name: classificationData.name,
          level: classificationData.level,
          description: classificationData.description,
          handlingRequirements: classificationData.handlingRequirements,
          retentionPeriod: classificationData.retentionPeriod,
          accessRestrictions: JSON.stringify(classificationData.accessRestrictions)
        }
      })

      return classification.id
    } catch (error) {
      console.error('Error creating data classification:', error)
      throw error
    }
  }

  // Consent Management
  async recordConsent(consentData: Omit<ConsentRecord, 'id' | 'consentDate' | 'isActive'>): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const consent = await prisma.consentRecord.create({
        data: {
          tenantId,
          subjectId: consentData.subjectId,
          subjectType: consentData.subjectType,
          purpose: consentData.purpose,
          legalBasis: consentData.legalBasis,
          consentGiven: consentData.consentGiven,
          consentDate: new Date(),
          withdrawalDate: consentData.withdrawalDate,
          source: consentData.source,
          evidence: consentData.evidence,
          isActive: true
        }
      })

      await this.securityService.logSecurityEvent({
        type: 'DATA_MODIFICATION' as any,
        severity: 'MEDIUM' as any,
        source: 'consent_management',
        userId: consentData.subjectId,
        details: {
          action: 'consent_recorded',
          purpose: consentData.purpose,
          consentGiven: consentData.consentGiven
        }
      })

      return consent.id
    } catch (error) {
      console.error('Error recording consent:', error)
      throw error
    }
  }

  async withdrawConsent(consentId: string): Promise<void> {
    try {
      const consent = await prisma.consentRecord.findUnique({
        where: { id: consentId }
      })

      if (!consent) throw new Error('Consent record not found')

      await prisma.consentRecord.update({
        where: { id: consentId },
        data: {
          consentGiven: false,
          withdrawalDate: new Date(),
          isActive: false
        }
      })

      await this.securityService.logSecurityEvent({
        type: 'DATA_MODIFICATION' as any,
        severity: 'HIGH' as any,
        source: 'consent_management',
        userId: consent.subjectId,
        details: {
          action: 'consent_withdrawn',
          purpose: consent.purpose
        }
      })
    } catch (error) {
      console.error('Error withdrawing consent:', error)
      throw error
    }
  }

  async checkConsentStatus(subjectId: string, purpose: ProcessingPurpose): Promise<boolean> {
    try {
      const consent = await prisma.consentRecord.findFirst({
        where: {
          subjectId,
          purpose,
          isActive: true,
          consentGiven: true
        },
        orderBy: { consentDate: 'desc' }
      })

      return !!consent
    } catch (error) {
      console.error('Error checking consent status:', error)
      return false
    }
  }

  // Privacy Impact Assessment
  async createPIA(piaData: Omit<PrivacyImpactAssessment, 'id' | 'findings' | 'mitigations'>): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const pia = await prisma.privacyImpactAssessment.create({
        data: {
          tenantId,
          name: piaData.name,
          description: piaData.description,
          activityId: piaData.activityId,
          assessor: piaData.assessor,
          startDate: piaData.startDate,
          completionDate: piaData.completionDate,
          status: piaData.status,
          riskLevel: piaData.riskLevel,
          findings: JSON.stringify([]),
          mitigations: JSON.stringify([]),
          approvalStatus: piaData.approvalStatus
        }
      })

      return pia.id
    } catch (error) {
      console.error('Error creating PIA:', error)
      throw error
    }
  }

  async addPIAFinding(piaId: string, finding: Omit<PIAFinding, 'id'>): Promise<void> {
    try {
      const pia = await prisma.privacyImpactAssessment.findUnique({
        where: { id: piaId }
      })

      if (!pia) throw new Error('PIA not found')

      const findings = JSON.parse(pia.findings || '[]') as PIAFinding[]
      const newFinding: PIAFinding = {
        id: crypto.randomUUID(),
        ...finding
      }

      findings.push(newFinding)

      await prisma.privacyImpactAssessment.update({
        where: { id: piaId },
        data: {
          findings: JSON.stringify(findings),
          riskLevel: this.calculateOverallRisk(findings)
        }
      })
    } catch (error) {
      console.error('Error adding PIA finding:', error)
      throw error
    }
  }

  // Data Subject Rights
  async processSubjectRightRequest(requestData: Omit<DataSubjectRight, 'id' | 'requestDate' | 'status'>): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const request = await prisma.dataSubjectRight.create({
        data: {
          tenantId,
          subjectId: requestData.subjectId,
          subjectType: requestData.subjectType,
          rightType: requestData.rightType,
          requestDate: new Date(),
          status: RequestStatus.RECEIVED,
          response: requestData.response,
          completionDate: requestData.completionDate,
          evidence: requestData.evidence
        }
      })

      // Process the request based on type
      await this.executeSubjectRight(request.id, requestData.rightType)

      return request.id
    } catch (error) {
      console.error('Error processing subject right request:', error)
      throw error
    }
  }

  private async executeSubjectRight(requestId: string, rightType: SubjectRightType): Promise<void> {
    try {
      await prisma.dataSubjectRight.update({
        where: { id: requestId },
        data: { status: RequestStatus.PROCESSING }
      })

      switch (rightType) {
        case SubjectRightType.ACCESS:
          await this.executeAccessRight(requestId)
          break
        case SubjectRightType.ERASURE:
          await this.executeErasureRight(requestId)
          break
        case SubjectRightType.RECTIFICATION:
          await this.executeRectificationRight(requestId)
          break
        case SubjectRightType.PORTABILITY:
          await this.executePortabilityRight(requestId)
          break
        case SubjectRightType.RESTRICTION:
          await this.executeRestrictionRight(requestId)
          break
        case SubjectRightType.OBJECTION:
          await this.executeObjectionRight(requestId)
          break
      }

      await prisma.dataSubjectRight.update({
        where: { id: requestId },
        data: {
          status: RequestStatus.COMPLETED,
          completionDate: new Date()
        }
      })
    } catch (error) {
      console.error('Error executing subject right:', error)
      
      await prisma.dataSubjectRight.update({
        where: { id: requestId },
        data: { status: RequestStatus.REJECTED }
      })
    }
  }

  private async executeAccessRight(requestId: string): Promise<void> {
    // Implementation would gather all personal data for the subject
    console.log(`Executing access right for request ${requestId}`)
  }

  private async executeErasureRight(requestId: string): Promise<void> {
    // Implementation would safely delete personal data
    console.log(`Executing erasure right for request ${requestId}`)
  }

  private async executeRectificationRight(requestId: string): Promise<void> {
    // Implementation would correct inaccurate personal data
    console.log(`Executing rectification right for request ${requestId}`)
  }

  private async executePortabilityRight(requestId: string): Promise<void> {
    // Implementation would export data in portable format
    console.log(`Executing portability right for request ${requestId}`)
  }

  private async executeRestrictionRight(requestId: string): Promise<void> {
    // Implementation would restrict processing of personal data
    console.log(`Executing restriction right for request ${requestId}`)
  }

  private async executeObjectionRight(requestId: string): Promise<void> {
    // Implementation would stop processing based on objection
    console.log(`Executing objection right for request ${requestId}`)
  }

  // Data Breach Management
  async reportDataBreach(breachData: Omit<DataBreach, 'id' | 'discoveryDate' | 'status'>): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const breach = await prisma.dataBreach.create({
        data: {
          tenantId,
          title: breachData.title,
          description: breachData.description,
          discoveryDate: new Date(),
          reportDate: breachData.reportDate,
          breachType: breachData.breachType,
          affectedRecords: breachData.affectedRecords,
          affectedSubjects: breachData.affectedSubjects,
          dataTypes: breachData.dataTypes,
          cause: breachData.cause,
          severity: breachData.severity,
          status: BreachStatus.DISCOVERED,
          containmentActions: breachData.containmentActions,
          notificationRequired: breachData.notificationRequired,
          regulatoryReported: breachData.regulatoryReported
        }
      })

      // Log critical security event
      await this.securityService.logSecurityEvent({
        type: 'SYSTEM_BREACH' as any,
        severity: 'CRITICAL' as any,
        source: 'breach_management',
        details: {
          breachId: breach.id,
          breachType: breachData.breachType,
          affectedRecords: breachData.affectedRecords,
          severity: breachData.severity
        }
      })

      // Trigger breach response workflow
      await this.triggerBreachResponse(breach.id)

      return breach.id
    } catch (error) {
      console.error('Error reporting data breach:', error)
      throw error
    }
  }

  private async triggerBreachResponse(breachId: string): Promise<void> {
    // Implementation would trigger automated breach response procedures
    console.log(`Triggering breach response for breach ${breachId}`)
  }

  // Data Anonymization
  async anonymizeData(data: any, rules: AnonymizationRule[]): Promise<any> {
    try {
      let anonymizedData = { ...data }

      for (const rule of rules) {
        if (!rule.isActive) continue

        anonymizedData = await this.applyAnonymizationRule(anonymizedData, rule)
      }

      return anonymizedData
    } catch (error) {
      console.error('Data anonymization error:', error)
      throw error
    }
  }

  private async applyAnonymizationRule(data: any, rule: AnonymizationRule): Promise<any> {
    const result = { ...data }

    switch (rule.technique) {
      case AnonymizationTechnique.MASKING:
        result[rule.dataType] = this.maskData(data[rule.dataType], rule.parameters)
        break
      case AnonymizationTechnique.PSEUDONYMIZATION:
        result[rule.dataType] = await this.pseudonymizeData(data[rule.dataType], rule.parameters)
        break
      case AnonymizationTechnique.GENERALIZATION:
        result[rule.dataType] = this.generalizeData(data[rule.dataType], rule.parameters)
        break
      case AnonymizationTechnique.SUPPRESSION:
        delete result[rule.dataType]
        break
    }

    return result
  }

  private maskData(value: string, parameters: Record<string, any>): string {
    if (!value) return value
    
    const maskChar = parameters.maskChar || '*'
    const visibleChars = parameters.visibleChars || 4
    
    if (value.length <= visibleChars) {
      return maskChar.repeat(value.length)
    }
    
    return value.substring(0, visibleChars) + maskChar.repeat(value.length - visibleChars)
  }

  private async pseudonymizeData(value: string, parameters: Record<string, any>): Promise<string> {
    // Implementation would use consistent pseudonymization
    const encrypted = await this.securityService.encrypt(value)
    return encrypted.data.substring(0, 16) // Return first 16 chars as pseudonym
  }

  private generalizeData(value: any, parameters: Record<string, any>): any {
    // Implementation would generalize data based on parameters
    if (typeof value === 'number') {
      const range = parameters.range || 10
      return Math.floor(value / range) * range
    }
    
    return value
  }

  // Utility Methods
  private containsPersonalData(data: any): boolean {
    const piiFields = ['email', 'phone', 'ssn', 'name', 'address', 'dateOfBirth']
    return piiFields.some(field => data[field])
  }

  private containsSensitiveData(data: any): boolean {
    const sensitiveFields = ['password', 'creditCard', 'bankAccount', 'socialSecurity']
    return sensitiveFields.some(field => data[field])
  }

  private containsHealthData(data: any): boolean {
    const healthFields = ['medicalRecord', 'diagnosis', 'medication', 'allergy']
    return healthFields.some(field => data[field])
  }

  private containsFinancialData(data: any): boolean {
    const financialFields = ['salary', 'income', 'creditScore', 'bankBalance']
    return financialFields.some(field => data[field])
  }

  private calculateOverallRisk(findings: PIAFinding[]): RiskLevel {
    if (findings.some(f => f.riskLevel === RiskLevel.CRITICAL)) {
      return RiskLevel.CRITICAL
    } else if (findings.some(f => f.riskLevel === RiskLevel.HIGH)) {
      return RiskLevel.HIGH
    } else if (findings.some(f => f.riskLevel === RiskLevel.MEDIUM)) {
      return RiskLevel.MEDIUM
    } else {
      return RiskLevel.LOW
    }
  }
}

export {
  PrivacyControlsService,
  DataClassification,
  ConsentRecord,
  PrivacyImpactAssessment,
  DataSubjectRight,
  DataBreach,
  ClassificationLevel,
  ProcessingPurpose,
  LegalBasis,
  SubjectRightType,
  BreachType
}
