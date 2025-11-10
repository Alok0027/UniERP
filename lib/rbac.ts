import { prisma } from './prisma'
import { TenantContext } from './multi-tenant'

// RBAC Types
export interface Permission {
  id: string
  name: string
  resource: string
  action: string
  conditions?: Record<string, any>
  description?: string
}

export interface Role {
  id: string
  name: string
  description?: string
  tenantId: string
  isSystem: boolean
  permissions: Permission[]
  users: string[] // User IDs
  createdAt: Date
  updatedAt: Date
}

export interface UserPermissions {
  userId: string
  tenantId: string
  roles: Role[]
  directPermissions: Permission[]
  effectivePermissions: Permission[]
}

// Permission Actions
export enum PermissionAction {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  APPROVE = 'approve',
  REJECT = 'reject',
  EXPORT = 'export',
  IMPORT = 'import',
  MANAGE = 'manage',
  VIEW_ALL = 'view_all',
  VIEW_OWN = 'view_own'
}

// Resources
export enum Resource {
  STUDENTS = 'students',
  FACULTY = 'faculty',
  COURSES = 'courses',
  EXAMINATIONS = 'examinations',
  GRADES = 'grades',
  ATTENDANCE = 'attendance',
  FEES = 'fees',
  LIBRARY = 'library',
  REPORTS = 'reports',
  SETTINGS = 'settings',
  USERS = 'users',
  ROLES = 'roles',
  AUDIT_LOGS = 'audit_logs',
  BACKUPS = 'backups',
  NOTIFICATIONS = 'notifications',
  ANALYTICS = 'analytics',
  API_ACCESS = 'api_access',
  SYSTEM_CONFIG = 'system_config'
}

// RBAC Service
export class RBACService {
  
  // Permission Management
  static async createPermission(permissionData: Omit<Permission, 'id'>): Promise<Permission> {
    try {
      const permission = await prisma.permission.create({
        data: {
          name: permissionData.name,
          resource: permissionData.resource,
          action: permissionData.action,
          conditions: permissionData.conditions || {},
          description: permissionData.description
        }
      })

      return this.mapPrismaPermission(permission)
    } catch (error) {
      console.error('Error creating permission:', error)
      throw error
    }
  }

  static async getPermissions(filters?: {
    resource?: string
    action?: string
  }): Promise<Permission[]> {
    try {
      const where: any = {}
      
      if (filters?.resource) where.resource = filters.resource
      if (filters?.action) where.action = filters.action

      const permissions = await prisma.permission.findMany({
        where,
        orderBy: { name: 'asc' }
      })

      return permissions.map(this.mapPrismaPermission)
    } catch (error) {
      console.error('Error getting permissions:', error)
      return []
    }
  }

  // Role Management
  static async createRole(roleData: Omit<Role, 'id' | 'createdAt' | 'updatedAt' | 'users'>): Promise<Role> {
    try {
      const tenantId = roleData.tenantId || TenantContext.getInstance().getTenantId()
      if (!tenantId) throw new Error('Tenant context required')

      const role = await prisma.role.create({
        data: {
          name: roleData.name,
          description: roleData.description,
          tenantId,
          isSystem: roleData.isSystem || false
        },
        include: {
          permissions: {
            include: {
              permission: true
            }
          },
          users: true
        }
      })

      // Assign permissions to role
      if (roleData.permissions.length > 0) {
        await this.assignPermissionsToRole(role.id, roleData.permissions.map(p => p.id))
      }

      return this.mapPrismaRole(role)
    } catch (error) {
      console.error('Error creating role:', error)
      throw error
    }
  }

  static async updateRole(roleId: string, updates: Partial<Role>): Promise<Role | null> {
    try {
      const role = await prisma.role.update({
        where: { id: roleId },
        data: {
          name: updates.name,
          description: updates.description,
          updatedAt: new Date()
        },
        include: {
          permissions: {
            include: {
              permission: true
            }
          },
          users: true
        }
      })

      return this.mapPrismaRole(role)
    } catch (error) {
      console.error('Error updating role:', error)
      return null
    }
  }

  static async deleteRole(roleId: string): Promise<boolean> {
    try {
      // Check if role is system role
      const role = await prisma.role.findUnique({
        where: { id: roleId }
      })

      if (role?.isSystem) {
        throw new Error('Cannot delete system role')
      }

      await prisma.role.delete({
        where: { id: roleId }
      })

      return true
    } catch (error) {
      console.error('Error deleting role:', error)
      return false
    }
  }

