import { prisma } from './prisma'
import { TenantContext } from './multi-tenant'

// Audit Trail Types
export interface AuditEvent {
  id: string
  tenantId: string
  userId?: string
  sessionId?: string
  action: string
  resource: string
  resourceId?: string
  oldValues?: Record<string, any>
  newValues?: Record<string, any>
  metadata?: Record<string, any>
  ipAddress?: string
  userAgent?: string
  location?: string
  severity: AuditSeverity
  category: AuditCategory
  status: 'success' | 'failure' | 'pending'
  timestamp: Date
  expiresAt?: Date
}

export enum AuditSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

export enum AuditCategory {
  AUTHENTICATION = 'authentication',
  AUTHORIZATION = 'authorization',
  DATA_ACCESS = 'data_access',
  DATA_MODIFICATION = 'data_modification',
  SYSTEM_CONFIGURATION = 'system_configuration',
  USER_MANAGEMENT = 'user_management',
  FINANCIAL = 'financial',
  ACADEMIC = 'academic',
  SECURITY = 'security',
  COMPLIANCE = 'compliance',
  API_ACCESS = 'api_access',
  EXPORT_IMPORT = 'export_import'
}

export interface AuditFilter {
  tenantId?: string
  userId?: string
  action?: string
  resource?: string
  severity?: AuditSeverity
  category?: AuditCategory
  status?: string
  startDate?: Date
  endDate?: Date
  ipAddress?: string
  limit?: number
  offset?: number
}

export interface AuditSummary {
  totalEvents: number
  eventsByCategory: Record<string, number>
  eventsBySeverity: Record<string, number>
  topUsers: Array<{ userId: string; count: number }>
  topActions: Array<{ action: string; count: number }>
  recentEvents: AuditEvent[]
}

// Audit Trail Service
export class AuditTrailService {
  
  // Create audit event
  static async logEvent(eventData: Omit<AuditEvent, 'id' | 'timestamp' | 'tenantId'>): Promise<AuditEvent> {
    try {
      const tenantId = TenantContext.getInstance().getTenantId()
      if (!tenantId) {
        throw new Error('Tenant context required for audit logging')
      }

      // Calculate expiration date based on tenant settings
      const tenant = TenantContext.getInstance().getCurrentTenant()
      const retentionDays = tenant?.settings.auditLogRetention || 90
      const expiresAt = new Date()
      expiresAt.setDate(expiresAt.getDate() + retentionDays)

      const auditEvent = await prisma.auditEvent.create({
        data: {
          tenantId,
          userId: eventData.userId,
          sessionId: eventData.sessionId,
          action: eventData.action,
          resource: eventData.resource,
          resourceId: eventData.resourceId,
          oldValues: eventData.oldValues || {},
          newValues: eventData.newValues || {},
          metadata: eventData.metadata || {},
          ipAddress: eventData.ipAddress,
          userAgent: eventData.userAgent,
          location: eventData.location,
          severity: eventData.severity,
          category: eventData.category,
          status: eventData.status,
          expiresAt
        }
      })

      return this.mapPrismaAuditEvent(auditEvent)
    } catch (error) {
      console.error('Error logging audit event:', error)
      throw error
    }
  }

