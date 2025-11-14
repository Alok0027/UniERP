import { NextRequest, NextResponse } from 'next/server'
import { db } from '@college-erp/database'

export async function GET(request: NextRequest) {
  try {
    console.log('🔍 Testing database connection...')
    
    // Test basic connection
    await db.$connect()
    console.log('✅ Database connected successfully')
    
    // Try to count records
    const studentCount = await db.user.count({ where: { role: 'STUDENT' } })
    const facultyCount = await db.user.count({ where: { role: 'FACULTY' } })
    const courseCount = await db.course.count()
    
    console.log(`📊 Database counts - Students: ${studentCount}, Faculty: ${facultyCount}, Courses: ${courseCount}`)
    
    return NextResponse.json({
      status: 'success',
      message: 'Database connection successful',
      data: {
        students: studentCount,
        faculty: facultyCount,
        courses: courseCount,
        timestamp: new Date().toISOString()
      }
    })
    
  } catch (error: any) {
    console.error('❌ Database connection failed:', error.message)
    
    return NextResponse.json({
      status: 'error',
      message: 'Database connection failed',
      error: error.message,
      details: {
        code: error.code,
        meta: error.meta
      }
    }, { status: 500 })
  } finally {
    await db.$disconnect()
  }
}
