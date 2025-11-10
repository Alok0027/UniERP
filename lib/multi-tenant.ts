import { prisma } from './prisma'

// Multi-tenant Types
export interface TenantConfig {
  id: string
  name: string
  subdomain: string
  customDomain?: string
  logo?: string
  primaryColor: string
  secondaryColor: string
  timezone: string
  locale: string
  currency: string
  academicYearStart: number // Month (1-12)
  academicYearEnd: number
  features: TenantFeature[]
  settings: TenantSettings
  subscription: SubscriptionPlan
  status: 'active' | 'suspended' | 'trial' | 'expired'
  createdAt: Date
  updatedAt: Date
}

export interface TenantFeature {
  name: string
  enabled: boolean
  config?: Record<string, any>
}

export interface TenantSettings {
  maxStudents: number
  maxFaculty: number
  maxAdmins: number
  storageLimit: number // in GB
  customBranding: boolean
  apiAccess: boolean
  ssoEnabled: boolean
  backupRetention: number // days
  auditLogRetention: number // days
  notificationSettings: {
    email: boolean
    sms: boolean
    push: boolean
    whatsapp: boolean
  }
  integrations: {
    paymentGateway: string[]
    smsProvider: string
    emailProvider: string
    storageProvider: string
  }
}

export interface SubscriptionPlan {
  plan: 'basic' | 'standard' | 'premium' | 'enterprise'
  billingCycle: 'monthly' | 'yearly'
  price: number
  currency: string
  features: string[]
  limits: {
    students: number
    faculty: number
    storage: number // GB
    apiCalls: number // per month
  }
  expiresAt: Date
}

// Tenant Context
export class TenantContext {
  private static instance: TenantContext
  private currentTenant: TenantConfig | null = null

  private constructor() {}

  static getInstance(): TenantContext {
    if (!TenantContext.instance) {
      TenantContext.instance = new TenantContext()
    }
    return TenantContext.instance
  }

  async setTenant(identifier: string): Promise<TenantConfig | null> {
    try {
      // Find tenant by subdomain or custom domain
      const tenant = await prisma.tenant.findFirst({
        where: {
          OR: [
            { subdomain: identifier },
            { customDomain: identifier },
            { id: identifier }
          ],
          status: 'active'
        },
        include: {
          features: true,
          subscription: true
        }
      })

      if (tenant) {
        this.currentTenant = this.mapPrismaTenantToConfig(tenant)
        return this.currentTenant
      }

      return null
    } catch (error) {
      console.error('Error setting tenant:', error)
      return null
    }
  }

  getCurrentTenant(): TenantConfig | null {
    return this.currentTenant
  }

  getTenantId(): string | null {
    return this.currentTenant?.id || null
  }

  hasFeature(featureName: string): boolean {
    if (!this.currentTenant) return false
    
    const feature = this.currentTenant.features.find(f => f.name === featureName)
    return feature?.enabled || false
  }

  getFeatureConfig(featureName: string): Record<string, any> | null {
    if (!this.currentTenant) return null
    
    const feature = this.currentTenant.features.find(f => f.name === featureName)
    return feature?.config || null
  }

  isWithinLimits(resource: string, currentCount: number): boolean {
    if (!this.currentTenant) return false
    
    const limits = this.currentTenant.subscription.limits
    
    switch (resource) {
      case 'students':
        return currentCount < limits.students
      case 'faculty':
        return currentCount < limits.faculty
      case 'storage':
        return currentCount < limits.storage
      case 'apiCalls':
        return currentCount < limits.apiCalls
      default:
        return true
    }
  }

  private mapPrismaTenantToConfig(tenant: any): TenantConfig {
    return {
      id: tenant.id,
      name: tenant.name,
      subdomain: tenant.subdomain,
      customDomain: tenant.customDomain,
      logo: tenant.logo,
      primaryColor: tenant.primaryColor,
      secondaryColor: tenant.secondaryColor,
      timezone: tenant.timezone,
      locale: tenant.locale,
      currency: tenant.currency,
      academicYearStart: tenant.academicYearStart,
      academicYearEnd: tenant.academicYearEnd,
      features: tenant.features || [],
      settings: tenant.settings || this.getDefaultSettings(),
      subscription: tenant.subscription || this.getDefaultSubscription(),
      status: tenant.status,
      createdAt: tenant.createdAt,
      updatedAt: tenant.updatedAt
    }
  }