  // Get audit events
  static async getEvents(filter: AuditFilter = {}): Promise<{ events: AuditEvent[], total: number }> {
    try {
      const tenantId = filter.tenantId || TenantContext.getInstance().getTenantId()
      if (!tenantId) {
        throw new Error('Tenant context required')
      }

      const where: any = { tenantId }
      
      if (filter.userId) where.userId = filter.userId
      if (filter.action) where.action = { contains: filter.action, mode: 'insensitive' }
      if (filter.resource) where.resource = filter.resource
      if (filter.severity) where.severity = filter.severity
      if (filter.category) where.category = filter.category
      if (filter.status) where.status = filter.status
      if (filter.ipAddress) where.ipAddress = filter.ipAddress
      
      if (filter.startDate || filter.endDate) {
        where.timestamp = {}
        if (filter.startDate) where.timestamp.gte = filter.startDate
        if (filter.endDate) where.timestamp.lte = filter.endDate
      }

      const [events, total] = await Promise.all([
        prisma.auditEvent.findMany({
          where,
          orderBy: { timestamp: 'desc' },
          take: filter.limit || 50,
          skip: filter.offset || 0,
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true
              }
            }
          }
        }),
        prisma.auditEvent.count({ where })
      ])

      return {
        events: events.map(this.mapPrismaAuditEvent),
        total
      }
    } catch (error) {
      console.error('Error getting audit events:', error)
      return { events: [], total: 0 }
    }
  }

  // Get audit summary
  static async getSummary(filter: Omit<AuditFilter, 'limit' | 'offset'> = {}): Promise<AuditSummary> {
    try {
      const tenantId = filter.tenantId || TenantContext.getInstance().getTenantId()
      if (!tenantId) {
        throw new Error('Tenant context required')
      }

      const where: any = { tenantId }
      
      if (filter.startDate || filter.endDate) {
        where.timestamp = {}
        if (filter.startDate) where.timestamp.gte = filter.startDate
        if (filter.endDate) where.timestamp.lte = filter.endDate
      }

      const [
        totalEvents,
        eventsByCategory,
        eventsBySeverity,
        topUsers,
        topActions,
        recentEvents
      ] = await Promise.all([
        // Total events count
        prisma.auditEvent.count({ where }),
        
        // Events by category
        prisma.auditEvent.groupBy({
          by: ['category'],
          where,
          _count: { id: true }
        }),
        
        // Events by severity
        prisma.auditEvent.groupBy({
          by: ['severity'],
          where,
          _count: { id: true }
        }),
        
        // Top users by activity
        prisma.auditEvent.groupBy({
          by: ['userId'],
          where: { ...where, userId: { not: null } },
          _count: { id: true },
          orderBy: { _count: { id: 'desc' } },
          take: 10
        }),
        
        // Top actions
        prisma.auditEvent.groupBy({
          by: ['action'],
          where,
          _count: { id: true },
          orderBy: { _count: { id: 'desc' } },
          take: 10
        }),
        
        // Recent events
        prisma.auditEvent.findMany({
          where,
          orderBy: { timestamp: 'desc' },
          take: 20,
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true
              }
            }
          }
        })
      ])

      return {
        totalEvents,
        eventsByCategory: Object.fromEntries(
          eventsByCategory.map(item => [item.category, item._count.id])
        ),
        eventsBySeverity: Object.fromEntries(
          eventsBySeverity.map(item => [item.severity, item._count.id])
        ),
        topUsers: topUsers.map(item => ({
          userId: item.userId!,
          count: item._count.id
        })),
        topActions: topActions.map(item => ({
          action: item.action,
          count: item._count.id
        })),
        recentEvents: recentEvents.map(this.mapPrismaAuditEvent)
      }
    } catch (error) {
      console.error('Error getting audit summary:', error)
      return {
        totalEvents: 0,
        eventsByCategory: {},
        eventsBySeverity: {},
        topUsers: [],
        topActions: [],
        recentEvents: []
      }
    }
  }

  // Export audit logs
  static async exportLogs(filter: AuditFilter = {}, format: 'json' | 'csv' = 'json'): Promise<string> {
    try {
      const { events } = await this.getEvents({ ...filter, limit: 10000 })
      
      if (format === 'csv') {
        return this.convertToCSV(events)
      }
      
      return JSON.stringify(events, null, 2)
    } catch (error) {
      console.error('Error exporting audit logs:', error)
      throw error
    }
  }

  // Clean up expired logs
  static async cleanupExpiredLogs(): Promise<number> {
    try {
      const result = await prisma.auditEvent.deleteMany({
        where: {
          expiresAt: {
            lt: new Date()
          }
        }
      })

      console.log(`Cleaned up ${result.count} expired audit logs`)
      return result.count
    } catch (error) {
      console.error('Error cleaning up expired logs:', error)
      return 0
    }
  }

  // Search audit logs
  static async searchLogs(query: string, filter: AuditFilter = {}): Promise<AuditEvent[]> {
    try {
      const tenantId = filter.tenantId || TenantContext.getInstance().getTenantId()
      if (!tenantId) {
        throw new Error('Tenant context required')
      }

      const events = await prisma.auditEvent.findMany({
        where: {
          tenantId,
          OR: [
            { action: { contains: query, mode: 'insensitive' } },
            { resource: { contains: query, mode: 'insensitive' } },
            { resourceId: { contains: query, mode: 'insensitive' } },
            { metadata: { path: ['searchable'], string_contains: query } }
          ]
        },
        orderBy: { timestamp: 'desc' },
        take: filter.limit || 100,
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true
            }
          }
        }
      })

      return events.map(this.mapPrismaAuditEvent)
    } catch (error) {
      console.error('Error searching audit logs:', error)
      return []
    }
  }

  // Helper methods
  private static mapPrismaAuditEvent(event: any): AuditEvent {
    return {
      id: event.id,
      tenantId: event.tenantId,
      userId: event.userId,
      sessionId: event.sessionId,
      action: event.action,
      resource: event.resource,
      resourceId: event.resourceId,
      oldValues: event.oldValues || {},
      newValues: event.newValues || {},
      metadata: event.metadata || {},
      ipAddress: event.ipAddress,
      userAgent: event.userAgent,
      location: event.location,
      severity: event.severity,
      category: event.category,
      status: event.status,
      timestamp: event.timestamp,
      expiresAt: event.expiresAt
    }
  }

  private static convertToCSV(events: AuditEvent[]): string {
    if (events.length === 0) return ''

    const headers = [
      'ID', 'Timestamp', 'User ID', 'Action', 'Resource', 'Resource ID',
      'Severity', 'Category', 'Status', 'IP Address', 'User Agent'
    ]

    const rows = events.map(event => [
      event.id,
      event.timestamp.toISOString(),
      event.userId || '',
      event.action,
      event.resource,
      event.resourceId || '',
      event.severity,
      event.category,
      event.status,
      event.ipAddress || '',
      event.userAgent || ''
    ])

    return [headers, ...rows]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n')
  }
}

