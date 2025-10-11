import jwt from 'jsonwebtoken'
import { UserRole, ModuleType, Permission } from '@college-erp/database'

export interface JWTPayload {
  userId: string
  email: string
  role: UserRole
  permissions: Array<{
    module: ModuleType
    permission: Permission
  }>
}

export const generateToken = (payload: JWTPayload): string => {
  return jwt.sign(payload, process.env.JWT_SECRET!, {
    expiresIn: '30d'
  })
}

export const verifyToken = (token: string): JWTPayload | null => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!) as JWTPayload
  } catch {
    return null
  }
}

export const hasPermission = (
  userPermissions: Array<{ module: ModuleType; permission: Permission }>,
  requiredModule: ModuleType,
  requiredPermission: Permission
): boolean => {
  return userPermissions.some(
    perm => 
      perm.module === requiredModule && 
      (perm.permission === requiredPermission || perm.permission === Permission.ADMIN)
  )
}

export const getRolePermissions = (role: UserRole): Array<{ module: ModuleType; permission: Permission }> => {
  const allModules = Object.values(ModuleType)
  
  switch (role) {
    case UserRole.SUPER_ADMIN:
      return allModules.map(module => ({ module, permission: Permission.ADMIN }))
    
    case UserRole.ADMIN:
      return allModules.map(module => ({ module, permission: Permission.ADMIN }))
    
    case UserRole.PRINCIPAL:
      return allModules.map(module => ({ 
        module, 
        permission: module === ModuleType.SECURITY ? Permission.READ : Permission.ADMIN 
      }))
    
    case UserRole.HOD:
      return [
        { module: ModuleType.STUDENT, permission: Permission.ADMIN },
        { module: ModuleType.ACADEMIC, permission: Permission.ADMIN },
        { module: ModuleType.ATTENDANCE, permission: Permission.ADMIN },
        { module: ModuleType.EXAMINATION, permission: Permission.ADMIN },
        { module: ModuleType.TIMETABLE, permission: Permission.ADMIN },
        { module: ModuleType.REPORTING, permission: Permission.READ },
        { module: ModuleType.COMMUNICATION, permission: Permission.WRITE },
      ]
    
    case UserRole.FACULTY:
      return [
        { module: ModuleType.STUDENT, permission: Permission.READ },
        { module: ModuleType.ATTENDANCE, permission: Permission.WRITE },
        { module: ModuleType.EXAMINATION, permission: Permission.WRITE },
        { module: ModuleType.ACADEMIC, permission: Permission.WRITE },
        { module: ModuleType.TIMETABLE, permission: Permission.READ },
        { module: ModuleType.COMMUNICATION, permission: Permission.READ },
      ]
    
    case UserRole.STAFF:
      return [
        { module: ModuleType.STUDENT, permission: Permission.READ },
        { module: ModuleType.LIBRARY, permission: Permission.WRITE },
        { module: ModuleType.HOSTEL, permission: Permission.WRITE },
        { module: ModuleType.TRANSPORT, permission: Permission.WRITE },
        { module: ModuleType.COMMUNICATION, permission: Permission.READ },
      ]
    
    case UserRole.STUDENT:
      return [
        { module: ModuleType.STUDENT, permission: Permission.READ },
        { module: ModuleType.ATTENDANCE, permission: Permission.READ },
        { module: ModuleType.EXAMINATION, permission: Permission.READ },
        { module: ModuleType.FEE, permission: Permission.READ },
        { module: ModuleType.LIBRARY, permission: Permission.READ },
        { module: ModuleType.HOSTEL, permission: Permission.READ },
        { module: ModuleType.TRANSPORT, permission: Permission.READ },
        { module: ModuleType.COMMUNICATION, permission: Permission.READ },
        { module: ModuleType.MOBILE, permission: Permission.READ },
      ]
    
    case UserRole.PARENT:
      return [
        { module: ModuleType.STUDENT, permission: Permission.READ },
        { module: ModuleType.ATTENDANCE, permission: Permission.READ },
        { module: ModuleType.EXAMINATION, permission: Permission.READ },
        { module: ModuleType.FEE, permission: Permission.READ },
        { module: ModuleType.COMMUNICATION, permission: Permission.READ },
        { module: ModuleType.MOBILE, permission: Permission.READ },
      ]
    
    case UserRole.ALUMNI:
      return [
        { module: ModuleType.ALUMNI, permission: Permission.WRITE },
        { module: ModuleType.COMMUNICATION, permission: Permission.READ },
      ]
    
    default:
      return []
  }
}

export const canAccessModule = (userRole: UserRole, module: ModuleType): boolean => {
  const permissions = getRolePermissions(userRole)
  return permissions.some(perm => perm.module === module)
}

export const getModulePermission = (userRole: UserRole, module: ModuleType): Permission | null => {
  const permissions = getRolePermissions(userRole)
  const modulePermission = permissions.find(perm => perm.module === module)
  return modulePermission?.permission || null
}
