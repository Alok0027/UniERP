import { db } from '@college-erp/database'
import { hashPassword } from '@college-erp/database'

export interface CollegeIdLoginData {
  collegeId: string
  password: string
  userType: 'STUDENT' | 'FACULTY' | 'STAFF'
}

export interface GmailIntegrationData {
  email: string
  accessToken: string
  refreshToken: string
  expiresAt: Date
}

export class CollegeAuthService {
  
  // Generate college email based on user type and details
  static generateCollegeEmail(userType: string, firstName: string, lastName: string, id: string): string {
    const domain = process.env.COLLEGE_DOMAIN || 'college.edu'
    const username = `${firstName.toLowerCase()}.${lastName.toLowerCase()}`
    
    switch (userType) {
      case 'STUDENT':
        return `${username}@student.${domain}`
      case 'FACULTY':
        return `${username}@faculty.${domain}`
      case 'STAFF':
        return `${username}@staff.${domain}`
      default:
        return `${username}@${domain}`
    }
  }

  // Create user with college ID and auto-generated email
  static async createUserWithCollegeId(userData: {
    firstName: string
    lastName: string
    userType: 'STUDENT' | 'FACULTY' | 'STAFF'
    department?: string
    course?: string
    personalEmail?: string
    phone?: string
  }) {
    const collegeEmail = this.generateCollegeEmail(
      userData.userType, 
      userData.firstName, 
      userData.lastName, 
      ''
    )

    // Generate college ID based on type
    const collegeId = await this.generateCollegeId(userData.userType, userData.department, userData.course)
    
    // Create user with temporary password (to be set by user on first login)
    const tempPassword = this.generateTemporaryPassword()
    const hashedPassword = await hashPassword(tempPassword)

    const user = await db.user.create({
      data: {
        email: collegeEmail,
        username: collegeId,
        password: hashedPassword,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        role: userData.userType,
        isActive: true,
      }
    })

    // Create specific profile based on user type
    if (userData.userType === 'STUDENT') {
      await this.createStudentProfile(user.id, collegeId, userData)
    } else if (userData.userType === 'FACULTY') {
      await this.createFacultyProfile(user.id, collegeId, userData)
    } else if (userData.userType === 'STAFF') {
      await this.createStaffProfile(user.id, collegeId, userData)
    }

    return {
      user,
      collegeId,
      collegeEmail,
      temporaryPassword: tempPassword
    }
  }

  // Generate college ID dynamically
  static async generateCollegeId(userType: string, department?: string, course?: string): Promise<string> {
    const currentYear = new Date().getFullYear()
    
    switch (userType) {
      case 'STUDENT':
        const courseCode = course ? course.substring(0, 3).toUpperCase() : 'STU'
        const studentCount = await db.student.count({
          where: {
            batch: {
              contains: currentYear.toString()
            }
          }
        }) + 1
        return `${courseCode}${currentYear.toString().slice(-2)}${studentCount.toString().padStart(3, '0')}`
        
      case 'FACULTY':
        const deptCode = department ? department.substring(0, 3).toUpperCase() : 'FAC'
        const facultyCount = await db.faculty.count() + 1
        return `${deptCode}${facultyCount.toString().padStart(4, '0')}`
        
      case 'STAFF':
        const staffDeptCode = department ? department.substring(0, 3).toUpperCase() : 'STF'
        const staffCount = await db.staff.count() + 1
        return `${staffDeptCode}${staffCount.toString().padStart(4, '0')}`
        
      default:
        return `USR${Date.now().toString().slice(-6)}`
    }
  }

  // Generate temporary password
  static generateTemporaryPassword(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$'
    let password = ''
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
  }

  // Create student profile
  static async createStudentProfile(userId: string, studentId: string, userData: any): Promise<any> {
    const admissionNumber = `ADM${new Date().getFullYear()}${(await db.student.count() + 1).toString().padStart(6, '0')}`
    
    return db.student.create({
      data: {
        userId,
        studentId,
        admissionNumber,
        admissionDate: new Date(),
        course: userData.course || 'General',
        semester: 1,
        batch: `${new Date().getFullYear()}-${new Date().getFullYear() + 4}`,
        category: 'GENERAL', // Default, can be updated later
        dateOfBirth: new Date(), // To be updated by student
        gender: 'MALE', // To be updated by student
        address: {
          street: '',
          city: '',
          state: '',
          pincode: '',
          country: 'India'
        },
        emergencyContact: {
          name: '',
          relation: '',
          phone: '',
          email: ''
        }
      }
    })
  }

  // Create faculty profile
  static async createFacultyProfile(userId: string, employeeId: string, userData: any): Promise<any> {
    return db.faculty.create({
      data: {
        userId,
        employeeId,
        department: userData.department || 'General',
        designation: 'Assistant Professor', // Default
        qualification: '', // To be updated
        experience: 0, // To be updated
        dateOfJoining: new Date(),
        salary: 50000, // Default, to be updated
      }
    })
  }

  // Create staff profile
  static async createStaffProfile(userId: string, employeeId: string, userData: any): Promise<any> {
    return db.staff.create({
      data: {
        userId,
        employeeId,
        department: userData.department || 'Administration',
        designation: 'Staff', // Default
        dateOfJoining: new Date(),
        salary: 30000, // Default, to be updated
      }
    })
  }

  // Authenticate with college ID
  static async authenticateWithCollegeId(collegeId: string, password: string): Promise<any> {
    const user = await db.user.findFirst({
      where: {
        OR: [
          { username: collegeId },
          { email: { contains: collegeId } }
        ]
      },
      include: {
        student: true,
        faculty: true,
        staff: true,
        parent: true
      }
    })

    if (!user || !user.isActive) {
      throw new Error('Invalid credentials or inactive account')
    }

    const bcrypt = require('bcryptjs')
    const isValidPassword = await bcrypt.compare(password, user.password)
    
    if (!isValidPassword) {
      throw new Error('Invalid credentials')
    }

    // Update last login
    await db.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() }
    })

    return user
  }

  // Setup Gmail integration
  static async setupGmailIntegration(userId: string, gmailData: GmailIntegrationData) {
    // Store Gmail integration data (you might want a separate table for this)
    await db.user.update({
      where: { id: userId },
      data: {
        // Add gmail integration fields to user model or create separate table
      }
    })
  }

  // Get user portal URL based on role
  static getPortalUrl(userRole: string): string {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost'
    
    switch (userRole) {
      case 'STUDENT':
        return `${baseUrl}:3001`
      case 'FACULTY':
        return `${baseUrl}:3002`
      case 'ADMIN':
      case 'SUPER_ADMIN':
      case 'PRINCIPAL':
        return `${baseUrl}:3003`
      default:
        return `${baseUrl}:3000`
    }
  }

  // Force password change on first login
  static async requirePasswordChange(userId: string, newPassword: string) {
    const hashedPassword = await hashPassword(newPassword)
    
    return db.user.update({
      where: { id: userId },
      data: {
        password: hashedPassword,
        // Add a field to track if password has been changed from temporary
      }
    })
  }
}