  static async getRoles(tenantId?: string): Promise<Role[]> {
    try {
      const currentTenantId = tenantId || TenantContext.getInstance().getTenantId()
      if (!currentTenantId) return []

      const roles = await prisma.role.findMany({
        where: { tenantId: currentTenantId },
        include: {
          permissions: {
            include: {
              permission: true
            }
          },
          users: true
        },
        orderBy: { name: 'asc' }
      })

      return roles.map(this.mapPrismaRole)
    } catch (error) {
      console.error('Error getting roles:', error)
      return []
    }
  }

  static async getRole(roleId: string): Promise<Role | null> {
    try {
      const role = await prisma.role.findUnique({
        where: { id: roleId },
        include: {
          permissions: {
            include: {
              permission: true
            }
          },
          users: true
        }
      })

      return role ? this.mapPrismaRole(role) : null
    } catch (error) {
      console.error('Error getting role:', error)
      return null
    }
  }

  // Permission Assignment
  static async assignPermissionsToRole(roleId: string, permissionIds: string[]): Promise<boolean> {
    try {
      // Remove existing permissions
      await prisma.rolePermission.deleteMany({
        where: { roleId }
      })

      // Add new permissions
      const rolePermissions = permissionIds.map(permissionId => ({
        roleId,
        permissionId
      }))

      await prisma.rolePermission.createMany({
        data: rolePermissions
      })

      return true
    } catch (error) {
      console.error('Error assigning permissions to role:', error)
      return false
    }
  }

  static async assignRoleToUser(userId: string, roleId: string): Promise<boolean> {
    try {
      await prisma.userRole.upsert({
        where: {
          userId_roleId: {
            userId,
            roleId
          }
        },
        update: {},
        create: {
          userId,
          roleId
        }
      })

      return true
    } catch (error) {
      console.error('Error assigning role to user:', error)
      return false
    }
  }

  static async removeRoleFromUser(userId: string, roleId: string): Promise<boolean> {
    try {
      await prisma.userRole.delete({
        where: {
          userId_roleId: {
            userId,
            roleId
          }
        }
      })

      return true
    } catch (error) {
      console.error('Error removing role from user:', error)
      return false
    }
  }

  static async assignDirectPermissionToUser(userId: string, permissionId: string, conditions?: Record<string, any>): Promise<boolean> {
    try {
      await prisma.userPermission.upsert({
        where: {
          userId_permissionId: {
            userId,
            permissionId
          }
        },
        update: {
          conditions: conditions || {}
        },
        create: {
          userId,
          permissionId,
          conditions: conditions || {}
        }
      })

      return true
    } catch (error) {
      console.error('Error assigning direct permission to user:', error)
      return false
    }
  }

  // Permission Checking
  static async getUserPermissions(userId: string, tenantId?: string): Promise<UserPermissions> {
    try {
      const currentTenantId = tenantId || TenantContext.getInstance().getTenantId()
      if (!currentTenantId) {
        throw new Error('Tenant context required')
      }

      // Get user roles
      const userRoles = await prisma.userRole.findMany({
        where: { userId },
        include: {
          role: {
            where: { tenantId: currentTenantId },
            include: {
              permissions: {
                include: {
                  permission: true
                }
              }
            }
          }
        }
      })

      // Get direct permissions
      const directPermissions = await prisma.userPermission.findMany({
        where: { userId },
        include: {
          permission: true
        }
      })

      const roles = userRoles.map(ur => this.mapPrismaRole(ur.role)).filter(Boolean)
      const directPerms = directPermissions.map(up => this.mapPrismaPermission(up.permission))

      // Calculate effective permissions
      const effectivePermissions = this.calculateEffectivePermissions(roles, directPerms)

      return {
        userId,
        tenantId: currentTenantId,
        roles,
        directPermissions: directPerms,
        effectivePermissions
      }
    } catch (error) {
      console.error('Error getting user permissions:', error)
      throw error
    }
  }

  static async hasPermission(
    userId: string, 
    resource: string, 
    action: string, 
    context?: Record<string, any>
  ): Promise<boolean> {
    try {
      const userPermissions = await this.getUserPermissions(userId)
      
      return userPermissions.effectivePermissions.some(permission => {
        if (permission.resource !== resource || permission.action !== action) {
          return false
        }

        // Check conditions if present
        if (permission.conditions && Object.keys(permission.conditions).length > 0) {
          return this.evaluateConditions(permission.conditions, context || {})
        }

        return true
      })
    } catch (error) {
      console.error('Error checking permission:', error)
      return false
    }
  }