// Audit Decorator for automatic logging
export function Auditable(options: {
  action: string
  resource: string
  category: AuditCategory
  severity?: AuditSeverity
}) {
  return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
    const method = descriptor.value

    descriptor.value = async function (...args: any[]) {
      const startTime = Date.now()
      let result: any
      let status: 'success' | 'failure' = 'success'
      let error: any

      try {
        result = await method.apply(this, args)
        return result
      } catch (err) {
        error = err
        status = 'failure'
        throw err
      } finally {
        try {
          // Extract context from arguments or this
          const context = this.auditContext || {}
          
          await AuditTrailService.logEvent({
            userId: context.userId,
            sessionId: context.sessionId,
            action: options.action,
            resource: options.resource,
            resourceId: context.resourceId,
            oldValues: context.oldValues,
            newValues: status === 'success' ? result : undefined,
            metadata: {
              duration: Date.now() - startTime,
              error: error?.message,
              ...context.metadata
            },
            ipAddress: context.ipAddress,
            userAgent: context.userAgent,
            location: context.location,
            severity: options.severity || AuditSeverity.LOW,
            category: options.category,
            status
          })
        } catch (auditError) {
          console.error('Failed to log audit event:', auditError)
        }
      }
    }

    return descriptor
  }
}

// Middleware for automatic audit logging
export function auditMiddleware(options: {
  action?: string
  resource?: string
  category: AuditCategory
  severity?: AuditSeverity
}) {
  return async (req: any, res: any, next: any) => {
    const startTime = Date.now()
    
    // Store original end function
    const originalEnd = res.end
    
    // Override end function to log audit event
    res.end = function (chunk: any, encoding: any) {
      const duration = Date.now() - startTime
      const status = res.statusCode >= 400 ? 'failure' : 'success'
      
      // Log audit event asynchronously
      setImmediate(async () => {
        try {
          await AuditTrailService.logEvent({
            userId: req.user?.id,
            sessionId: req.sessionID,
            action: options.action || `${req.method} ${req.path}`,
            resource: options.resource || req.path.split('/')[1],
            resourceId: req.params?.id,
            metadata: {
              method: req.method,
              path: req.path,
              query: req.query,
              body: req.method !== 'GET' ? req.body : undefined,
              statusCode: res.statusCode,
              duration
            },
            ipAddress: req.ip || req.connection.remoteAddress,
            userAgent: req.get('User-Agent'),
            severity: options.severity || AuditSeverity.LOW,
            category: options.category,
            status
          })
        } catch (error) {
          console.error('Failed to log audit event:', error)
        }
      })
      
      // Call original end function
      originalEnd.call(this, chunk, encoding)
    }
    
    next()
  }
}

