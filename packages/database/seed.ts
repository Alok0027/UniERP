import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create admin user
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@college.edu',
      password: await hash('admin123', 12),
      firstName: 'System',
      lastName: 'Administrator',
      role: 'ADMIN',
      status: 'ACTIVE'
    }
  })

  // Create courses
  const courses = await Promise.all([
    prisma.course.create({
      data: {
        code: 'CSE',
        name: 'Computer Science Engineering',
        description: 'Bachelor of Technology in Computer Science',
        duration: 4,
        totalSemesters: 8,
        department: 'Computer Science',
        status: 'ACTIVE'
      }
    }),
    prisma.course.create({
      data: {
        code: 'ECE',
        name: 'Electronics & Communication Engineering',
        description: 'Bachelor of Technology in Electronics',
        duration: 4,
        totalSemesters: 8,
        department: 'Electronics',
        status: 'ACTIVE'
      }
    }),
    prisma.course.create({
      data: {
        code: 'ME',
        name: 'Mechanical Engineering',
        description: 'Bachelor of Technology in Mechanical Engineering',
        duration: 4,
        totalSemesters: 8,
        department: 'Mechanical',
        status: 'ACTIVE'
      }
    })
  ])

  // Create faculty users and records
  const facultyUsers = []
  const facultyRecords = []

  for (let i = 1; i <= 25; i++) {
    const user = await prisma.user.create({
      data: {
        email: `faculty${i}@college.edu`,
        password: await hash('faculty123', 12),
        name: `Dr. Faculty ${i}`,
        role: 'FACULTY',
        isActive: true,
        emailVerified: new Date(),
      }
    })
    facultyUsers.push(user)

    const faculty = await prisma.faculty.create({
      data: {
        userId: user.id,
        employeeId: `FAC${String(i).padStart(3, '0')}`,
        department: courses[i % 3].department,
        designation: i <= 5 ? 'Professor' : i <= 15 ? 'Associate Professor' : 'Assistant Professor',
        qualification: 'Ph.D',
        experience: Math.floor(Math.random() * 20) + 5,
        specialization: 'Computer Science',
        joiningDate: new Date('2020-01-01'),
        status: 'ACTIVE'
      }
    })
    facultyRecords.push(faculty)
  }

  // Create student users and records
  const studentUsers = []
  const studentRecords = []

  for (let i = 1; i <= 150; i++) {
    const user = await prisma.user.create({
      data: {
        email: `student${i}@college.edu`,
        password: await hash('student123', 12),
        name: `Student ${i}`,
        role: 'STUDENT',
        isActive: true,
        emailVerified: new Date(),
      }
    })
    studentUsers.push(user)

    const student = await prisma.student.create({
      data: {
        userId: user.id,
        studentId: `STU${String(i).padStart(4, '0')}`,
        admissionNumber: `ADM2024${String(i).padStart(4, '0')}`,
        admissionDate: new Date('2024-07-01'),
        course: courses[i % 3].name,
        semester: `${Math.floor(Math.random() * 8) + 1}`,
        section: ['A', 'B', 'C'][i % 3],
        rollNumber: `${courses[i % 3].code}21${String(i).padStart(3, '0')}`,
        category: 'GENERAL',
        status: 'ACTIVE',
        currentCGPA: Math.random() * 4 + 6, // 6.0 to 10.0
        totalCredits: Math.floor(Math.random() * 100) + 50,
        attendance: Math.random() * 20 + 80 // 80% to 100%
      }
    })
    studentRecords.push(student)
  }

  // Create staff users
  for (let i = 1; i <= 20; i++) {
    const user = await prisma.user.create({
      data: {
        email: `staff${i}@college.edu`,
        password: await hash('staff123', 12),
        name: `Staff Member ${i}`,
        role: 'STAFF',
        isActive: true,
        emailVerified: new Date(),
      }
    })

    await prisma.staff.create({
      data: {
        userId: user.id,
        employeeId: `STF${String(i).padStart(3, '0')}`,
        department: ['Administration', 'Accounts', 'Library', 'IT Support'][i % 4],
        designation: ['Manager', 'Assistant', 'Officer', 'Executive'][i % 4],
        joiningDate: new Date('2020-01-01'),
        status: 'ACTIVE'
      }
    })
  }

  // Create admission forms
  for (let i = 1; i <= 25; i++) {
    await prisma.admissionForm.create({
      data: {
        applicationNumber: `APP2024${String(i).padStart(4, '0')}`,
        personalInfo: {
          name: `Applicant ${i}`,
          email: `applicant${i}@email.com`,
          phone: `+91${String(9000000000 + i)}`,
          dateOfBirth: new Date('2005-01-01'),
          gender: i % 2 === 0 ? 'MALE' : 'FEMALE'
        },
        academicInfo: {
          course: courses[i % 3].name,
          previousEducation: '12th Grade',
          marks: Math.floor(Math.random() * 20) + 80
        },
        status: i <= 5 ? 'PENDING' : i <= 15 ? 'APPROVED' : 'REJECTED',
        submissionDate: new Date()
      }
    })
  }

  // Create fee records
  for (const student of studentRecords.slice(0, 100)) {
    await prisma.feeRecord.create({
      data: {
        studentId: student.id,
        semester: parseInt(student.semester),
        totalAmount: 50000,
        paidAmount: Math.random() > 0.2 ? 50000 : Math.floor(Math.random() * 30000),
        dueAmount: Math.random() > 0.2 ? 0 : Math.floor(Math.random() * 20000),
        status: Math.random() > 0.2 ? 'PAID' : 'PENDING',
        dueDate: new Date('2024-12-31'),
        paymentDate: Math.random() > 0.2 ? new Date() : null
      }
    })
  }

  // Create exam results
  for (const student of studentRecords.slice(0, 100)) {
    for (let exam = 1; exam <= 3; exam++) {
      await prisma.examResult.create({
        data: {
          studentId: student.id,
          examType: ['MID_TERM', 'END_TERM', 'ASSIGNMENT'][exam - 1],
          subject: `Subject ${exam}`,
          totalMarks: 100,
          marksObtained: Math.floor(Math.random() * 30) + 70,
          grade: 'A',
          semester: parseInt(student.semester),
          examDate: new Date()
        }
      })
    }
  }

  // Create library issues
  for (const student of studentRecords.slice(0, 50)) {
    await prisma.libraryIssue.create({
      data: {
        studentId: student.id,
        bookTitle: `Book ${Math.floor(Math.random() * 100)}`,
        bookISBN: `978${Math.floor(Math.random() * 1000000000)}`,
        issueDate: new Date(),
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        status: Math.random() > 0.3 ? 'ISSUED' : 'RETURNED',
        returnDate: Math.random() > 0.3 ? null : new Date()
      }
    })
  }

  console.log('✅ Database seeded successfully!')
  console.log(`📊 Created:`)
  console.log(`   - ${courses.length} courses`)
  console.log(`   - ${facultyRecords.length} faculty members`)
  console.log(`   - ${studentRecords.length} students`)
  console.log(`   - 20 staff members`)
  console.log(`   - 25 admission applications`)
  console.log(`   - 100 fee records`)
  console.log(`   - 300 exam results`)
  console.log(`   - 50 library issues`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
