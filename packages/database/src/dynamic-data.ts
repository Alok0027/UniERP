import { db } from './index'

export class DynamicDataService {
  
  // Get real-time dashboard statistics
  static async getDashboardStats(userRole: string, userId?: string) {
    const stats = {
      students: {
        total: await db.student.count({ where: { isActive: true } }),
        newThisMonth: await db.student.count({
          where: {
            isActive: true,
            createdAt: {
              gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
            }
          }
        }),
        byCategory: await db.student.groupBy({
          by: ['category'],
          _count: { id: true },
          where: { isActive: true }
        })
      },
      
      faculty: {
        total: await db.faculty.count({ where: { isActive: true } }),
        byDepartment: await db.faculty.groupBy({
          by: ['department'],
          _count: { id: true },
          where: { isActive: true }
        })
      },
      
      attendance: {
        todayOverall: await this.getTodayAttendancePercentage(),
        lowAttendanceStudents: await this.getLowAttendanceStudents(),
        departmentWise: await this.getDepartmentWiseAttendance()
      },
      
      fees: {
        totalCollection: await this.getTotalFeeCollection(),
        pendingAmount: await this.getPendingFeeAmount(),
        collectionRate: await this.getFeeCollectionRate(),
        defaulters: await this.getFeeDefaulters()
      },
      
      library: {
        totalBooks: await db.book.count({ where: { isActive: true } }),
        issuedBooks: await db.libraryRecord.count({ where: { status: 'ISSUED' } }),
        overdueBooks: await this.getOverdueBooks(),
        popularBooks: await this.getPopularBooks()
      },
      
      examinations: {
        upcoming: await this.getUpcomingExaminations(),
        completed: await this.getCompletedExaminations(),
        resultsPublished: await this.getPublishedResults()
      }
    }

    // Filter stats based on user role
    return this.filterStatsByRole(stats, userRole, userId)
  }

  // Get today's attendance percentage
  static async getTodayAttendancePercentage() {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const totalRecords = await db.attendanceRecord.count({
      where: { date: today }
    })
    
    const presentRecords = await db.attendanceRecord.count({
      where: { 
        date: today,
        status: 'PRESENT'
      }
    })
    
    return totalRecords > 0 ? (presentRecords / totalRecords) * 100 : 0
  }

  // Get students with low attendance
  static async getLowAttendanceStudents(threshold = 75) {
    const students = await db.student.findMany({
      include: {
        user: { select: { firstName: true, lastName: true } },
        attendanceRecords: true
      }
    })

    return students.map((student: any) => {
      const totalClasses = student.attendanceRecords.length
      const presentClasses = student.attendanceRecords.filter(
        (record: any) => record.status === 'PRESENT'
      ).length
      
      const attendancePercentage = totalClasses > 0 ? (presentClasses / totalClasses) * 100 : 0
      
      return {
        studentId: student.studentId,
        name: `${student.user.firstName} ${student.user.lastName}`,
        course: student.course,
        semester: student.semester,
        attendancePercentage,
        totalClasses,
        presentClasses
      }
    }).filter((student: any) => student.attendancePercentage < threshold)
  }

  // Get department-wise attendance
  static async getDepartmentWiseAttendance() {
    const departments = await db.faculty.groupBy({
      by: ['department'],
      _count: { id: true }
    })

    const attendanceByDept = await Promise.all(
      departments.map(async (dept: any) => {
        const facultyInDept = await db.faculty.findMany({
          where: { department: dept.department },
          include: { attendanceRecords: true }
        })

        const totalRecords = facultyInDept.reduce(
          (sum: number, faculty: any) => sum + faculty.attendanceRecords.length, 0
        )
        
        const presentRecords = facultyInDept.reduce(
          (sum: number, faculty: any) => sum + faculty.attendanceRecords.filter(
            (record: any) => record.status === 'PRESENT'
          ).length, 0
        )

        return {
          department: dept.department,
          attendancePercentage: totalRecords > 0 ? (presentRecords / totalRecords) * 100 : 0,
          totalFaculty: dept._count.id
        }
      })
    )

    return attendanceByDept
  }

  // Get total fee collection
  static async getTotalFeeCollection() {
    const result = await db.feeRecord.aggregate({
      _sum: { paidAmount: true },
      where: {
        academicYear: this.getCurrentAcademicYear()
      }
    })
    
    return Number(result._sum.paidAmount || 0)
  }