  static async hasAnyPermission(
    userId: string, 
    permissions: Array<{ resource: string; action: string }>
  ): Promise<boolean> {
    try {
      for (const perm of permissions) {
        if (await this.hasPermission(userId, perm.resource, perm.action)) {
          return true
        }
      }
      return false
    } catch (error) {
      console.error('Error checking any permission:', error)
      return false
    }
  }

  static async hasAllPermissions(
    userId: string, 
    permissions: Array<{ resource: string; action: string }>
  ): Promise<boolean> {
    try {
      for (const perm of permissions) {
        if (!(await this.hasPermission(userId, perm.resource, perm.action))) {
          return false
        }
      }
      return true
    } catch (error) {
      console.error('Error checking all permissions:', error)
      return false
    }
  }

  // System Roles Creation
  static async createSystemRoles(tenantId: string): Promise<void> {
    const systemRoles = [
      {
        name: 'Super Admin',
        description: 'Full system access',
        permissions: await this.getAllPermissions()
      },
      {
        name: 'Admin',
        description: 'Administrative access',
        permissions: await this.getAdminPermissions()
      },
      {
        name: 'Faculty',
        description: 'Faculty member access',
        permissions: await this.getFacultyPermissions()
      },
      {
        name: 'Student',
        description: 'Student access',
        permissions: await this.getStudentPermissions()
      },
      {
        name: 'Parent',
        description: 'Parent access',
        permissions: await this.getParentPermissions()
      },
      {
        name: 'Staff',
        description: 'Staff member access',
        permissions: await this.getStaffPermissions()
      }
    ]

    for (const roleData of systemRoles) {
      await this.createRole({
        ...roleData,
        tenantId,
        isSystem: true
      })
    }
  }

  // Helper Methods
  private static calculateEffectivePermissions(roles: Role[], directPermissions: Permission[]): Permission[] {
    const allPermissions = new Map<string, Permission>()

    // Add role permissions
    roles.forEach(role => {
      role.permissions.forEach(permission => {
        const key = `${permission.resource}:${permission.action}`
        allPermissions.set(key, permission)
      })
    })

    // Add direct permissions (override role permissions)
    directPermissions.forEach(permission => {
      const key = `${permission.resource}:${permission.action}`
      allPermissions.set(key, permission)
    })

    return Array.from(allPermissions.values())
  }

  private static evaluateConditions(conditions: Record<string, any>, context: Record<string, any>): boolean {
    // Simple condition evaluation - can be extended for complex rules
    for (const [key, value] of Object.entries(conditions)) {
      if (context[key] !== value) {
        return false
      }
    }
    return true
  }

  private static mapPrismaPermission(permission: any): Permission {
    return {
      id: permission.id,
      name: permission.name,
      resource: permission.resource,
      action: permission.action,
      conditions: permission.conditions || {},
      description: permission.description
    }
  }

  private static mapPrismaRole(role: any): Role {
    return {
      id: role.id,
      name: role.name,
      description: role.description,
      tenantId: role.tenantId,
      isSystem: role.isSystem,
      permissions: role.permissions?.map((rp: any) => this.mapPrismaPermission(rp.permission)) || [],
      users: role.users?.map((u: any) => u.userId) || [],
      createdAt: role.createdAt,
      updatedAt: role.updatedAt
    }
  }

  // Permission Sets
  private static async getAllPermissions(): Promise<Permission[]> {
    return this.getPermissions()
  }

  private static async getAdminPermissions(): Promise<Permission[]> {
    const resources = [Resource.STUDENTS, Resource.FACULTY, Resource.COURSES, Resource.EXAMINATIONS, 
                     Resource.GRADES, Resource.ATTENDANCE, Resource.FEES, Resource.LIBRARY, 
                     Resource.REPORTS, Resource.SETTINGS, Resource.USERS, Resource.ROLES]
    
    const actions = [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, 
                    PermissionAction.DELETE, PermissionAction.APPROVE, PermissionAction.EXPORT]
    
    return this.generatePermissions(resources, actions)
  }

