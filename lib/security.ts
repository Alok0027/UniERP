import crypto from 'crypto'
import bcrypt from 'bcrypt'
import { prisma } from './prisma'
import { TenantContext } from './multi-tenant'

// Security Types
export interface EncryptionConfig {
  algorithm: string
  keyLength: number
  ivLength: number
  tagLength: number
  iterations: number
}

export interface SecurityPolicy {
  id: string
  name: string
  description: string
  rules: SecurityRule[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface SecurityRule {
  id: string
  type: SecurityRuleType
  condition: string
  action: SecurityAction
  severity: SecuritySeverity
  parameters: Record<string, any>
}

export interface EncryptedData {
  data: string
  iv: string
  tag: string
  algorithm: string
  keyId: string
}

export interface SecurityKey {
  id: string
  name: string
  type: KeyType
  algorithm: string
  keyData: string
  isActive: boolean
  expiresAt?: Date
  createdAt: Date
}

export interface SecurityEvent {
  id: string
  type: SecurityEventType
  severity: SecuritySeverity
  source: string
  userId?: string
  ipAddress: string
  userAgent: string
  details: Record<string, any>
  timestamp: Date
  resolved: boolean
}

export interface AccessToken {
  id: string
  userId: string
  token: string
  type: TokenType
  permissions: string[]
  expiresAt: Date
  lastUsed?: Date
  isRevoked: boolean
}

export interface SecurityScan {
  id: string
  type: ScanType
  status: ScanStatus
  startTime: Date
  endTime?: Date
  findings: SecurityFinding[]
  score: number
  recommendations: string[]
}

export interface SecurityFinding {
  id: string
  type: FindingType
  severity: SecuritySeverity
  title: string
  description: string
  location: string
  remediation: string
  status: FindingStatus
}

export enum SecurityRuleType {
  ACCESS_CONTROL = 'access_control',
  DATA_PROTECTION = 'data_protection',
  AUTHENTICATION = 'authentication',
  NETWORK_SECURITY = 'network_security',
  COMPLIANCE = 'compliance'
}

export enum SecurityAction {
  ALLOW = 'allow',
  DENY = 'deny',
  LOG = 'log',
  ALERT = 'alert',
  BLOCK = 'block',
  QUARANTINE = 'quarantine'
}

export enum SecuritySeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum KeyType {
  SYMMETRIC = 'symmetric',
  ASYMMETRIC_PUBLIC = 'asymmetric_public',
  ASYMMETRIC_PRIVATE = 'asymmetric_private',
  SIGNING = 'signing',
  ENCRYPTION = 'encryption'
}

export enum SecurityEventType {
  LOGIN_SUCCESS = 'login_success',
  LOGIN_FAILURE = 'login_failure',
  LOGOUT = 'logout',
  PASSWORD_CHANGE = 'password_change',
  PERMISSION_DENIED = 'permission_denied',
  DATA_ACCESS = 'data_access',
  DATA_MODIFICATION = 'data_modification',
  SUSPICIOUS_ACTIVITY = 'suspicious_activity',
  SECURITY_VIOLATION = 'security_violation',
  SYSTEM_BREACH = 'system_breach'
}

export enum TokenType {
  ACCESS = 'access',
  REFRESH = 'refresh',
  API = 'api',
  TEMPORARY = 'temporary'
}

export enum ScanType {
  VULNERABILITY = 'vulnerability',
  COMPLIANCE = 'compliance',
  PENETRATION = 'penetration',
  CODE_ANALYSIS = 'code_analysis'
}

export enum ScanStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed'
}

export enum FindingType {
  VULNERABILITY = 'vulnerability',
  MISCONFIGURATION = 'misconfiguration',
  COMPLIANCE_VIOLATION = 'compliance_violation',
  WEAK_CREDENTIAL = 'weak_credential',
  EXPOSED_DATA = 'exposed_data'
}

export enum FindingStatus {
  OPEN = 'open',
  IN_PROGRESS = 'in_progress',
  RESOLVED = 'resolved',
  ACCEPTED_RISK = 'accepted_risk'
}

// Security Service
export class SecurityService {
  private static instance: SecurityService
  private encryptionConfig: EncryptionConfig = {
    algorithm: 'aes-256-gcm',
    keyLength: 32,
    ivLength: 16,
    tagLength: 16,
    iterations: 100000
  }

  private constructor() {}