  private getDefaultSettings(): TenantSettings {
    return {
      maxStudents: 1000,
      maxFaculty: 100,
      maxAdmins: 10,
      storageLimit: 10,
      customBranding: false,
      apiAccess: false,
      ssoEnabled: false,
      backupRetention: 30,
      auditLogRetention: 90,
      notificationSettings: {
        email: true,
        sms: false,
        push: true,
        whatsapp: false
      },
      integrations: {
        paymentGateway: ['razorpay'],
        smsProvider: 'twilio',
        emailProvider: 'smtp',
        storageProvider: 'local'
      }
    }
  }

  private getDefaultSubscription(): SubscriptionPlan {
    return {
      plan: 'basic',
      billingCycle: 'monthly',
      price: 0,
      currency: 'INR',
      features: ['basic_features'],
      limits: {
        students: 100,
        faculty: 10,
        storage: 1,
        apiCalls: 1000
      },
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
    }
  }
}

// Tenant Service
export class TenantService {
  
  static async createTenant(tenantData: Partial<TenantConfig>): Promise<TenantConfig> {
    try {
      const tenant = await prisma.tenant.create({
        data: {
          name: tenantData.name!,
          subdomain: tenantData.subdomain!,
          customDomain: tenantData.customDomain,
          logo: tenantData.logo,
          primaryColor: tenantData.primaryColor || '#2563eb',
          secondaryColor: tenantData.secondaryColor || '#1e40af',
          timezone: tenantData.timezone || 'Asia/Kolkata',
          locale: tenantData.locale || 'en-IN',
          currency: tenantData.currency || 'INR',
          academicYearStart: tenantData.academicYearStart || 7, // July
          academicYearEnd: tenantData.academicYearEnd || 6, // June
          status: 'trial',
          settings: tenantData.settings || TenantContext.getInstance()['getDefaultSettings'](),
          subscription: tenantData.subscription || TenantContext.getInstance()['getDefaultSubscription']()
        },
        include: {
          features: true,
          subscription: true
        }
      })

      // Create default features
      await this.createDefaultFeatures(tenant.id)
      
      // Create default admin user
      await this.createTenantAdmin(tenant.id, tenantData)

      return TenantContext.getInstance()['mapPrismaTenantToConfig'](tenant)
    } catch (error) {
      console.error('Error creating tenant:', error)
      throw error
    }
  }

  static async updateTenant(tenantId: string, updates: Partial<TenantConfig>): Promise<TenantConfig | null> {
    try {
      const tenant = await prisma.tenant.update({
        where: { id: tenantId },
        data: {
          name: updates.name,
          customDomain: updates.customDomain,
          logo: updates.logo,
          primaryColor: updates.primaryColor,
          secondaryColor: updates.secondaryColor,
          timezone: updates.timezone,
          locale: updates.locale,
          currency: updates.currency,
          academicYearStart: updates.academicYearStart,
          academicYearEnd: updates.academicYearEnd,
          settings: updates.settings,
          updatedAt: new Date()
        },
        include: {
          features: true,
          subscription: true
        }
      })

      return TenantContext.getInstance()['mapPrismaTenantToConfig'](tenant)
    } catch (error) {
      console.error('Error updating tenant:', error)
      return null
    }
  }

  static async getTenant(identifier: string): Promise<TenantConfig | null> {
    return TenantContext.getInstance().setTenant(identifier)
  }

  static async listTenants(filters?: {
    status?: string
    plan?: string
    limit?: number
    offset?: number
  }): Promise<{ tenants: TenantConfig[], total: number }> {
    try {
      const where: any = {}
      
      if (filters?.status) {
        where.status = filters.status
      }
      
      if (filters?.plan) {
        where.subscription = {
          plan: filters.plan
        }
      }

      const [tenants, total] = await Promise.all([
        prisma.tenant.findMany({
          where,
          include: {
            features: true,
            subscription: true
          },
          take: filters?.limit || 50,
          skip: filters?.offset || 0,
          orderBy: { createdAt: 'desc' }
        }),
        prisma.tenant.count({ where })
      ])

      return {
        tenants: tenants.map(t => TenantContext.getInstance()['mapPrismaTenantToConfig'](t)),
        total
      }
    } catch (error) {
      console.error('Error listing tenants:', error)
      return { tenants: [], total: 0 }
    }
  }

