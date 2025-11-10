import { prisma } from './prisma'
import { TenantContext } from './multi-tenant'
import { AuditTrailService, AuditCategory, AuditSeverity } from './audit-trail'
import * as fs from 'fs/promises'
import * as path from 'path'
import * as crypto from 'crypto'

// Backup Types
export interface BackupConfig {
  id: string
  tenantId: string
  name: string
  description?: string
  type: BackupType
  schedule: BackupSchedule
  retention: BackupRetention
  encryption: BackupEncryption
  storage: BackupStorage
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface BackupJob {
  id: string
  configId: string
  tenantId: string
  status: BackupStatus
  type: BackupType
  startTime: Date
  endTime?: Date
  size?: number
  location: string
  checksum?: string
  metadata?: Record<string, any>
  error?: string
}

export enum BackupType {
  FULL = 'full',
  INCREMENTAL = 'incremental',
  DIFFERENTIAL = 'differential',
  SCHEMA_ONLY = 'schema_only',
  DATA_ONLY = 'data_only'
}

export enum BackupStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

export interface BackupSchedule {
  frequency: 'daily' | 'weekly' | 'monthly' | 'custom'
  time: string // HH:MM format
  dayOfWeek?: number // 0-6 for weekly
  dayOfMonth?: number // 1-31 for monthly
  cronExpression?: string // for custom schedules
}

export interface BackupRetention {
  keepDaily: number
  keepWeekly: number
  keepMonthly: number
  keepYearly: number
}

export interface BackupEncryption {
  enabled: boolean
  algorithm: 'AES-256-GCM' | 'AES-256-CBC'
  keyId?: string
}

export interface BackupStorage {
  type: 'local' | 's3' | 'gcs' | 'azure'
  config: Record<string, any>
}

export interface RestoreOptions {
  targetTime?: Date
  includeSchema: boolean
  includeData: boolean
  tables?: string[]
  excludeTables?: string[]
  validateOnly: boolean
}

export interface RestoreJob {
  id: string
  tenantId: string
  backupId: string
  status: BackupStatus
  options: RestoreOptions
  startTime: Date
  endTime?: Date
  progress: number
  error?: string
}

// Backup & Recovery Service
export class BackupRecoveryService {
  
  // Backup Configuration Management
  static async createBackupConfig(configData: Omit<BackupConfig, 'id' | 'createdAt' | 'updatedAt'>): Promise<BackupConfig> {
    try {
      const tenantId = configData.tenantId || TenantContext.getInstance().getTenantId()
      if (!tenantId) {
        throw new Error('Tenant context required')
      }

      const config = await prisma.backupConfig.create({
        data: {
          tenantId,
          name: configData.name,
          description: configData.description,
          type: configData.type,
          schedule: configData.schedule,
          retention: configData.retention,
          encryption: configData.encryption,
          storage: configData.storage,
          isActive: configData.isActive
        }
      })

      await AuditTrailService.logEvent({
        userId: 'system',
        action: 'create_backup_config',
        resource: 'backup_config',
        resourceId: config.id,
        newValues: config,
        category: AuditCategory.SYSTEM_CONFIGURATION,
        severity: AuditSeverity.MEDIUM,
        status: 'success'
      })

      return this.mapPrismaBackupConfig(config)
    } catch (error) {
      console.error('Error creating backup config:', error)
      throw error
    }
  }

  static async getBackupConfigs(tenantId?: string): Promise<BackupConfig[]> {
    try {
      const currentTenantId = tenantId || TenantContext.getInstance().getTenantId()
      if (!currentTenantId) return []

      const configs = await prisma.backupConfig.findMany({
        where: { tenantId: currentTenantId },
        orderBy: { createdAt: 'desc' }
      })

      return configs.map(this.mapPrismaBackupConfig)
    } catch (error) {
      console.error('Error getting backup configs:', error)
      return []
    }
  }

