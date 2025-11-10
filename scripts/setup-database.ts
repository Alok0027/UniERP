#!/usr/bin/env ts-node

import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🚀 Starting database setup...')

  try {
    // Create default admin user
    const hashedPassword = await bcrypt.hash('admin123', 12)
    
    const adminUser = await prisma.user.upsert({
      where: { email: 'admin@college.edu' },
      update: {},
      create: {
        email: 'admin@college.edu',
        username: 'admin',
        password: hashedPassword,
        firstName: 'System',
        lastName: 'Administrator',
        phone: '+91-9999999999',
        role: 'ADMIN',
        status: 'ACTIVE',
        admin: {
          create: {
            adminId: 'ADM001',
            department: 'Administration',
            permissions: ['all_access']
          }
        }
      },
      include: {
        admin: true
      }
    })

    console.log('✅ Created admin user:', adminUser.email)

    // Create sample faculty user
    const facultyPassword = await bcrypt.hash('faculty123', 12)
    
    const facultyUser = await prisma.user.upsert({
      where: { email: 'faculty@college.edu' },
      update: {},
      create: {
        email: 'faculty@college.edu',
        username: 'faculty',
        password: facultyPassword,
        firstName: 'Dr. Rajesh',
        lastName: 'Kumar',
        phone: '+91-9999999998',
        role: 'FACULTY',
        status: 'ACTIVE',
        faculty: {
          create: {
            facultyId: 'FAC001',
            employeeId: 'EMP001',
            department: 'Computer Science',
            designation: 'Professor',
            qualification: 'Ph.D. Computer Science',
            experience: 15,
            joiningDate: new Date('2010-07-01'),
            salary: 80000,
            subjects: ['Data Structures', 'Algorithms', 'Database Systems'],
            specialization: 'Machine Learning',
            researchAreas: ['AI', 'ML', 'Data Science']
          }
        }
      },
      include: {
        faculty: true
      }
    })

    console.log('✅ Created faculty user:', facultyUser.email)

    // Create sample student user
    const studentPassword = await bcrypt.hash('student123', 12)
    
    const studentUser = await prisma.user.upsert({
      where: { email: 'student@college.edu' },
      update: {},
      create: {
        email: 'student@college.edu',
        username: 'student',
        password: studentPassword,
        firstName: 'Rahul',
        lastName: 'Sharma',
        phone: '+91-9999999997',
        dateOfBirth: new Date('2002-05-15'),
        role: 'STUDENT',
        status: 'ACTIVE',
        student: {
          create: {
            studentId: 'STU001',
            admissionNumber: 'ADM2024001',
            admissionDate: new Date('2021-07-15'),
            course: 'Computer Science Engineering',
            semester: '6th',
            section: 'A',
            rollNumber: '21CS001',
            category: 'GENERAL',
            currentCGPA: 8.4,
            totalCredits: 120,
            attendance: 92,
            address: {
              street: '123 Main Street',
              city: 'Gurgaon',
              state: 'Haryana',
              pincode: '122001',
              country: 'India'
            },
            emergencyContact: {
              name: 'Mr. Suresh Sharma',
              relationship: 'Father',
              phone: '+91-9999999996'
            },
            previousEducation: {
              school: 'ABC Public School',
              board: 'CBSE',
              percentage: 95.2,
              passingYear: 2021
            }
          }
        }
      },
      include: {
        student: true
      }
    })

    console.log('✅ Created student user:', studentUser.email)

    // Create sample parent user
    const parentPassword = await bcrypt.hash('parent123', 12)
    
    const parentUser = await prisma.user.upsert({
      where: { email: 'parent@college.edu' },
      update: {},
      create: {
        email: 'parent@college.edu',
        username: 'parent',
        password: parentPassword,
        firstName: 'Suresh',
        lastName: 'Sharma',
        phone: '+91-9999999996',
        role: 'PARENT',
        status: 'ACTIVE',
        parent: {
          create: {
            occupation: 'Business',
            income: 500000
          }
        }
      },
      include: {
        parent: true
      }
    })

    console.log('✅ Created parent user:', parentUser.email)

    // Link parent to student
    await prisma.studentParent.upsert({
      where: {
        studentId_parentId: {
          studentId: studentUser.student!.id,
          parentId: parentUser.parent!.id
        }
      },
      update: {},
      create: {
        studentId: studentUser.student!.id,
        parentId: parentUser.parent!.id,
        relationship: 'Father',
        isPrimary: true
      }
    })

    console.log('✅ Linked parent to student')

    // Create sample courses
    const courses = [
      {
        code: 'CS301',
        name: 'Data Structures and Algorithms',
        description: 'Introduction to fundamental data structures and algorithms',
        credits: 4,
        semester: '3rd',
        department: 'Computer Science',
        prerequisites: ['Programming Fundamentals'],
        maxStudents: 60,
        facultyId: facultyUser.faculty!.id
      },
      {
        code: 'CS401',
        name: 'Database Management Systems',
        description: 'Comprehensive study of database design and management',
        credits: 4,
        semester: '4th',
        department: 'Computer Science',
        prerequisites: ['Data Structures and Algorithms'],
        maxStudents: 50,
        facultyId: facultyUser.faculty!.id
      },
      {
        code: 'CS501',
        name: 'Computer Networks',
        description: 'Study of network protocols and communication systems',
        credits: 4,
        semester: '5th',
        department: 'Computer Science',
        prerequisites: ['Operating Systems'],
        maxStudents: 45,
        facultyId: facultyUser.faculty!.id
      }
    ]

    for (const courseData of courses) {
      const course = await prisma.course.upsert({
        where: { code: courseData.code },
        update: {},
        create: courseData
      })
      console.log('✅ Created course:', course.name)
    }

    // Create sample fee structure
    const feeStructures = [
      {
        course: 'Computer Science Engineering',
        semester: '6th',
        academicYear: '2024-25',
        feeType: 'Tuition Fee',
        amount: 45000,
        dueDate: new Date('2024-03-15'),
        description: 'Semester 6 Tuition Fee'
      },
      {
        course: 'Computer Science Engineering',
        semester: '6th',
        academicYear: '2024-25',
        feeType: 'Library Fee',
        amount: 2000,
        dueDate: new Date('2024-03-10'),
        description: 'Annual Library Fee'
      },
      {
        course: 'Computer Science Engineering',
        semester: '6th',
        academicYear: '2024-25',
        feeType: 'Lab Fee',
        amount: 8000,
        dueDate: new Date('2024-03-20'),
        description: 'Computer Lab Fee'
      }
    ]

    for (const feeData of feeStructures) {
      await prisma.feeStructure.upsert({
        where: {
          course_semester_feeType_academicYear: {
            course: feeData.course,
            semester: feeData.semester,
            feeType: feeData.feeType,
            academicYear: feeData.academicYear
          }
        },
        update: {},
        create: feeData
      })
      console.log('✅ Created fee structure:', feeData.feeType)
    }

    // Create sample books
    const books = [
      {
        isbn: '978-0134685991',
        title: 'Effective Java',
        author: 'Joshua Bloch',
        publisher: 'Addison-Wesley',
        publishYear: 2018,
        category: 'Computer Science',
        totalCopies: 5,
        availableCopies: 5,
        location: 'CS-A-001'
      },
      {
        isbn: '978-0321573513',
        title: 'Algorithms',
        author: 'Robert Sedgewick',
        publisher: 'Addison-Wesley',
        publishYear: 2011,
        category: 'Computer Science',
        totalCopies: 8,
        availableCopies: 8,
        location: 'CS-A-002'
      },
      {
        isbn: '978-0262033848',
        title: 'Introduction to Algorithms',
        author: 'Thomas H. Cormen',
        publisher: 'MIT Press',
        publishYear: 2009,
        category: 'Computer Science',
        totalCopies: 10,
        availableCopies: 10,
        location: 'CS-A-003'
      }
    ]

    for (const bookData of books) {
      const book = await prisma.book.upsert({
        where: { isbn: bookData.isbn },
        update: {},
        create: bookData
      })
      console.log('✅ Created book:', book.title)
    }

    // Create sample inventory items
    const inventoryItems = [
      {
        name: 'Dell Desktop Computers',
        category: 'IT Equipment',
        quantity: 25,
        minStockLevel: 5,
        unitPrice: 45000,
        supplier: 'Dell Technologies',
        location: 'Computer Lab 1',
        lastPurchaseDate: new Date('2024-01-15')
      },
      {
        name: 'Whiteboard Markers',
        category: 'Stationery',
        quantity: 50,
        minStockLevel: 10,
        unitPrice: 150,
        supplier: 'Office Supplies Co.',
        location: 'Store Room A',
        lastPurchaseDate: new Date('2024-02-01')
      },
      {
        name: 'Projectors',
        category: 'Audio Visual',
        quantity: 8,
        minStockLevel: 2,
        unitPrice: 35000,
        supplier: 'AV Solutions Ltd',
        location: 'AV Store',
        lastPurchaseDate: new Date('2023-12-10')
      }
    ]

    for (const itemData of inventoryItems) {
      const item = await prisma.inventoryItem.create({
        data: itemData
      })
      console.log('✅ Created inventory item:', item.name)
    }

    console.log('🎉 Database setup completed successfully!')
    console.log('\n📋 Default Login Credentials:')
    console.log('Admin: admin@college.edu / admin123')
    console.log('Faculty: faculty@college.edu / faculty123')
    console.log('Student: student@college.edu / student123')
    console.log('Parent: parent@college.edu / parent123')

  } catch (error) {
    console.error('❌ Error during database setup:', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