// Compliance reporting
export class ComplianceReporter {
  
  static async generateComplianceReport(
    startDate: Date,
    endDate: Date,
    categories: AuditCategory[] = []
  ): Promise<{
    summary: AuditSummary
    criticalEvents: AuditEvent[]
    dataAccessEvents: AuditEvent[]
    securityEvents: AuditEvent[]
    userManagementEvents: AuditEvent[]
  }> {
    try {
      const filter: AuditFilter = { startDate, endDate }
      
      const [
        summary,
        criticalEvents,
        dataAccessEvents,
        securityEvents,
        userManagementEvents
      ] = await Promise.all([
        AuditTrailService.getSummary(filter),
        AuditTrailService.getEvents({ ...filter, severity: AuditSeverity.CRITICAL, limit: 100 }),
        AuditTrailService.getEvents({ ...filter, category: AuditCategory.DATA_ACCESS, limit: 100 }),
        AuditTrailService.getEvents({ ...filter, category: AuditCategory.SECURITY, limit: 100 }),
        AuditTrailService.getEvents({ ...filter, category: AuditCategory.USER_MANAGEMENT, limit: 100 })
      ])

      return {
        summary,
        criticalEvents: criticalEvents.events,
        dataAccessEvents: dataAccessEvents.events,
        securityEvents: securityEvents.events,
        userManagementEvents: userManagementEvents.events
      }
    } catch (error) {
      console.error('Error generating compliance report:', error)
      throw error
    }
  }

  static async detectAnomalies(timeWindow: number = 24): Promise<{
    suspiciousLogins: AuditEvent[]
    massDataAccess: AuditEvent[]
    privilegeEscalations: AuditEvent[]
    unusualActivity: AuditEvent[]
  }> {
    try {
      const startDate = new Date(Date.now() - timeWindow * 60 * 60 * 1000)
      
      // This is a simplified anomaly detection
      // In production, you'd use more sophisticated algorithms
      
      const [suspiciousLogins, massDataAccess, privilegeEscalations] = await Promise.all([
        // Multiple failed login attempts
        AuditTrailService.getEvents({
          startDate,
          action: 'login_failed',
          category: AuditCategory.AUTHENTICATION,
          limit: 100
        }),
        
        // Large number of data access events from single user
        AuditTrailService.getEvents({
          startDate,
          category: AuditCategory.DATA_ACCESS,
          limit: 1000
        }),
        
        // Role or permission changes
        AuditTrailService.getEvents({
          startDate,
          category: AuditCategory.USER_MANAGEMENT,
          limit: 100
        })
      ])

      return {
        suspiciousLogins: suspiciousLogins.events,
        massDataAccess: this.detectMassDataAccess(massDataAccess.events),
        privilegeEscalations: privilegeEscalations.events.filter(e => 
          e.action.includes('role') || e.action.includes('permission')
        ),
        unusualActivity: []
      }
    } catch (error) {
      console.error('Error detecting anomalies:', error)
      return {
        suspiciousLogins: [],
        massDataAccess: [],
        privilegeEscalations: [],
        unusualActivity: []
      }
    }
  }

  private static detectMassDataAccess(events: AuditEvent[]): AuditEvent[] {
    const userActivity = new Map<string, AuditEvent[]>()
    
    events.forEach(event => {
      if (event.userId) {
        if (!userActivity.has(event.userId)) {
          userActivity.set(event.userId, [])
        }
        userActivity.get(event.userId)!.push(event)
      }
    })

    const suspiciousEvents: AuditEvent[] = []
    
    userActivity.forEach((userEvents, userId) => {
      // Flag users with more than 100 data access events in the time window
      if (userEvents.length > 100) {
        suspiciousEvents.push(...userEvents)
      }
    })

    return suspiciousEvents
  }
}

export {
  AuditTrailService,
  AuditEvent,
  AuditSeverity,
  AuditCategory,
  AuditFilter,
  AuditSummary,
  ComplianceReporter
}