  // Get pending fee amount
  static async getPendingFeeAmount() {
    const result = await db.feeRecord.aggregate({
      _sum: { dueAmount: true },
      where: {
        academicYear: this.getCurrentAcademicYear(),
        status: { not: 'PAID' }
      }
    })
    
    return result._sum.dueAmount || 0
  }

  // Get fee collection rate
  static async getFeeCollectionRate() {
    const totalAmount = await db.feeRecord.aggregate({
      _sum: { totalAmount: true },
      where: { academicYear: this.getCurrentAcademicYear() }
    })
    
    const paidAmount = await this.getTotalFeeCollection()
    
    const total = totalAmount._sum.totalAmount ? Number(totalAmount._sum.totalAmount) : 0
    return total > 0 
      ? (paidAmount / total) * 100 
      : 0
  }

  // Get fee defaulters
  static async getFeeDefaulters(): Promise<any[]> {
    return db.feeRecord.findMany({
      where: {
        academicYear: this.getCurrentAcademicYear(),
        dueAmount: { gt: 0 },
        dueDate: { lt: new Date() }
      },
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } }
          }
        }
      },
      orderBy: { dueAmount: 'desc' }
    })
  }

  // Get overdue books
  static async getOverdueBooks() {
    return db.libraryRecord.count({
      where: {
        status: 'ISSUED',
        dueDate: { lt: new Date() }
      }
    })
  }

  // Get popular books
  static async getPopularBooks(limit = 10) {
    const popularBooks = await db.libraryRecord.groupBy({
      by: ['bookId'],
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
      take: limit
    })

    return Promise.all(
      popularBooks.map(async (record: any) => {
        const book = await db.book.findUnique({
          where: { id: record.bookId }
        })
        return {
          ...book,
          issueCount: record._count.id
        }
      })
    )
  }

  // Get upcoming examinations
  static async getUpcomingExaminations() {
    return db.examination.count({
      where: {
        date: { gte: new Date() },
        isActive: true
      }
    })
  }

  // Get completed examinations
  static async getCompletedExaminations() {
    return db.examination.count({
      where: {
        date: { lt: new Date() },
        isActive: true
      }
    })
  }

  // Get published results
  static async getPublishedResults() {
    return db.examResult.groupBy({
      by: ['examinationId'],
      _count: { id: true }
    }).then((results: any) => results.length)
  }

  // Get current academic year
  static getCurrentAcademicYear(): string {
    const currentDate = new Date()
    const currentYear = currentDate.getFullYear()
    const currentMonth = currentDate.getMonth()
    
    // Academic year typically starts in July (month 6)
    if (currentMonth >= 6) {
      return `${currentYear}-${currentYear + 1}`
    } else {
      return `${currentYear - 1}-${currentYear}`
    }
  }

  // Filter statistics based on user role
  static filterStatsByRole(stats: any, userRole: string, userId?: string) {
    switch (userRole) {
      case 'STUDENT':
        // Students see limited stats
        return {
          attendance: stats.attendance,
          library: {
            totalBooks: stats.library.totalBooks,
            issuedBooks: stats.library.issuedBooks
          },
          examinations: stats.examinations
        }
      
      case 'FACULTY':
        // Faculty see department-specific stats
        return {
          students: stats.students,
          attendance: stats.attendance,
          library: stats.library,
          examinations: stats.examinations
        }
      
      case 'PARENT':
        // Parents see child-specific stats
        return this.getParentSpecificStats(userId)
      
      default:
        // Admin and management see all stats
        return stats
    }
  }

  // Get parent-specific statistics
  static async getParentSpecificStats(parentUserId?: string) {
    if (!parentUserId) return {}

    const parent = await db.parent.findUnique({
      where: { userId: parentUserId },
      include: {
        students: {
          include: {
            user: true,
            attendanceRecords: true,
            feeRecords: true,
            examResults: true
          }
        }
      }
    })

    if (!parent) return {}

    return {
      children: parent.students.map((student: any) => ({
        name: `${student.user.firstName} ${student.user.lastName}`,
        course: student.course,
        semester: student.semester,
        attendance: this.calculateStudentAttendance(student.attendanceRecords),
        fees: this.calculateStudentFees(student.feeRecords),
        grades: this.calculateStudentGrades(student.examResults)
      }))
    }
  }

  // Calculate student attendance percentage
  static calculateStudentAttendance(records: any[]) {
    if (records.length === 0) return 0
    const presentCount = records.filter(r => r.status === 'PRESENT').length
    return (presentCount / records.length) * 100
  }

  // Calculate student fee status
  static calculateStudentFees(feeRecords: any[]) {
    const currentYearRecords = feeRecords.filter(
      record => record.academicYear === this.getCurrentAcademicYear()
    )
    
    const totalDue = currentYearRecords.reduce((sum, record) => sum + record.dueAmount, 0)
    const totalPaid = currentYearRecords.reduce((sum, record) => sum + record.paidAmount, 0)
    
    return { totalDue, totalPaid, status: totalDue > 0 ? 'PENDING' : 'PAID' }
  }

  // Calculate student grades
  static calculateStudentGrades(examResults: any[]) {
    if (examResults.length === 0) return { average: 0, grade: 'N/A' }
    
    const totalMarks = examResults.reduce((sum, result) => sum + result.marksObtained, 0)
    const average = totalMarks / examResults.length
    
    return {
      average,
      grade: this.getGradeFromMarks(average),
      totalExams: examResults.length
    }
  }

  // Convert marks to grade
  static getGradeFromMarks(marks: number): string {
    if (marks >= 90) return 'A+'
    if (marks >= 80) return 'A'
    if (marks >= 70) return 'B+'
    if (marks >= 60) return 'B'
    if (marks >= 50) return 'C+'
    if (marks >= 40) return 'C'
    return 'F'
  }

  // Get real-time module data for specific departments
  static async getModuleDataByDepartment(department: string, module: string) {
    switch (module) {
      case 'ADMISSION':
        return this.getAdmissionDataByDepartment(department)
      case 'STUDENT':
        return this.getStudentDataByDepartment(department)
      case 'ATTENDANCE':
        return this.getAttendanceDataByDepartment(department)
      case 'ACADEMIC':
        return this.getAcademicDataByDepartment(department)
      case 'EXAMINATION':
        return this.getExaminationDataByDepartment(department)
      case 'FEE':
        return this.getFeeDataByDepartment(department)
      case 'LIBRARY':
        return this.getLibraryDataByDepartment(department)
      default:
        return {}
    }
  }

  // Department-specific data methods
  static async getStudentDataByDepartment(department: string): Promise<any[]> {
    return db.student.findMany({
      where: {
        course: { contains: department, mode: 'insensitive' }
      },
      include: {
        user: { select: { firstName: true, lastName: true, email: true } }
      }
    })
  }

  static async getAttendanceDataByDepartment(department: string): Promise<any[]> {
    const subjects = await db.subject.findMany({
      where: {
        course: {
          name: { contains: department, mode: 'insensitive' }
        }
      }
    })

    const subjectIds = subjects.map((s: any) => s.id)
    
    return db.attendanceRecord.findMany({
      where: {
        subjectId: { in: subjectIds }
      },
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true } }
          }
        },
        subject: true
      }
    })
  }

  static async getAdmissionDataByDepartment(department: string): Promise<any[]> {
    return db.admissionForm.findMany({
      where: {
        course: { contains: department, mode: 'insensitive' }
      },
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } }
          }
        }
      }
    })
  }

  static async getAcademicDataByDepartment(department: string) {
    return db.subject.findMany({
      where: {
        course: {
          name: { contains: department, mode: 'insensitive' }
        }
      },
      include: {
        course: true
      }
    })
  }

  static async getExaminationDataByDepartment(department: string): Promise<any[]> {
    return db.examResult.findMany({
      where: {
        student: {
          course: { contains: department, mode: 'insensitive' }
        }
      },
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true } }
          }
        },
        examination: true
      }
    })
  }

  static async getFeeDataByDepartment(department: string): Promise<any[]> {
    return db.feeRecord.findMany({
      where: {
        student: {
          course: { contains: department, mode: 'insensitive' }
        }
      },
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true } }
          }
        }
      }
    })
  }

  static async getLibraryDataByDepartment(department: string): Promise<any[]> {
    return db.libraryRecord.findMany({
      where: {
        student: {
          course: { contains: department, mode: 'insensitive' }
        }
      },
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true } }
          }
        },
        book: true
      }
    })
  }

  // Add more department-specific methods as needed...
}
