import { prisma } from './prisma'
import { SecurityService } from './security'
import crypto from 'crypto'

// MFA Types
export interface MFAMethod {
  id: string
  userId: string
  type: MFAType
  name: string
  isEnabled: boolean
  isPrimary: boolean
  secret?: string
  backupCodes?: string[]
  phoneNumber?: string
  email?: string
  deviceInfo?: DeviceInfo
  createdAt: Date
  lastUsed?: Date
}

export interface MFAChallenge {
  id: string
  userId: string
  methodId: string
  type: MFAType
  challenge: string
  expiresAt: Date
  attempts: number
  maxAttempts: number
  isUsed: boolean
  createdAt: Date
}

export interface MFAVerification {
  id: string
  userId: string
  methodId: string
  success: boolean
  ipAddress: string
  userAgent: string
  timestamp: Date
}

export interface DeviceInfo {
  name: string
  type: DeviceType
  os: string
  browser: string
  fingerprint: string
  isTrusted: boolean
}

export interface TOTPConfig {
  secret: string
  qrCode: string
  backupCodes: string[]
}

export interface SMSConfig {
  phoneNumber: string
  provider: SMSProvider
  template: string
}

export interface EmailConfig {
  email: string
  template: string
  subject: string
}

export enum MFAType {
  TOTP = 'totp',
  SMS = 'sms',
  EMAIL = 'email',
  PUSH = 'push',
  HARDWARE_TOKEN = 'hardware_token',
  BIOMETRIC = 'biometric',
  BACKUP_CODES = 'backup_codes'
}

export enum DeviceType {
  MOBILE = 'mobile',
  DESKTOP = 'desktop',
  TABLET = 'tablet',
  UNKNOWN = 'unknown'
}

export enum SMSProvider {
  TWILIO = 'twilio',
  AWS_SNS = 'aws_sns',
  FIREBASE = 'firebase'
}

export enum MFAStatus {
  PENDING = 'pending',
  VERIFIED = 'verified',
  FAILED = 'failed',
  EXPIRED = 'expired'
}

// MFA Service
export class MFAService {
  private static instance: MFAService
  private securityService: SecurityService

  private constructor() {
    this.securityService = SecurityService.getInstance()
  }

  static getInstance(): MFAService {
    if (!MFAService.instance) {
      MFAService.instance = new MFAService()
    }
    return MFAService.instance
  }

  // MFA Method Management
  async setupTOTP(userId: string, deviceName: string): Promise<TOTPConfig> {
    try {
      const secret = this.generateTOTPSecret()
      const qrCode = await this.generateQRCode(userId, secret)
      const backupCodes = this.generateBackupCodes()

      await prisma.mfaMethod.create({
        data: {
          userId,
          type: MFAType.TOTP,
          name: deviceName,
          isEnabled: false, // Will be enabled after verification
          isPrimary: false,
          secret,
          backupCodes
        }
      })

      return { secret, qrCode, backupCodes }
    } catch (error) {
      console.error('TOTP setup error:', error)
      throw error
    }
  }

  async setupSMS(userId: string, phoneNumber: string): Promise<string> {
    try {
      const methodId = await prisma.mfaMethod.create({
        data: {
          userId,
          type: MFAType.SMS,
          name: `SMS - ${phoneNumber}`,
          isEnabled: false,
          isPrimary: false,
          phoneNumber
        }
      })

      // Send verification SMS
      const challenge = await this.createChallenge(userId, methodId.id, MFAType.SMS)
      await this.sendSMSChallenge(phoneNumber, challenge.challenge)

      return challenge.id
    } catch (error) {
      console.error('SMS setup error:', error)
      throw error
    }
  }

  async setupEmail(userId: string, email: string): Promise<string> {
    try {
      const methodId = await prisma.mfaMethod.create({
        data: {
          userId,
          type: MFAType.EMAIL,
          name: `Email - ${email}`,
          isEnabled: false,
          isPrimary: false,
          email
        }
      })

      // Send verification email
      const challenge = await this.createChallenge(userId, methodId.id, MFAType.EMAIL)
      await this.sendEmailChallenge(email, challenge.challenge)

      return challenge.id
    } catch (error) {
      console.error('Email setup error:', error)
      throw error
    }
  }

  async getMFAMethods(userId: string): Promise<MFAMethod[]> {
    try {
      const methods = await prisma.mfaMethod.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' }
      })