  static async deleteTenant(tenantId: string): Promise<boolean> {
    try {
      // Soft delete - mark as suspended
      await prisma.tenant.update({
        where: { id: tenantId },
        data: { 
          status: 'suspended',
          updatedAt: new Date()
        }
      })

      return true
    } catch (error) {
      console.error('Error deleting tenant:', error)
      return false
    }
  }

  static async enableFeature(tenantId: string, featureName: string, config?: Record<string, any>): Promise<boolean> {
    try {
      await prisma.tenantFeature.upsert({
        where: {
          tenantId_name: {
            tenantId,
            name: featureName
          }
        },
        update: {
          enabled: true,
          config: config || {}
        },
        create: {
          tenantId,
          name: featureName,
          enabled: true,
          config: config || {}
        }
      })

      return true
    } catch (error) {
      console.error('Error enabling feature:', error)
      return false
    }
  }

  static async disableFeature(tenantId: string, featureName: string): Promise<boolean> {
    try {
      await prisma.tenantFeature.update({
        where: {
          tenantId_name: {
            tenantId,
            name: featureName
          }
        },
        data: { enabled: false }
      })

      return true
    } catch (error) {
      console.error('Error disabling feature:', error)
      return false
    }
  }

  private static async createDefaultFeatures(tenantId: string): Promise<void> {
    const defaultFeatures = [
      { name: 'student_management', enabled: true },
      { name: 'faculty_management', enabled: true },
      { name: 'academic_management', enabled: true },
      { name: 'fee_management', enabled: true },
      { name: 'library_management', enabled: true },
      { name: 'examination_system', enabled: true },
      { name: 'attendance_tracking', enabled: true },
      { name: 'communication_portal', enabled: false },
      { name: 'ai_analytics', enabled: false },
      { name: 'mobile_app', enabled: false },
      { name: 'api_access', enabled: false },
      { name: 'custom_branding', enabled: false },
      { name: 'sso_integration', enabled: false },
      { name: 'advanced_reporting', enabled: false },
      { name: 'bulk_operations', enabled: false }
    ]

    for (const feature of defaultFeatures) {
      await prisma.tenantFeature.create({
        data: {
          tenantId,
          name: feature.name,
          enabled: feature.enabled,
          config: {}
        }
      })
    }
  }

  private static async createTenantAdmin(tenantId: string, tenantData: any): Promise<void> {
    // This would create the initial admin user for the tenant
    // Implementation depends on your user creation logic
    console.log(`Creating admin for tenant ${tenantId}`)
  }
}

// Middleware for tenant resolution
export async function resolveTenant(request: any): Promise<TenantConfig | null> {
  try {
    // Extract tenant identifier from subdomain or custom domain
    const host = request.headers.get('host') || request.headers.host
    
    if (!host) return null

    // Remove port if present
    const hostname = host.split(':')[0]
    
    // Check if it's a subdomain (e.g., college1.unierp.com)
    const parts = hostname.split('.')
    if (parts.length >= 3) {
      const subdomain = parts[0]
      return await TenantContext.getInstance().setTenant(subdomain)
    }
    
    // Check if it's a custom domain
    return await TenantContext.getInstance().setTenant(hostname)
  } catch (error) {
    console.error('Error resolving tenant:', error)
    return null
  }
}

// Database scoping utility
export function scopeToTenant<T>(query: T, tenantId?: string): T {
  if (!tenantId) {
    const currentTenant = TenantContext.getInstance().getCurrentTenant()
    tenantId = currentTenant?.id
  }

  if (!tenantId) {
    throw new Error('No tenant context available')
  }

  // Add tenant scoping to the query
  return {
    ...query,
    where: {
      ...(query as any).where,
      tenantId
    }
  }
}

export default TenantContext