  // Backup Execution
  static async createBackup(configId: string, type?: BackupType): Promise<BackupJob> {
    try {
      const config = await prisma.backupConfig.findUnique({
        where: { id: configId }
      })

      if (!config) {
        throw new Error('Backup configuration not found')
      }

      const job = await prisma.backupJob.create({
        data: {
          configId,
          tenantId: config.tenantId,
          status: BackupStatus.PENDING,
          type: type || config.type,
          startTime: new Date(),
          location: this.generateBackupLocation(config.tenantId, type || config.type),
          metadata: {}
        }
      })

      // Start backup process asynchronously
      this.executeBackup(job.id).catch(error => {
        console.error('Backup execution failed:', error)
      })

      return this.mapPrismaBackupJob(job)
    } catch (error) {
      console.error('Error creating backup:', error)
      throw error
    }
  }

  static async executeBackup(jobId: string): Promise<void> {
    let job = await prisma.backupJob.findUnique({
      where: { id: jobId },
      include: { config: true }
    })

    if (!job) {
      throw new Error('Backup job not found')
    }

    try {
      // Update status to running
      await prisma.backupJob.update({
        where: { id: jobId },
        data: { status: BackupStatus.RUNNING }
      })

      // Execute backup based on type
      let backupData: any
      switch (job.type) {
        case BackupType.FULL:
          backupData = await this.performFullBackup(job.tenantId)
          break
        case BackupType.INCREMENTAL:
          backupData = await this.performIncrementalBackup(job.tenantId)
          break
        case BackupType.SCHEMA_ONLY:
          backupData = await this.performSchemaBackup(job.tenantId)
          break
        case BackupType.DATA_ONLY:
          backupData = await this.performDataBackup(job.tenantId)
          break
        default:
          throw new Error(`Unsupported backup type: ${job.type}`)
      }

      // Encrypt if required
      if (job.config.encryption.enabled) {
        backupData = await this.encryptBackup(backupData, job.config.encryption)
      }

      // Store backup
      const size = await this.storeBackup(job.location, backupData, job.config.storage)
      const checksum = this.calculateChecksum(backupData)

      // Update job status
      await prisma.backupJob.update({
        where: { id: jobId },
        data: {
          status: BackupStatus.COMPLETED,
          endTime: new Date(),
          size,
          checksum
        }
      })

      // Log audit event
      await AuditTrailService.logEvent({
        userId: 'system',
        action: 'backup_completed',
        resource: 'backup',
        resourceId: jobId,
        metadata: { size, type: job.type },
        category: AuditCategory.SYSTEM_CONFIGURATION,
        severity: AuditSeverity.LOW,
        status: 'success'
      })

      // Clean up old backups based on retention policy
      await this.cleanupOldBackups(job.configId, job.config.retention)

    } catch (error) {
      console.error('Backup execution error:', error)
      
      await prisma.backupJob.update({
        where: { id: jobId },
        data: {
          status: BackupStatus.FAILED,
          endTime: new Date(),
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      })

      await AuditTrailService.logEvent({
        userId: 'system',
        action: 'backup_failed',
        resource: 'backup',
        resourceId: jobId,
        metadata: { error: error instanceof Error ? error.message : 'Unknown error' },
        category: AuditCategory.SYSTEM_CONFIGURATION,
        severity: AuditSeverity.HIGH,
        status: 'failure'
      })

      throw error
    }
  }

  // Restore Operations
  static async createRestoreJob(backupId: string, options: RestoreOptions): Promise<RestoreJob> {
    try {
      const backup = await prisma.backupJob.findUnique({
        where: { id: backupId }
      })

      if (!backup || backup.status !== BackupStatus.COMPLETED) {
        throw new Error('Valid backup not found')
      }

      const restoreJob = await prisma.restoreJob.create({
        data: {
          tenantId: backup.tenantId,
          backupId,
          status: BackupStatus.PENDING,
          options,
          startTime: new Date(),
          progress: 0
        }
      })

      // Start restore process asynchronously
      if (!options.validateOnly) {
        this.executeRestore(restoreJob.id).catch(error => {
          console.error('Restore execution failed:', error)
        })
      }

      return this.mapPrismaRestoreJob(restoreJob)
    } catch (error) {
      console.error('Error creating restore job:', error)
      throw error
    }
  }

  static async executeRestore(jobId: string): Promise<void> {
    const job = await prisma.restoreJob.findUnique({
      where: { id: jobId },
      include: {
        backup: {
          include: { config: true }
        }
      }
    })

    if (!job) {
      throw new Error('Restore job not found')
    }

    try {
      await prisma.restoreJob.update({
        where: { id: jobId },
        data: { status: BackupStatus.RUNNING }
      })

      // Load backup data
      let backupData = await this.loadBackup(job.backup.location, job.backup.config.storage)

      // Decrypt if necessary
      if (job.backup.config.encryption.enabled) {
        backupData = await this.decryptBackup(backupData, job.backup.config.encryption)
      }

      // Validate backup integrity
      const isValid = await this.validateBackup(backupData, job.backup.checksum)
      if (!isValid) {
        throw new Error('Backup integrity validation failed')
      }

      // Perform restore
      await this.performRestore(job.tenantId, backupData, job.options)

      await prisma.restoreJob.update({
        where: { id: jobId },
        data: {
          status: BackupStatus.COMPLETED,
          endTime: new Date(),
          progress: 100
        }
      })

      await AuditTrailService.logEvent({
        userId: 'system',
        action: 'restore_completed',
        resource: 'restore',
        resourceId: jobId,
        metadata: { backupId: job.backupId },
        category: AuditCategory.SYSTEM_CONFIGURATION,
        severity: AuditSeverity.HIGH,
        status: 'success'
      })

    } catch (error) {
      console.error('Restore execution error:', error)
      
      await prisma.restoreJob.update({
        where: { id: jobId },
        data: {
          status: BackupStatus.FAILED,
          endTime: new Date(),
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      })

      throw error
    }
  }

  // Backup Operations
  private static async performFullBackup(tenantId: string): Promise<any> {
    // Get all tenant data
    const data = {
      users: await prisma.user.findMany({ where: { tenantId } }),
      students: await prisma.student.findMany({ where: { tenantId } }),
      faculty: await prisma.faculty.findMany({ where: { tenantId } }),
      courses: await prisma.course.findMany({ where: { tenantId } }),
      enrollments: await prisma.enrollment.findMany({ where: { tenantId } }),
      grades: await prisma.grade.findMany({ where: { tenantId } }),
      attendanceRecords: await prisma.attendanceRecord.findMany({ where: { tenantId } }),
      feeRecords: await prisma.feeRecord.findMany({ where: { tenantId } }),
      books: await prisma.book.findMany({ where: { tenantId } }),
      libraryIssues: await prisma.libraryIssue.findMany({ where: { tenantId } }),
      examinations: await prisma.examination.findMany({ where: { tenantId } }),
      examResults: await prisma.examResult.findMany({ where: { tenantId } }),
      // Add other tables as needed
    }

    return {
      type: 'full',
      timestamp: new Date().toISOString(),
      tenantId,
      data,
      metadata: {
        version: '1.0',
        recordCounts: Object.fromEntries(
          Object.entries(data).map(([key, value]) => [key, Array.isArray(value) ? value.length : 0])
        )
      }
    }
  }

  private static async performIncrementalBackup(tenantId: string): Promise<any> {
    // Get last backup timestamp
    const lastBackup = await prisma.backupJob.findFirst({
      where: {
        tenantId,
        status: BackupStatus.COMPLETED,
        type: { in: [BackupType.FULL, BackupType.INCREMENTAL] }
      },
      orderBy: { endTime: 'desc' }
    })

    const since = lastBackup?.endTime || new Date(0)

    // Get only changed records since last backup
    const data = {
      users: await prisma.user.findMany({
        where: {
          tenantId,
          updatedAt: { gt: since }
        }
      }),
      students: await prisma.student.findMany({
        where: {
          tenantId,
          updatedAt: { gt: since }
        }
      }),
      // Add other tables with timestamp filtering
    }

    return {
      type: 'incremental',
      timestamp: new Date().toISOString(),
      tenantId,
      since: since.toISOString(),
      data,
      metadata: {
        version: '1.0',
        recordCounts: Object.fromEntries(
          Object.entries(data).map(([key, value]) => [key, Array.isArray(value) ? value.length : 0])
        )
      }
    }
  }

  private static async performSchemaBackup(tenantId: string): Promise<any> {
    // This would export database schema
    // Implementation depends on your database setup
    return {
      type: 'schema_only',
      timestamp: new Date().toISOString(),
      tenantId,
      schema: {
        // Database schema definition
        tables: [],
        indexes: [],
        constraints: []
      }
    }
  }

  private static async performDataBackup(tenantId: string): Promise<any> {
    // Similar to full backup but without schema
    return this.performFullBackup(tenantId)
  }

  // Storage Operations
  private static async storeBackup(location: string, data: any, storage: BackupStorage): Promise<number> {
    const serializedData = JSON.stringify(data)
    
    switch (storage.type) {
      case 'local':
        await this.storeLocalBackup(location, serializedData)
        break
      case 's3':
        await this.storeS3Backup(location, serializedData, storage.config)
        break
      // Add other storage providers
      default:
        throw new Error(`Unsupported storage type: ${storage.type}`)
    }

    return Buffer.byteLength(serializedData, 'utf8')
  }

  private static async storeLocalBackup(location: string, data: string): Promise<void> {
    const backupDir = path.dirname(location)
    await fs.mkdir(backupDir, { recursive: true })
    await fs.writeFile(location, data, 'utf8')
  }

  private static async storeS3Backup(location: string, data: string, config: any): Promise<void> {
    // Implementation for S3 storage
    // Would use AWS SDK
    console.log('S3 backup storage not implemented yet')
  }

  private static async loadBackup(location: string, storage: BackupStorage): Promise<any> {
    let data: string
    
    switch (storage.type) {
      case 'local':
        data = await fs.readFile(location, 'utf8')
        break
      case 's3':
        data = await this.loadS3Backup(location, storage.config)
        break
      default:
        throw new Error(`Unsupported storage type: ${storage.type}`)
    }

    return JSON.parse(data)
  }

  private static async loadS3Backup(location: string, config: any): Promise<string> {
    // Implementation for S3 loading
    throw new Error('S3 backup loading not implemented yet')
  }

  // Encryption/Decryption
  private static async encryptBackup(data: any, encryption: BackupEncryption): Promise<string> {
    const serializedData = JSON.stringify(data)
    const key = crypto.randomBytes(32) // In production, use proper key management
    const iv = crypto.randomBytes(16)
    
    const cipher = crypto.createCipher(encryption.algorithm, key)
    let encrypted = cipher.update(serializedData, 'utf8', 'hex')
    encrypted += cipher.final('hex')
    
    return JSON.stringify({
      encrypted,
      iv: iv.toString('hex'),
      algorithm: encryption.algorithm
    })
  }

  private static async decryptBackup(encryptedData: string, encryption: BackupEncryption): Promise<any> {
    const { encrypted, iv, algorithm } = JSON.parse(encryptedData)
    const key = crypto.randomBytes(32) // In production, retrieve from key management
    
    const decipher = crypto.createDecipher(algorithm, key)
    let decrypted = decipher.update(encrypted, 'hex', 'utf8')
    decrypted += decipher.final('utf8')
    
    return JSON.parse(decrypted)
  }

  // Validation
  private static async validateBackup(data: any, expectedChecksum?: string): Promise<boolean> {
    if (!expectedChecksum) return true
    
    const actualChecksum = this.calculateChecksum(data)
    return actualChecksum === expectedChecksum
  }

  private static calculateChecksum(data: any): string {
    const serializedData = JSON.stringify(data)
    return crypto.createHash('sha256').update(serializedData).digest('hex')
  }

  // Restore Operations
  private static async performRestore(tenantId: string, backupData: any, options: RestoreOptions): Promise<void> {
    // This is a simplified restore - in production you'd need more sophisticated logic
    
    if (options.includeSchema) {
      // Restore schema if included
    }

    if (options.includeData) {
      // Restore data tables
      for (const [tableName, records] of Object.entries(backupData.data)) {
        if (options.tables && !options.tables.includes(tableName)) continue
        if (options.excludeTables && options.excludeTables.includes(tableName)) continue
        
        // Clear existing data (be very careful with this in production!)
        // await this.clearTableData(tableName, tenantId)
        
        // Insert backup data
        // await this.insertTableData(tableName, records)
      }
    }
  }

  // Cleanup
  private static async cleanupOldBackups(configId: string, retention: BackupRetention): Promise<void> {
    const cutoffDates = {
      daily: new Date(Date.now() - retention.keepDaily * 24 * 60 * 60 * 1000),
      weekly: new Date(Date.now() - retention.keepWeekly * 7 * 24 * 60 * 60 * 1000),
      monthly: new Date(Date.now() - retention.keepMonthly * 30 * 24 * 60 * 60 * 1000),
      yearly: new Date(Date.now() - retention.keepYearly * 365 * 24 * 60 * 60 * 1000)
    }

    // Delete old backups based on retention policy
    await prisma.backupJob.deleteMany({
      where: {
        configId,
        status: BackupStatus.COMPLETED,
        endTime: { lt: cutoffDates.daily }
      }
    })
  }

  // Helper Methods
  private static generateBackupLocation(tenantId: string, type: BackupType): string {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    return `backups/${tenantId}/${type}/${timestamp}.backup`
  }

  private static mapPrismaBackupConfig(config: any): BackupConfig {
    return {
      id: config.id,
      tenantId: config.tenantId,
      name: config.name,
      description: config.description,
      type: config.type,
      schedule: config.schedule,
      retention: config.retention,
      encryption: config.encryption,
      storage: config.storage,
      isActive: config.isActive,
      createdAt: config.createdAt,
      updatedAt: config.updatedAt
    }
  }

  private static mapPrismaBackupJob(job: any): BackupJob {
    return {
      id: job.id,
      configId: job.configId,
      tenantId: job.tenantId,
      status: job.status,
      type: job.type,
      startTime: job.startTime,
      endTime: job.endTime,
      size: job.size,
      location: job.location,
      checksum: job.checksum,
      metadata: job.metadata,
      error: job.error
    }
  }

  private static mapPrismaRestoreJob(job: any): RestoreJob {
    return {
      id: job.id,
      tenantId: job.tenantId,
      backupId: job.backupId,
      status: job.status,
      options: job.options,
      startTime: job.startTime,
      endTime: job.endTime,
      progress: job.progress,
      error: job.error
    }
  }
}

// Backup Scheduler
export class BackupScheduler {
  private static scheduledJobs = new Map<string, NodeJS.Timeout>()

  static async scheduleBackups(): Promise<void> {
    const configs = await prisma.backupConfig.findMany({
      where: { isActive: true }
    })

    for (const config of configs) {
      this.scheduleBackup(config)
    }
  }

  static scheduleBackup(config: any): void {
    // Cancel existing schedule if any
    const existingJob = this.scheduledJobs.get(config.id)
    if (existingJob) {
      clearTimeout(existingJob)
    }

    // Calculate next execution time
    const nextExecution = this.calculateNextExecution(config.schedule)
    const delay = nextExecution.getTime() - Date.now()

    if (delay > 0) {
      const job = setTimeout(async () => {
        try {
          await BackupRecoveryService.createBackup(config.id)
          // Reschedule for next execution
          this.scheduleBackup(config)
        } catch (error) {
          console.error('Scheduled backup failed:', error)
        }
      }, delay)

      this.scheduledJobs.set(config.id, job)
    }
  }

  static unscheduleBackup(configId: string): void {
    const job = this.scheduledJobs.get(configId)
    if (job) {
      clearTimeout(job)
      this.scheduledJobs.delete(configId)
    }
  }

  private static calculateNextExecution(schedule: BackupSchedule): Date {
    const now = new Date()
    const [hours, minutes] = schedule.time.split(':').map(Number)
    
    let nextExecution = new Date(now)
    nextExecution.setHours(hours, minutes, 0, 0)

    // If time has passed today, schedule for tomorrow/next occurrence
    if (nextExecution <= now) {
      switch (schedule.frequency) {
        case 'daily':
          nextExecution.setDate(nextExecution.getDate() + 1)
          break
        case 'weekly':
          nextExecution.setDate(nextExecution.getDate() + 7)
          break
        case 'monthly':
          nextExecution.setMonth(nextExecution.getMonth() + 1)
          break
      }
    }

    return nextExecution
  }
}

export {
  BackupRecoveryService,
  BackupScheduler,
  BackupConfig,
  BackupJob,
  RestoreJob,
  BackupType,
  BackupStatus
}
