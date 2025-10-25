import { PrismaClient, UserRole, Category, Gender, AdmissionStatus, PaymentStatus } from '@prisma/client'
import { hashPassword } from './utils'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create admin user
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@college.edu',
      password: await hashPassword('admin123'),
      firstName: 'System',
      lastName: 'Administrator',
      phone: '+91 9876543210',
      role: UserRole.ADMIN,
      isActive: true,
    },
  })
  console.log('✅ Created admin user')

  // Create faculty users
  const facultyUsers = await Promise.all([
    prisma.user.create({
      data: {
        email: 'dr.sharma@college.edu',
        password: await hashPassword('faculty123'),
        firstName: 'Rajesh',
        lastName: 'Sharma',
        phone: '+91 9876543211',
        role: UserRole.FACULTY,
        isActive: true,
        faculty: {
          create: {
            employeeId: 'FAC001',
            department: 'Computer Science and Engineering',
            designation: 'Professor',
            qualification: 'Ph.D in Computer Science',
            experience: 15,
            dateOfJoining: new Date('2010-07-01'),
            salary: 120000,
          }
        }
      },
      include: {
        faculty: true
      }
    }),
    prisma.user.create({
      data: {
        email: 'prof.gupta@college.edu',
        password: await hashPassword('faculty123'),
        firstName: 'Priya',
        lastName: 'Gupta',
        phone: '+91 9876543212',
        role: UserRole.FACULTY,
        isActive: true,
        faculty: {
          create: {
            employeeId: 'FAC002',
            department: 'Electronics and Communication Engineering',
            designation: 'Associate Professor',
            qualification: 'M.Tech in Electronics',
            experience: 10,
            dateOfJoining: new Date('2015-08-01'),
            salary: 95000,
          }
        }
      },
      include: {
        faculty: true
      }
    }),
  ])
  console.log('✅ Created faculty users')

  // Create parent users
  const parentUser = await prisma.user.create({
    data: {
      email: 'parent@college.edu',
      password: await hashPassword('parent123'),
      firstName: 'Suresh',
      lastName: 'Mehta',
      phone: '+91 9876543213',
      role: UserRole.PARENT,
      isActive: true,
      parent: {
        create: {
          fatherName: 'Suresh Mehta',
          motherName: 'Sunita Mehta',
          occupation: 'Business',
          income: 500000,
          address: {
            street: '123 Main Street',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001',
            country: 'India'
          }
        }
      }
    },
    include: {
      parent: true
    }
  })
  console.log('✅ Created parent user')

  // Create student users
  const studentUsers = await Promise.all([
    prisma.user.create({
      data: {
        email: 'student@college.edu',
        password: await hashPassword('student123'),
        firstName: 'Arjun',
        lastName: 'Mehta',
        phone: '+91 9876543214',
        role: UserRole.STUDENT,
        isActive: true,
        student: {
          create: {
            studentId: 'CSE21001',
            admissionNumber: 'ADM2021001',
            admissionDate: new Date('2021-07-01'),
            course: 'B.Tech Computer Science',
            semester: 6,
            section: 'A',
            batch: '2021-2025',
            category: Category.GENERAL,
            bloodGroup: 'B+',
            dateOfBirth: new Date('2003-05-15'),
            gender: Gender.MALE,
            nationality: 'Indian',
            religion: 'Hinduism',
            address: {
              street: '123 Main Street',
              city: 'Mumbai',
              state: 'Maharashtra',
              pincode: '400001',
              country: 'India'
            },
            emergencyContact: {
              name: 'Suresh Mehta',
              relation: 'Father',
              phone: '+91 9876543213',
              email: 'parent@college.edu'
            },
            parentId: parentUser.parent?.id,
          }
        }
      },
      include: {
        student: true
      }
    }),
    prisma.user.create({
      data: {
        email: 'kavya.singh@student.college.edu',
        password: await hashPassword('student123'),
        firstName: 'Kavya',
        lastName: 'Singh',
        phone: '+91 9876543215',
        role: UserRole.STUDENT,
        isActive: true,
        student: {
          create: {
            studentId: 'ECE21045',
            admissionNumber: 'ADM2021045',
            admissionDate: new Date('2021-07-01'),
            course: 'B.Tech Electronics',
            semester: 6,
            section: 'B',
            batch: '2021-2025',
            category: Category.OBC,
            bloodGroup: 'A+',
            dateOfBirth: new Date('2003-08-22'),
            gender: Gender.FEMALE,
            nationality: 'Indian',
            religion: 'Sikhism',
            address: {
              street: '456 Park Avenue',
              city: 'Delhi',
              state: 'Delhi',
              pincode: '110001',
              country: 'India'
            },
            emergencyContact: {
              name: 'Harpreet Singh',
              relation: 'Father',
              phone: '+91 9876543216',
              email: 'harpreet.singh@email.com'
            }
          }
        }
      },
      include: {
        student: true
      }
    }),
  ])
  console.log('✅ Created student users')

  // Create courses
  const courses = await Promise.all([
    prisma.course.create({
      data: {
        code: 'BTECHCS',
        name: 'Bachelor of Technology in Computer Science',
        description: 'Four-year undergraduate program in Computer Science and Engineering',
        duration: 4,
        totalSeats: 120,
      }
    }),
    prisma.course.create({
      data: {
        code: 'BTECHEC',
        name: 'Bachelor of Technology in Electronics',
        description: 'Four-year undergraduate program in Electronics and Communication Engineering',
        duration: 4,
        totalSeats: 100,
      }
    }),
    prisma.course.create({
      data: {
        code: 'BTECHME',
        name: 'Bachelor of Technology in Mechanical',
        description: 'Four-year undergraduate program in Mechanical Engineering',
        duration: 4,
        totalSeats: 80,
      }
    }),
  ])
  console.log('✅ Created courses')

  // Create subjects
  const subjects = await Promise.all([
    prisma.subject.create({
      data: {
        code: 'CS301',
        name: 'Data Structures and Algorithms',
        credits: 4,
        courseId: courses[0].id,
        semester: 3,
        facultyId: facultyUsers[0].faculty?.id,
      }
    }),
    prisma.subject.create({
      data: {
        code: 'CS401',
        name: 'Database Management Systems',
        credits: 4,
        courseId: courses[0].id,
        semester: 4,
        facultyId: facultyUsers[0].faculty?.id,
      }
    }),
    prisma.subject.create({
      data: {
        code: 'EC301',
        name: 'Digital Electronics',
        credits: 3,
        courseId: courses[1].id,
        semester: 3,
        facultyId: facultyUsers[1].faculty?.id,
      }
    }),
  ])
  console.log('✅ Created subjects')

  // Create fee structure
  const feeStructures = await Promise.all([
    prisma.feeStructure.create({
      data: {
        course: 'B.Tech Computer Science',
        semester: 1,
        category: Category.GENERAL,
        tuitionFee: 50000,
        examFee: 5000,
        libraryFee: 2000,
        sportsFee: 1000,
        totalFee: 68000,
        otherFees: {
          developmentFee: 10000
        }
      }
    }),
    prisma.feeStructure.create({
      data: {
        course: 'B.Tech Electronics',
        semester: 1,
        category: Category.GENERAL,
        tuitionFee: 48000,
        examFee: 5000,
        libraryFee: 2000,
        sportsFee: 1000,
        totalFee: 65000,
        otherFees: {
          developmentFee: 9000
        }
      }
    }),
  ])
  console.log('✅ Created fee structures')

  // Create fee records
  const feeRecords = await Promise.all([
    prisma.feeRecord.create({
      data: {
        studentId: studentUsers[0].student?.id!,
        semester: 6,
        academicYear: '2023-2024',
        totalAmount: 75000,
        paidAmount: 75000,
        dueAmount: 0,
        dueDate: new Date('2024-01-15'),
        status: PaymentStatus.PAID,
        paymentMethod: 'UPI',
        transactionId: 'TXN123456789',
        paidAt: new Date('2024-01-10'),
      }
    }),
    prisma.feeRecord.create({
      data: {
        studentId: studentUsers[1].student?.id!,
        semester: 6,
        academicYear: '2023-2024',
        totalAmount: 70000,
        paidAmount: 35000,
        dueAmount: 35000,
        dueDate: new Date('2024-02-15'),
        status: PaymentStatus.PENDING,
      }
    }),
  ])
  console.log('✅ Created fee records')

  // Create books
  const books = await Promise.all([
    prisma.book.create({
      data: {
        isbn: '978-0-13-110362-7',
        title: 'Introduction to Algorithms',
        author: 'Thomas H. Cormen',
        publisher: 'MIT Press',
        category: 'Computer Science',
        totalCopies: 10,
        availableCopies: 7,
        price: 2500,
        location: 'CS-A-001',
      }
    }),
    prisma.book.create({
      data: {
        isbn: '978-0-07-352269-9',
        title: 'Digital Design',
        author: 'M. Morris Mano',
        publisher: 'Pearson',
        category: 'Electronics',
        totalCopies: 8,
        availableCopies: 5,
        price: 1800,
        location: 'EC-B-015',
      }
    }),
  ])
  console.log('✅ Created books')

  // Create admission forms
  const admissionForms = await Promise.all([
    prisma.admissionForm.create({
      data: {
        studentId: studentUsers[0].student?.id!,
        applicationNumber: 'APP2024001',
        course: 'B.Tech Computer Science',
        category: Category.GENERAL,
        marks: {
          class10: 85,
          class12: 92,
          entrance: 145
        },
        documents: {
          photo: 'photo_001.jpg',
          signature: 'sign_001.jpg',
          class10Certificate: 'class10_001.pdf',
          class12Certificate: 'class12_001.pdf'
        },
        status: AdmissionStatus.APPROVED,
        paymentStatus: PaymentStatus.PAID,
        paymentId: 'PAY123456',
        reviewedAt: new Date('2021-06-15'),
        reviewedBy: adminUser.id,
        remarks: 'Excellent academic record'
      }
    }),
  ])
  console.log('✅ Created admission forms')

  // Create examinations
  const examinations = await Promise.all([
    prisma.examination.create({
      data: {
        name: 'Mid Semester Examination',
        subjectId: subjects[0].id,
        facultyId: facultyUsers[0].faculty?.id!,
        examType: 'INTERNAL',
        date: new Date('2024-02-15'),
        startTime: '09:00',
        endTime: '12:00',
        room: 'Exam Hall A',
        maxMarks: 100,
        passingMarks: 40,
        semester: 3,
      }
    }),
  ])
  console.log('✅ Created examinations')

  // Create exam results
  const examResults = await Promise.all([
    prisma.examResult.create({
      data: {
        studentId: studentUsers[0].student?.id!,
        examinationId: examinations[0].id,
        marksObtained: 87,
        grade: 'A',
        remarks: 'Excellent performance'
      }
    }),
  ])
  console.log('✅ Created exam results')

  console.log('🎉 Database seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