  private static async getFacultyPermissions(): Promise<Permission[]> {
    const permissions = [
      { resource: Resource.STUDENTS, action: PermissionAction.READ },
      { resource: Resource.STUDENTS, action: PermissionAction.VIEW_ALL },
      { resource: Resource.COURSES, action: PermissionAction.READ },
      { resource: Resource.COURSES, action: PermissionAction.UPDATE },
      { resource: Resource.EXAMINATIONS, action: PermissionAction.CREATE },
      { resource: Resource.EXAMINATIONS, action: PermissionAction.READ },
      { resource: Resource.EXAMINATIONS, action: PermissionAction.UPDATE },
      { resource: Resource.GRADES, action: PermissionAction.CREATE },
      { resource: Resource.GRADES, action: PermissionAction.READ },
      { resource: Resource.GRADES, action: PermissionAction.UPDATE },
      { resource: Resource.ATTENDANCE, action: PermissionAction.CREATE },
      { resource: Resource.ATTENDANCE, action: PermissionAction.READ },
      { resource: Resource.ATTENDANCE, action: PermissionAction.UPDATE },
      { resource: Resource.REPORTS, action: PermissionAction.READ },
      { resource: Resource.LIBRARY, action: PermissionAction.READ }
    ]
    
    return this.createPermissionsFromList(permissions)
  }

  private static async getStudentPermissions(): Promise<Permission[]> {
    const permissions = [
      { resource: Resource.STUDENTS, action: PermissionAction.VIEW_OWN },
      { resource: Resource.COURSES, action: PermissionAction.READ },
      { resource: Resource.EXAMINATIONS, action: PermissionAction.READ },
      { resource: Resource.GRADES, action: PermissionAction.VIEW_OWN },
      { resource: Resource.ATTENDANCE, action: PermissionAction.VIEW_OWN },
      { resource: Resource.FEES, action: PermissionAction.VIEW_OWN },
      { resource: Resource.LIBRARY, action: PermissionAction.READ }
    ]
    
    return this.createPermissionsFromList(permissions)
  }

  private static async getParentPermissions(): Promise<Permission[]> {
    const permissions = [
      { resource: Resource.STUDENTS, action: PermissionAction.VIEW_OWN },
      { resource: Resource.GRADES, action: PermissionAction.VIEW_OWN },
      { resource: Resource.ATTENDANCE, action: PermissionAction.VIEW_OWN },
      { resource: Resource.FEES, action: PermissionAction.VIEW_OWN },
      { resource: Resource.FEES, action: PermissionAction.UPDATE }
    ]
    
    return this.createPermissionsFromList(permissions)
  }

  private static async getStaffPermissions(): Promise<Permission[]> {
    const permissions = [
      { resource: Resource.STUDENTS, action: PermissionAction.READ },
      { resource: Resource.LIBRARY, action: PermissionAction.MANAGE },
      { resource: Resource.FEES, action: PermissionAction.READ },
      { resource: Resource.FEES, action: PermissionAction.UPDATE }
    ]
    
    return this.createPermissionsFromList(permissions)
  }

  private static async generatePermissions(resources: Resource[], actions: PermissionAction[]): Promise<Permission[]> {
    const permissions: Permission[] = []
    
    for (const resource of resources) {
      for (const action of actions) {
        permissions.push({
          id: `${resource}_${action}`,
          name: `${action} ${resource}`,
          resource,
          action,
          description: `Permission to ${action} ${resource}`
        })
      }
    }
    
    return permissions
  }

  private static async createPermissionsFromList(permissionList: Array<{ resource: Resource; action: PermissionAction }>): Promise<Permission[]> {
    return permissionList.map(p => ({
      id: `${p.resource}_${p.action}`,
      name: `${p.action} ${p.resource}`,
      resource: p.resource,
      action: p.action,
      description: `Permission to ${p.action} ${p.resource}`
    }))
  }
}

// Middleware for permission checking
export function requirePermission(resource: string, action: string) {
  return async (req: any, res: any, next: any) => {
    try {
      const userId = req.user?.id
      if (!userId) {
        return res.status(401).json({ error: 'Authentication required' })
      }

      const hasPermission = await RBACService.hasPermission(userId, resource, action, req.context)
      
      if (!hasPermission) {
        return res.status(403).json({ error: 'Insufficient permissions' })
      }

      next()
    } catch (error) {
      return res.status(500).json({ error: 'Permission check failed' })
    }
  }
}

export { RBACService, Permission, Role, UserPermissions, PermissionAction, Resource }
