import { PrismaClient } from '@prisma/client'

declare global {
  // eslint-disable-next-line no-var
  var __db__: PrismaClient | undefined
}

let db: PrismaClient

if (process.env.NODE_ENV === 'production') {
  db = new PrismaClient()
} else {
  if (!global.__db__) {
    global.__db__ = new PrismaClient()
  }
  db = global.__db__
}

export { db }
export { db as prisma }
export * from '@prisma/client'
export * from './schemas'
export * from './utils'

// Type exports for auth package
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  PRINCIPAL = 'PRINCIPAL',
  HOD = 'HOD',
  FACULTY = 'FACULTY',
  STAFF = 'STAFF',
  STUDENT = 'STUDENT',
  PARENT = 'PARENT',
  ALUMNI = 'ALUMNI'
}

export enum ModuleType {
  STUDENT_MANAGEMENT = 'STUDENT_MANAGEMENT',
  FACULTY_MANAGEMENT = 'FACULTY_MANAGEMENT',
  ACADEMIC_MANAGEMENT = 'ACADEMIC_MANAGEMENT',
  EXAMINATION = 'EXAMINATION',
  ATTENDANCE = 'ATTENDANCE',
  FEE_MANAGEMENT = 'FEE_MANAGEMENT',
  LIBRARY = 'LIBRARY',
  HOSTEL = 'HOSTEL',
  TRANSPORT = 'TRANSPORT',
  COMMUNICATION = 'COMMUNICATION',
  REPORTS = 'REPORTS',
  SETTINGS = 'SETTINGS',
  SECURITY = 'SECURITY',
  STUDENT = 'STUDENT',
  ACADEMIC = 'ACADEMIC',
  TIMETABLE = 'TIMETABLE',
  REPORTING = 'REPORTING',
  FEE = 'FEE',
  MOBILE = 'MOBILE',
  ALUMNI = 'ALUMNI'
}

export enum Permission {
  READ = 'READ',
  WRITE = 'WRITE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  ADMIN = 'ADMIN'
}