  static getInstance(): SecurityService {
    if (!SecurityService.instance) {
      SecurityService.instance = new SecurityService()
    }
    return SecurityService.instance
  }

  // Encryption & Decryption
  async encrypt(data: string, keyId?: string): Promise<EncryptedData> {
    try {
      const key = keyId ? await this.getKey(keyId) : await this.getDefaultKey()
      if (!key) throw new Error('Encryption key not found')

      const keyBuffer = Buffer.from(key.keyData, 'hex')
      const iv = crypto.randomBytes(this.encryptionConfig.ivLength)
      
      const cipher = crypto.createCipher(this.encryptionConfig.algorithm, keyBuffer)
      cipher.setAAD(Buffer.from(key.id))

      let encrypted = cipher.update(data, 'utf8', 'hex')
      encrypted += cipher.final('hex')
      
      const tag = cipher.getAuthTag()

      return {
        data: encrypted,
        iv: iv.toString('hex'),
        tag: tag.toString('hex'),
        algorithm: this.encryptionConfig.algorithm,
        keyId: key.id
      }
    } catch (error) {
      console.error('Encryption error:', error)
      throw new Error('Failed to encrypt data')
    }
  }

  async decrypt(encryptedData: EncryptedData): Promise<string> {
    try {
      const key = await this.getKey(encryptedData.keyId)
      if (!key) throw new Error('Decryption key not found')

      const keyBuffer = Buffer.from(key.keyData, 'hex')
      const iv = Buffer.from(encryptedData.iv, 'hex')
      const tag = Buffer.from(encryptedData.tag, 'hex')

      const decipher = crypto.createDecipher(encryptedData.algorithm, keyBuffer)
      decipher.setAAD(Buffer.from(key.id))
      decipher.setAuthTag(tag)

      let decrypted = decipher.update(encryptedData.data, 'hex', 'utf8')
      decrypted += decipher.final('utf8')

      return decrypted
    } catch (error) {
      console.error('Decryption error:', error)
      throw new Error('Failed to decrypt data')
    }
  }

  // Key Management
  async generateKey(name: string, type: KeyType, algorithm: string): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      let keyData: string
      