      return methods.map(method => ({
        id: method.id,
        userId: method.userId,
        type: method.type as MFAType,
        name: method.name,
        isEnabled: method.isEnabled,
        isPrimary: method.isPrimary,
        secret: method.secret,
        backupCodes: method.backupCodes,
        phoneNumber: method.phoneNumber,
        email: method.email,
        deviceInfo: method.deviceInfo ? JSON.parse(method.deviceInfo) : undefined,
        createdAt: method.createdAt,
        lastUsed: method.lastUsed
      }))
    } catch (error) {
      console.error('Error getting MFA methods:', error)
      return []
    }
  }

  async enableMFAMethod(methodId: string, verificationCode: string): Promise<boolean> {
    try {
      const method = await prisma.mfaMethod.findUnique({
        where: { id: methodId }
      })

      if (!method) throw new Error('MFA method not found')

      let isValid = false

      switch (method.type as MFAType) {
        case MFAType.TOTP:
          isValid = this.verifyTOTP(method.secret!, verificationCode)
          break
        case MFAType.SMS:
        case MFAType.EMAIL:
          isValid = await this.verifyChallenge(methodId, verificationCode)
          break
      }

      if (isValid) {
        await prisma.mfaMethod.update({
          where: { id: methodId },
          data: { isEnabled: true }
        })

        await this.securityService.logSecurityEvent({
          type: 'DATA_MODIFICATION' as any,
          severity: 'MEDIUM' as any,
          source: 'mfa_setup',
          userId: method.userId,
          details: { action: 'mfa_enabled', methodType: method.type }
        })

        return true
      }

      return false
    } catch (error) {
      console.error('MFA enable error:', error)
      return false
    }
  }

  async disableMFAMethod(methodId: string): Promise<void> {
    try {
      const method = await prisma.mfaMethod.findUnique({
        where: { id: methodId }
      })

      if (!method) throw new Error('MFA method not found')

      await prisma.mfaMethod.update({
        where: { id: methodId },
        data: { isEnabled: false }
      })

      await this.securityService.logSecurityEvent({
        type: 'DATA_MODIFICATION' as any,
        severity: 'HIGH' as any,
        source: 'mfa_setup',
        userId: method.userId,
        details: { action: 'mfa_disabled', methodType: method.type }
      })
    } catch (error) {
      console.error('MFA disable error:', error)
      throw error
    }
  }

  // MFA Challenge & Verification
  async createChallenge(userId: string, methodId: string, type: MFAType): Promise<MFAChallenge> {
    try {
      let challenge: string

      switch (type) {
        case MFAType.SMS:
        case MFAType.EMAIL:
          challenge = this.generateNumericCode(6)
          break
        case MFAType.PUSH:
          challenge = crypto.randomBytes(32).toString('hex')
          break
        default:
          challenge = crypto.randomBytes(16).toString('hex')
      }

      const mfaChallenge = await prisma.mfaChallenge.create({
        data: {
          userId,
          methodId,
          type,
          challenge,
          expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
          attempts: 0,
          maxAttempts: 3,
          isUsed: false
        }
      })

      return {
        id: mfaChallenge.id,
        userId: mfaChallenge.userId,
        methodId: mfaChallenge.methodId,
        type: mfaChallenge.type as MFAType,
        challenge: mfaChallenge.challenge,
        expiresAt: mfaChallenge.expiresAt,
        attempts: mfaChallenge.attempts,
        maxAttempts: mfaChallenge.maxAttempts,
        isUsed: mfaChallenge.isUsed,
        createdAt: mfaChallenge.createdAt
      }
    } catch (error) {
      console.error('Challenge creation error:', error)
      throw error
    }
  }

  async verifyChallenge(challengeId: string, code: string): Promise<boolean> {
    try {
      const challenge = await prisma.mfaChallenge.findUnique({
        where: { id: challengeId }
      })

      if (!challenge || challenge.isUsed || challenge.expiresAt < new Date()) {
        return false
      }

      if (challenge.attempts >= challenge.maxAttempts) {
        return false
      }

      // Update attempts
      await prisma.mfaChallenge.update({
        where: { id: challengeId },
        data: { attempts: challenge.attempts + 1 }
      })

      const isValid = challenge.challenge === code

      if (isValid) {
        await prisma.mfaChallenge.update({
          where: { id: challengeId },
          data: { isUsed: true }
        })

        await this.recordVerification(challenge.userId, challenge.methodId, true)
      } else {
        await this.recordVerification(challenge.userId, challenge.methodId, false)
      }

      return isValid
    } catch (error) {
      console.error('Challenge verification error:', error)
      return false
    }
  }

  async verifyMFA(userId: string, code: string, methodId?: string): Promise<boolean> {
    try {
      const methods = await this.getMFAMethods(userId)
      const enabledMethods = methods.filter(m => m.isEnabled)

      if (enabledMethods.length === 0) {
        return true // No MFA required
      }

      let targetMethod = methodId 
        ? enabledMethods.find(m => m.id === methodId)
        : enabledMethods.find(m => m.isPrimary) || enabledMethods[0]

      if (!targetMethod) {
        return false
      }

      let isValid = false

      switch (targetMethod.type) {
        case MFAType.TOTP:
          isValid = this.verifyTOTP(targetMethod.secret!, code)
          break
        case MFAType.BACKUP_CODES:
          isValid = await this.verifyBackupCode(targetMethod.id, code)
          break
        default:
          // For SMS/Email, code should be verified via challenge
          const activeChallenge = await this.getActiveChallenge(userId, targetMethod.id)
          if (activeChallenge) {
            isValid = await this.verifyChallenge(activeChallenge.id, code)
          }
      }

      if (isValid) {
        await prisma.mfaMethod.update({
          where: { id: targetMethod.id },
          data: { lastUsed: new Date() }
        })

        await this.securityService.logSecurityEvent({
          type: 'LOGIN_SUCCESS' as any,
          severity: 'LOW' as any,
          source: 'mfa_verification',
          userId,
          details: { methodType: targetMethod.type, methodId: targetMethod.id }
        })
      } else {
        await this.securityService.logSecurityEvent({
          type: 'LOGIN_FAILURE' as any,
          severity: 'MEDIUM' as any,
          source: 'mfa_verification',
          userId,
          details: { methodType: targetMethod.type, reason: 'invalid_code' }
        })
      }

      return isValid
    } catch (error) {
      console.error('MFA verification error:', error)
      return false
    }
  }

  // TOTP Implementation
  private generateTOTPSecret(): string {
    return crypto.randomBytes(20).toString('base32')
  }

  private async generateQRCode(userId: string, secret: string): Promise<string> {
    const user = await prisma.user.findUnique({ where: { id: userId } })
    const issuer = 'UniERP'
    const accountName = user?.email || userId
    
    const otpauthUrl = `otpauth://totp/${issuer}:${accountName}?secret=${secret}&issuer=${issuer}`
    
    // In a real implementation, you'd use a QR code library
    return `data:image/svg+xml;base64,${Buffer.from(`<svg>QR Code for: ${otpauthUrl}</svg>`).toString('base64')}`
  }

  private verifyTOTP(secret: string, token: string): boolean {
    const timeStep = Math.floor(Date.now() / 30000)
    
    // Check current time step and previous/next for clock drift
    for (let i = -1; i <= 1; i++) {
      const expectedToken = this.generateTOTPToken(secret, timeStep + i)
      if (expectedToken === token) {
        return true
      }
    }
    
    return false
  }

  private generateTOTPToken(secret: string, timeStep: number): string {
    const key = Buffer.from(secret, 'base32')
    const time = Buffer.alloc(8)
    time.writeUInt32BE(timeStep, 4)
    
    const hmac = crypto.createHmac('sha1', key)
    hmac.update(time)
    const hash = hmac.digest()
    
    const offset = hash[hash.length - 1] & 0x0f
    const binary = ((hash[offset] & 0x7f) << 24) |
                   ((hash[offset + 1] & 0xff) << 16) |
                   ((hash[offset + 2] & 0xff) << 8) |
                   (hash[offset + 3] & 0xff)
    
    const token = (binary % 1000000).toString().padStart(6, '0')
    return token
  }

  // Backup Codes
  private generateBackupCodes(): string[] {
    const codes: string[] = []
    for (let i = 0; i < 10; i++) {
      codes.push(crypto.randomBytes(4).toString('hex').toUpperCase())
    }
    return codes
  }

  private async verifyBackupCode(methodId: string, code: string): Promise<boolean> {
    try {
      const method = await prisma.mfaMethod.findUnique({
        where: { id: methodId }
      })

      if (!method || !method.backupCodes) {
        return false
      }

      const backupCodes = method.backupCodes as string[]
      const codeIndex = backupCodes.indexOf(code.toUpperCase())

      if (codeIndex === -1) {
        return false
      }

      // Remove used backup code
      backupCodes.splice(codeIndex, 1)
      
      await prisma.mfaMethod.update({
        where: { id: methodId },
        data: { backupCodes }
      })

      return true
    } catch (error) {
      console.error('Backup code verification error:', error)
      return false
    }
  }

  // SMS & Email Challenges
  private async sendSMSChallenge(phoneNumber: string, code: string): Promise<void> {
    // Implementation would integrate with SMS provider
    console.log(`SMS to ${phoneNumber}: Your verification code is ${code}`)
  }

  private async sendEmailChallenge(email: string, code: string): Promise<void> {
    // Implementation would integrate with email service
    console.log(`Email to ${email}: Your verification code is ${code}`)
  }

  // Utility Methods
  private generateNumericCode(length: number): string {
    let code = ''
    for (let i = 0; i < length; i++) {
      code += Math.floor(Math.random() * 10).toString()
    }
    return code
  }

  private async getActiveChallenge(userId: string, methodId: string): Promise<MFAChallenge | null> {
    try {
      const challenge = await prisma.mfaChallenge.findFirst({
        where: {
          userId,
          methodId,
          isUsed: false,
          expiresAt: { gt: new Date() }
        },
        orderBy: { createdAt: 'desc' }
      })

      return challenge ? {
        id: challenge.id,
        userId: challenge.userId,
        methodId: challenge.methodId,
        type: challenge.type as MFAType,
        challenge: challenge.challenge,
        expiresAt: challenge.expiresAt,
        attempts: challenge.attempts,
        maxAttempts: challenge.maxAttempts,
        isUsed: challenge.isUsed,
        createdAt: challenge.createdAt
      } : null
    } catch (error) {
      console.error('Error getting active challenge:', error)
      return null
    }
  }

  private async recordVerification(userId: string, methodId: string, success: boolean): Promise<void> {
    try {
      await prisma.mfaVerification.create({
        data: {
          userId,
          methodId,
          success,
          ipAddress: 'unknown', // Would be passed from request
          userAgent: 'unknown', // Would be passed from request
          timestamp: new Date()
        }
      })
    } catch (error) {
      console.error('Error recording verification:', error)
    }
  }

  // Device Trust Management
  async trustDevice(userId: string, deviceInfo: DeviceInfo): Promise<string> {
    try {
      const deviceToken = crypto.randomBytes(32).toString('hex')
      
      await prisma.trustedDevice.create({
        data: {
          userId,
          token: deviceToken,
          name: deviceInfo.name,
          type: deviceInfo.type,
          fingerprint: deviceInfo.fingerprint,
          isTrusted: true,
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
        }
      })

      return deviceToken
    } catch (error) {
      console.error('Device trust error:', error)
      throw error
    }
  }

  async isDeviceTrusted(userId: string, deviceToken: string): Promise<boolean> {
    try {
      const device = await prisma.trustedDevice.findFirst({
        where: {
          userId,
          token: deviceToken,
          isTrusted: true,
          expiresAt: { gt: new Date() }
        }
      })

      return !!device
    } catch (error) {
      console.error('Device trust check error:', error)
      return false
    }
  }

  async revokeTrustedDevice(userId: string, deviceToken: string): Promise<void> {
    try {
      await prisma.trustedDevice.updateMany({
        where: { userId, token: deviceToken },
        data: { isTrusted: false }
      })
    } catch (error) {
      console.error('Device revocation error:', error)
    }
  }

  // MFA Policy Management
  async isMFARequired(userId: string): Promise<boolean> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { role: true }
      })

      if (!user) return false

      // Check if user role requires MFA
      const roleRequiresMFA = user.role?.permissions?.includes('require_mfa') || false
      
      // Check if user has admin privileges
      const isAdmin = user.role?.name === 'ADMIN' || user.role?.name === 'SUPER_ADMIN'
      
      return roleRequiresMFA || isAdmin
    } catch (error) {
      console.error('MFA requirement check error:', error)
      return false
    }
  }

  async getMFAStatus(userId: string): Promise<{
    isRequired: boolean
    isConfigured: boolean
    enabledMethods: MFAType[]
    recommendedActions: string[]
  }> {
    try {
      const isRequired = await this.isMFARequired(userId)
      const methods = await this.getMFAMethods(userId)
      const enabledMethods = methods.filter(m => m.isEnabled).map(m => m.type)
      
      const recommendedActions: string[] = []
      
      if (isRequired && enabledMethods.length === 0) {
        recommendedActions.push('Set up at least one MFA method')
      }
      
      if (enabledMethods.length === 1) {
        recommendedActions.push('Set up a backup MFA method')
      }
      
      if (!enabledMethods.includes(MFAType.BACKUP_CODES)) {
        recommendedActions.push('Generate backup codes')
      }

      return {
        isRequired,
        isConfigured: enabledMethods.length > 0,
        enabledMethods,
        recommendedActions
      }
    } catch (error) {
      console.error('MFA status check error:', error)
      return {
        isRequired: false,
        isConfigured: false,
        enabledMethods: [],
        recommendedActions: []
      }
    }
  }
}

export {
  MFAService,
  MFAMethod,
  MFAChallenge,
  TOTPConfig,
  MFAType,
  DeviceType,
  MFAStatus
}
