import { NextRequest, NextResponse } from 'next/server'

// Mock student data for development
const mockStudents = [
  {
    id: '1',
    studentId: 'STU001',
    user: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@college.edu',
      phone: '+91-9876543210'
    },
    course: 'Computer Science',
    semester: 3,
    section: 'A',
    admissionDate: '2023-07-15',
    isActive: true
  },
  {
    id: '2',
    studentId: 'STU002',
    user: {
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@college.edu',
      phone: '+91-9876543211'
    },
    course: 'Information Technology',
    semester: 2,
    section: 'B',
    admissionDate: '2023-07-15',
    isActive: true
  },
  {
    id: '3',
    studentId: 'STU003',
    user: {
      firstName: 'Mike',
      lastName: 'Johnson',
      email: 'mike.johnson@college.edu',
      phone: '+91-9876543212'
    },
    course: 'Electronics',
    semester: 4,
    section: 'A',
    admissionDate: '2022-07-15',
    isActive: true
  }
]

export async function GET(request: NextRequest) {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''

    // Filter students based on search
    let filteredStudents = mockStudents
    if (search) {
      filteredStudents = mockStudents.filter(student => 
        student.user.firstName.toLowerCase().includes(search.toLowerCase()) ||
        student.user.lastName.toLowerCase().includes(search.toLowerCase()) ||
        student.studentId.toLowerCase().includes(search.toLowerCase()) ||
        student.course.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Pagination
    const total = filteredStudents.length
    const skip = (page - 1) * limit
    const students = filteredStudents.slice(skip, skip + limit)

    const response = {
      success: true,
      data: {
        students,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1,
        }
      },
      message: 'Students fetched successfully'
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching students:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        message: 'Failed to fetch students'
      }, 
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Simulate creating a new student
    const newStudent = {
      id: Date.now().toString(),
      studentId: `STU${String(mockStudents.length + 1).padStart(3, '0')}`,
      user: {
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        phone: body.phone
      },
      course: body.course,
      semester: body.semester,
      section: body.section,
      admissionDate: body.admissionDate,
      isActive: true
    }

    // Add to mock data (in real app, this would go to database)
    mockStudents.push(newStudent)

    return NextResponse.json({
      success: true,
      data: newStudent,
      message: 'Student created successfully'
    })
  } catch (error) {
    console.error('Error creating student:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        message: 'Failed to create student'
      }, 
      { status: 500 }
    )
  }
}