      switch (type) {
        case KeyType.SYMMETRIC:
          keyData = crypto.randomBytes(this.encryptionConfig.keyLength).toString('hex')
          break
        case KeyType.ASYMMETRIC_PUBLIC:
        case KeyType.ASYMMETRIC_PRIVATE:
          const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
            modulusLength: 2048,
            publicKeyEncoding: { type: 'spki', format: 'pem' },
            privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
          })
          keyData = type === KeyType.ASYMMETRIC_PUBLIC ? publicKey : privateKey
          break
        default:
          throw new Error(`Unsupported key type: ${type}`)
      }

      const key = await prisma.securityKey.create({
        data: {
          tenantId,
          name,
          type,
          algorithm,
          keyData,
          isActive: true
        }
      })

      await this.logSecurityEvent({
        type: SecurityEventType.DATA_MODIFICATION,
        severity: SecuritySeverity.MEDIUM,
        source: 'key_management',
        details: { action: 'key_generated', keyId: key.id, keyType: type }
      })

      return key.id
    } catch (error) {
      console.error('Key generation error:', error)
      throw error
    }
  }

  async rotateKey(keyId: string): Promise<string> {
    try {
      const oldKey = await this.getKey(keyId)
      if (!oldKey) throw new Error('Key not found')

      // Generate new key
      const newKeyId = await this.generateKey(
        `${oldKey.name}_rotated_${Date.now()}`,
        oldKey.type,
        oldKey.algorithm
      )

      // Deactivate old key
      await prisma.securityKey.update({
        where: { id: keyId },
        data: { isActive: false }
      })

      await this.logSecurityEvent({
        type: SecurityEventType.DATA_MODIFICATION,
        severity: SecuritySeverity.HIGH,
        source: 'key_management',
        details: { action: 'key_rotated', oldKeyId: keyId, newKeyId }
      })

      return newKeyId
    } catch (error) {
      console.error('Key rotation error:', error)
      throw error
    }
  }

  private async getKey(keyId: string): Promise<SecurityKey | null> {
    try {
      const key = await prisma.securityKey.findUnique({
        where: { id: keyId, isActive: true }
      })

      return key ? {
        id: key.id,
        name: key.name,
        type: key.type as KeyType,
        algorithm: key.algorithm,
        keyData: key.keyData,
        isActive: key.isActive,
        expiresAt: key.expiresAt,
        createdAt: key.createdAt
      } : null
    } catch (error) {
      console.error('Error getting key:', error)
      return null
    }
  }

  private async getDefaultKey(): Promise<SecurityKey | null> {
    const tenantId = TenantContext.getInstance().getTenantId()
    if (!tenantId) return null

    const key = await prisma.securityKey.findFirst({
      where: {
        tenantId,
        type: KeyType.SYMMETRIC,
        isActive: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return key ? {
      id: key.id,
      name: key.name,
      type: key.type as KeyType,
      algorithm: key.algorithm,
      keyData: key.keyData,
      isActive: key.isActive,
      expiresAt: key.expiresAt,
      createdAt: key.createdAt
    } : null
  }

  // Password Security
  async hashPassword(password: string): Promise<string> {
    const saltRounds = 12
    return await bcrypt.hash(password, saltRounds)
  }

  async verifyPassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash)
  }

  validatePasswordStrength(password: string): { isValid: boolean; score: number; feedback: string[] } {
    const feedback: string[] = []
    let score = 0

    // Length check
    if (password.length >= 8) score += 1
    else feedback.push('Password must be at least 8 characters long')

    if (password.length >= 12) score += 1

    // Character variety
    if (/[a-z]/.test(password)) score += 1
    else feedback.push('Include lowercase letters')

    if (/[A-Z]/.test(password)) score += 1
    else feedback.push('Include uppercase letters')

    if (/\d/.test(password)) score += 1
    else feedback.push('Include numbers')

    if (/[^a-zA-Z\d]/.test(password)) score += 1
    else feedback.push('Include special characters')

    // Common patterns
    if (!/(.)\1{2,}/.test(password)) score += 1
    else feedback.push('Avoid repeated characters')

    const isValid = score >= 4
    return { isValid, score, feedback }
  }

  // Token Management
  async generateAccessToken(userId: string, permissions: string[], expiresIn: number = 3600): Promise<string> {
    try {
      const token = crypto.randomBytes(32).toString('hex')
      const expiresAt = new Date(Date.now() + expiresIn * 1000)

      await prisma.accessToken.create({
        data: {
          userId,
          token,
          type: TokenType.ACCESS,
          permissions,
          expiresAt,
          isRevoked: false
        }
      })

      return token
    } catch (error) {
      console.error('Token generation error:', error)
      throw error
    }
  }

  async validateToken(token: string): Promise<AccessToken | null> {
    try {
      const accessToken = await prisma.accessToken.findUnique({
        where: { token }
      })

      if (!accessToken || accessToken.isRevoked || accessToken.expiresAt < new Date()) {
        return null
      }

      // Update last used
      await prisma.accessToken.update({
        where: { id: accessToken.id },
        data: { lastUsed: new Date() }
      })

      return {
        id: accessToken.id,
        userId: accessToken.userId,
        token: accessToken.token,
        type: accessToken.type as TokenType,
        permissions: accessToken.permissions,
        expiresAt: accessToken.expiresAt,
        lastUsed: accessToken.lastUsed,
        isRevoked: accessToken.isRevoked
      }
    } catch (error) {
      console.error('Token validation error:', error)
      return null
    }
  }

  async revokeToken(token: string): Promise<void> {
    try {
      await prisma.accessToken.update({
        where: { token },
        data: { isRevoked: true }
      })

      await this.logSecurityEvent({
        type: SecurityEventType.LOGOUT,
        severity: SecuritySeverity.LOW,
        source: 'token_management',
        details: { action: 'token_revoked', token: token.substring(0, 8) + '...' }
      })
    } catch (error) {
      console.error('Token revocation error:', error)
    }
  }

  // Security Event Logging
  async logSecurityEvent(eventData: Omit<SecurityEvent, 'id' | 'timestamp' | 'resolved' | 'ipAddress' | 'userAgent'>): Promise<void> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) return

      await prisma.securityEvent.create({
        data: {
          tenantId,
          type: eventData.type,
          severity: eventData.severity,
          source: eventData.source,
          userId: eventData.userId,
          ipAddress: eventData.details?.ipAddress || 'unknown',
          userAgent: eventData.details?.userAgent || 'unknown',
          details: JSON.stringify(eventData.details || {}),
          resolved: false
        }
      })
    } catch (error) {
      console.error('Security event logging error:', error)
    }
  }

  async getSecurityEvents(filters?: {
    type?: SecurityEventType
    severity?: SecuritySeverity
    userId?: string
    startDate?: Date
    endDate?: Date
    limit?: number
  }): Promise<SecurityEvent[]> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) return []

      const whereClause: any = { tenantId }

      if (filters) {
        if (filters.type) whereClause.type = filters.type
        if (filters.severity) whereClause.severity = filters.severity
        if (filters.userId) whereClause.userId = filters.userId
        if (filters.startDate || filters.endDate) {
          whereClause.timestamp = {}
          if (filters.startDate) whereClause.timestamp.gte = filters.startDate
          if (filters.endDate) whereClause.timestamp.lte = filters.endDate
        }
      }

      const events = await prisma.securityEvent.findMany({
        where: whereClause,
        orderBy: { timestamp: 'desc' },
        take: filters?.limit || 100
      })

      return events.map(event => ({
        id: event.id,
        type: event.type as SecurityEventType,
        severity: event.severity as SecuritySeverity,
        source: event.source,
        userId: event.userId,
        ipAddress: event.ipAddress,
        userAgent: event.userAgent,
        details: JSON.parse(event.details || '{}'),
        timestamp: event.timestamp,
        resolved: event.resolved
      }))
    } catch (error) {
      console.error('Error getting security events:', error)
      return []
    }
  }

  // Security Scanning
  async runSecurityScan(type: ScanType): Promise<string> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const scan = await prisma.securityScan.create({
        data: {
          tenantId,
          type,
          status: ScanStatus.PENDING,
          startTime: new Date(),
          findings: JSON.stringify([]),
          score: 0,
          recommendations: JSON.stringify([])
        }
      })

      // Execute scan asynchronously
      this.executeScan(scan.id, type)

      return scan.id
    } catch (error) {
      console.error('Security scan creation error:', error)
      throw error
    }
  }

  private async executeScan(scanId: string, type: ScanType): Promise<void> {
    try {
      await prisma.securityScan.update({
        where: { id: scanId },
        data: { status: ScanStatus.RUNNING }
      })

      const findings = await this.performScan(type)
      const score = this.calculateSecurityScore(findings)
      const recommendations = this.generateRecommendations(findings)

      await prisma.securityScan.update({
        where: { id: scanId },
        data: {
          status: ScanStatus.COMPLETED,
          endTime: new Date(),
          findings: JSON.stringify(findings),
          score,
          recommendations: JSON.stringify(recommendations)
        }
      })

      await this.logSecurityEvent({
        type: SecurityEventType.SYSTEM_BREACH,
        severity: score < 70 ? SecuritySeverity.HIGH : SecuritySeverity.MEDIUM,
        source: 'security_scan',
        details: { scanType: type, score, findingCount: findings.length }
      })
    } catch (error) {
      console.error('Scan execution error:', error)
      
      await prisma.securityScan.update({
        where: { id: scanId },
        data: {
          status: ScanStatus.FAILED,
          endTime: new Date()
        }
      })
    }
  }

  private async performScan(type: ScanType): Promise<SecurityFinding[]> {
    const findings: SecurityFinding[] = []

    switch (type) {
      case ScanType.VULNERABILITY:
        findings.push(...await this.scanVulnerabilities())
        break
      case ScanType.COMPLIANCE:
        findings.push(...await this.scanCompliance())
        break
      case ScanType.CODE_ANALYSIS:
        findings.push(...await this.scanCode())
        break
    }

    return findings
  }

  private async scanVulnerabilities(): Promise<SecurityFinding[]> {
    const findings: SecurityFinding[] = []

    // Check for weak passwords
    const weakPasswords = await this.checkWeakPasswords()
    if (weakPasswords > 0) {
      findings.push({
        id: crypto.randomUUID(),
        type: FindingType.WEAK_CREDENTIAL,
        severity: SecuritySeverity.HIGH,
        title: 'Weak Password Policy',
        description: `${weakPasswords} users have weak passwords`,
        location: 'User Management',
        remediation: 'Enforce stronger password policies and require password updates',
        status: FindingStatus.OPEN
      })
    }

    // Check for expired certificates
    const expiredCerts = await this.checkExpiredCertificates()
    if (expiredCerts > 0) {
      findings.push({
        id: crypto.randomUUID(),
        type: FindingType.MISCONFIGURATION,
        severity: SecuritySeverity.CRITICAL,
        title: 'Expired SSL Certificates',
        description: `${expiredCerts} SSL certificates have expired`,
        location: 'Infrastructure',
        remediation: 'Renew expired certificates immediately',
        status: FindingStatus.OPEN
      })
    }

    return findings
  }

  private async scanCompliance(): Promise<SecurityFinding[]> {
    const findings: SecurityFinding[] = []

    // Check data retention policies
    const retentionViolations = await this.checkDataRetention()
    if (retentionViolations > 0) {
      findings.push({
        id: crypto.randomUUID(),
        type: FindingType.COMPLIANCE_VIOLATION,
        severity: SecuritySeverity.HIGH,
        title: 'Data Retention Policy Violations',
        description: `${retentionViolations} records exceed retention period`,
        location: 'Data Management',
        remediation: 'Review and purge data according to retention policies',
        status: FindingStatus.OPEN
      })
    }

    return findings
  }

  private async scanCode(): Promise<SecurityFinding[]> {
    const findings: SecurityFinding[] = []

    // This would integrate with static code analysis tools
    // For now, return sample findings
    findings.push({
      id: crypto.randomUUID(),
      type: FindingType.VULNERABILITY,
      severity: SecuritySeverity.MEDIUM,
      title: 'Potential SQL Injection',
      description: 'Raw SQL query detected without parameterization',
      location: 'src/api/users.ts:45',
      remediation: 'Use parameterized queries or ORM methods',
      status: FindingStatus.OPEN
    })

    return findings
  }

  private async checkWeakPasswords(): Promise<number> {
    // Implementation would check actual password strength
    return 5 // Sample value
  }

  private async checkExpiredCertificates(): Promise<number> {
    // Implementation would check SSL certificate expiration
    return 0 // Sample value
  }

  private async checkDataRetention(): Promise<number> {
    // Implementation would check data retention compliance
    return 12 // Sample value
  }

  private calculateSecurityScore(findings: SecurityFinding[]): number {
    let score = 100
    
    findings.forEach(finding => {
      switch (finding.severity) {
        case SecuritySeverity.CRITICAL:
          score -= 25
          break
        case SecuritySeverity.HIGH:
          score -= 15
          break
        case SecuritySeverity.MEDIUM:
          score -= 8
          break
        case SecuritySeverity.LOW:
          score -= 3
          break
      }
    })

    return Math.max(0, score)
  }

  private generateRecommendations(findings: SecurityFinding[]): string[] {
    const recommendations: string[] = []
    
    const criticalFindings = findings.filter(f => f.severity === SecuritySeverity.CRITICAL)
    if (criticalFindings.length > 0) {
      recommendations.push('Address critical security vulnerabilities immediately')
    }

    const highFindings = findings.filter(f => f.severity === SecuritySeverity.HIGH)
    if (highFindings.length > 0) {
      recommendations.push('Prioritize high-severity security issues')
    }

    if (findings.some(f => f.type === FindingType.WEAK_CREDENTIAL)) {
      recommendations.push('Implement stronger password policies and multi-factor authentication')
    }

    if (findings.some(f => f.type === FindingType.COMPLIANCE_VIOLATION)) {
      recommendations.push('Review and update compliance procedures')
    }

    return recommendations
  }

  // Data Sanitization
  sanitizeInput(input: string): string {
    return input
      .replace(/[<>]/g, '') // Remove potential HTML tags
      .replace(/['"]/g, '') // Remove quotes
      .replace(/[;&|`$]/g, '') // Remove command injection characters
      .trim()
  }

  validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  validatePhoneNumber(phone: string): boolean {
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/
    return phoneRegex.test(phone)
  }

  // Rate Limiting
  private rateLimitMap = new Map<string, { count: number; resetTime: number }>()

  checkRateLimit(identifier: string, maxRequests: number = 100, windowMs: number = 60000): boolean {
    const now = Date.now()
    const record = this.rateLimitMap.get(identifier)

    if (!record || now > record.resetTime) {
      this.rateLimitMap.set(identifier, { count: 1, resetTime: now + windowMs })
      return true
    }

    if (record.count >= maxRequests) {
      return false
    }

    record.count++
    return true
  }
}

export {
  SecurityService,
  EncryptedData,
  SecurityKey,
  SecurityEvent,
  SecurityScan,
  SecurityEventType,
  SecuritySeverity,
  KeyType,
  ScanType,
  FindingType
}
