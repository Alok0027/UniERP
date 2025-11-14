const { PrismaClient } = require('@prisma/client')

async function testDatabaseConnection() {
  const prisma = new PrismaClient()
  
  try {
    console.log('🔍 Testing PostgreSQL database connection...')
    console.log('Database URL:', process.env.DATABASE_URL?.replace(/password=[^@]+/, 'password=***'))
    
    // Try to connect to database
    await prisma.$connect()
    console.log('✅ Database connection successful!')
    
    // Try to count students
    const studentCount = await prisma.student.count()
    console.log(`📊 Students in database: ${studentCount}`)
    
    // Try to count faculty
    const facultyCount = await prisma.faculty.count()
    console.log(`📊 Faculty in database: ${facultyCount}`)
    
    // Try to count courses
    const courseCount = await prisma.course.count()
    console.log(`📊 Courses in database: ${courseCount}`)
    
    console.log('✅ Database is connected and has data!')
    
  } catch (error) {
    console.log('❌ Database connection failed!')
    console.log('Error:', error.message)
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('🔍 PostgreSQL server is not running or not accessible')
    } else if (error.message.includes('authentication failed')) {
      console.log('🔍 Database credentials are incorrect')
    } else if (error.message.includes('database') && error.message.includes('does not exist')) {
      console.log('🔍 Database "college_erp" does not exist')
    }
    
    console.log('\n📋 To fix this:')
    console.log('1. Start PostgreSQL server')
    console.log('2. Create database: createdb college_erp')
    console.log('3. Update .env.local with correct credentials')
    console.log('4. Run: pnpm db:push to create tables')
    
  } finally {
    await prisma.$disconnect()
  }
}

testDatabaseConnection()
