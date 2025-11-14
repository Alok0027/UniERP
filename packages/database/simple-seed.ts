import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database with sample data...')

  // Create admin user
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@college.edu',
      password: await hash('admin123', 12),
      firstName: 'System',
      lastName: 'Administrator',
      role: 'ADMIN'
    }
  })
  console.log('✅ Created admin user')

  // Create courses
  const courses = []
  for (let i = 1; i <= 5; i++) {
    const course = await prisma.course.create({
      data: {
        code: `CS${i}`,
        name: `Computer Science Course ${i}`,
        description: `Description for course ${i}`,
        duration: 4,
        totalSeats: 60
      }
    })
    courses.push(course)
  }
  console.log(`✅ Created ${courses.length} courses`)

  // Create faculty users
  const facultyUsers = []
  for (let i = 1; i <= 15; i++) {
    const user = await prisma.user.create({
      data: {
        email: `faculty${i}@college.edu`,
        password: await hash('faculty123', 12),
        firstName: `Faculty`,
        lastName: `${i}`,
        role: 'FACULTY'
      }
    })

    const faculty = await prisma.faculty.create({
      data: {
        userId: user.id,
        employeeId: `FAC${String(i).padStart(3, '0')}`,
        department: 'Computer Science',
        designation: 'Professor',
        qualification: 'Ph.D',
        experience: Math.floor(Math.random() * 20) + 5
      }
    })
    
    facultyUsers.push({ user, faculty })
  }
  console.log(`✅ Created ${facultyUsers.length} faculty members`)

  // Create student users
  const studentUsers = []
  for (let i = 1; i <= 100; i++) {
    const user = await prisma.user.create({
      data: {
        email: `student${i}@college.edu`,
        password: await hash('student123', 12),
        firstName: `Student`,
        lastName: `${i}`,
        role: 'STUDENT'
      }
    })

    const student = await prisma.student.create({
      data: {
        userId: user.id,
        studentId: `STU${String(i).padStart(4, '0')}`,
        admissionNumber: `ADM2024${String(i).padStart(4, '0')}`,
        admissionDate: new Date('2024-07-01'),
        course: courses[i % courses.length].name,
        semester: Math.floor(Math.random() * 8) + 1,
        section: ['A', 'B', 'C'][i % 3],
        category: 'GENERAL',
        currentCGPA: Math.random() * 4 + 6,
        totalCredits: Math.floor(Math.random() * 100) + 50,
        attendance: Math.random() * 20 + 80
      }
    })
    
    studentUsers.push({ user, student })
  }
  console.log(`✅ Created ${studentUsers.length} students`)

  // Create staff users
  for (let i = 1; i <= 10; i++) {
    const user = await prisma.user.create({
      data: {
        email: `staff${i}@college.edu`,
        password: await hash('staff123', 12),
        firstName: `Staff`,
        lastName: `${i}`,
        role: 'STAFF'
      }
    })

    await prisma.staff.create({
      data: {
        userId: user.id,
        employeeId: `STF${String(i).padStart(3, '0')}`,
        department: 'Administration',
        designation: 'Officer'
      }
    })
  }
  console.log('✅ Created 10 staff members')

  // Create some fee records
  for (let i = 0; i < 50; i++) {
    await prisma.feeRecord.create({
      data: {
        studentId: studentUsers[i].student.id,
        semester: Math.floor(Math.random() * 8) + 1,
        totalAmount: 50000,
        paidAmount: Math.random() > 0.3 ? 50000 : 25000,
        dueAmount: Math.random() > 0.3 ? 0 : 25000,
        status: Math.random() > 0.3 ? 'PAID' : 'PENDING',
        dueDate: new Date('2024-12-31')
      }
    })
  }
  console.log('✅ Created 50 fee records')

  console.log('🎉 Database seeded successfully!')
  
  // Test counts
  const counts = await Promise.all([
    prisma.user.count(),
    prisma.student.count(),
    prisma.faculty.count(),
    prisma.staff.count(),
    prisma.course.count(),
    prisma.feeRecord.count()
  ])
  
  console.log('📊 Final counts:')
  console.log(`   - Users: ${counts[0]}`)
  console.log(`   - Students: ${counts[1]}`)
  console.log(`   - Faculty: ${counts[2]}`)
  console.log(`   - Staff: ${counts[3]}`)
  console.log(`   - Courses: ${counts[4]}`)
  console.log(`   - Fee Records: ${counts[5]}`)
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
