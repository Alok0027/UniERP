import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File
    const documentType = formData.get('documentType') as string
    const category = formData.get('category') as string
    const description = formData.get('description') as string
    const studentId = formData.get('studentId') as string

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    // Validate file type and size
    const allowedTypes = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/jpg',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Invalid file type' }, { status: 400 })
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      return NextResponse.json({ error: 'File too large' }, { status: 400 })
    }

    // Generate unique filename
    const fileExtension = file.name.split('.').pop()
    const uniqueId = crypto.randomUUID()
    const fileName = `${uniqueId}.${fileExtension}`
    
    // Create upload directory structure
    const uploadDir = join(process.cwd(), 'uploads', 'documents', new Date().getFullYear().toString())
    await mkdir(uploadDir, { recursive: true })
    
    const filePath = join(uploadDir, fileName)
    
    // Save file
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    await writeFile(filePath, buffer)

    // Generate file hash for integrity verification
    const fileHash = crypto.createHash('sha256').update(buffer).digest('hex')

    // Extract text content for OCR/text analysis (simplified)
    let extractedText = ''
    if (file.type === 'application/pdf') {
      // In production, use proper PDF text extraction library
      extractedText = 'PDF text extraction would be implemented here'
    }

    // Create document record
    const document = await db.document.create({
      data: {
        fileName: file.name,
        filePath: fileName, // Store relative path
        fileSize: file.size,
        fileType: file.type,
        fileHash,
        documentType,
        category,
        description,
        extractedText,
        uploadedBy: session.user.id,
        studentId: studentId || null,
        status: 'PENDING_VERIFICATION',
        metadata: {
          originalName: file.name,
          uploadTimestamp: new Date().toISOString(),
          userAgent: request.headers.get('user-agent'),
          ipAddress: request.headers.get('x-forwarded-for') || 'unknown'
        }
      }
    })

    // Auto-verify certain document types
    if (['PROFILE_PHOTO', 'SIGNATURE'].includes(documentType)) {
      await db.document.update({
        where: { id: document.id },
        data: {
          status: 'VERIFIED',
          verifiedAt: new Date(),
          verifiedBy: 'SYSTEM'
        }
      })
    }

    // Create audit log
    await db.auditLog.create({
      data: {
        userId: session.user.id,
        action: 'DOCUMENT_UPLOAD',
        resource: 'DOCUMENT',
        resourceId: document.id,
        ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          documentType,
          category
        }
      }
    })

    return NextResponse.json({
      success: true,
      documentId: document.id,
      fileName: document.fileName,
      status: document.status,
      message: 'Document uploaded successfully'
    })

  } catch (error) {
    console.error('Document upload error:', error)
    return NextResponse.json(
      { error: 'Failed to upload document' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    const category = searchParams.get('category')
    const status = searchParams.get('status')

    const whereClause: any = {}

    // Role-based access control
    if (session.user.role === 'STUDENT') {
      whereClause.OR = [
        { uploadedBy: session.user.id },
        { studentId: session.user.student?.id }
      ]
    } else if (session.user.role === 'PARENT') {
      // Parents can only see their child's documents
      const parentStudents = await db.student.findMany({
        where: { parentId: session.user.parent?.id }
      })
      whereClause.studentId = { in: parentStudents.map(s => s.id) }
    } else if (studentId && ['ADMIN', 'FACULTY'].includes(session.user.role)) {
      whereClause.studentId = studentId
    }

    if (category) whereClause.category = category
    if (status) whereClause.status = status

    const documents = await db.document.findMany({
      where: whereClause,
      include: {
        uploadedByUser: {
          select: { firstName: true, lastName: true, role: true }
        },
        student: {
          select: { studentId: true, user: { select: { firstName: true, lastName: true } } }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 50
    })

    return NextResponse.json({
      success: true,
      documents: documents.map(doc => ({
        id: doc.id,
        fileName: doc.fileName,
        fileSize: doc.fileSize,
        fileType: doc.fileType,
        documentType: doc.documentType,
        category: doc.category,
        description: doc.description,
        status: doc.status,
        uploadedAt: doc.createdAt,
        uploadedBy: `${doc.uploadedByUser.firstName} ${doc.uploadedByUser.lastName}`,
        student: doc.student ? {
          id: doc.student.studentId,
          name: `${doc.student.user.firstName} ${doc.student.user.lastName}`
        } : null,
        verifiedAt: doc.verifiedAt,
        verifiedBy: doc.verifiedBy
      }))
    })

  } catch (error) {
    console.error('Error fetching documents:', error)
    return NextResponse.json(
      { error: 'Failed to fetch documents' },
      { status: 500 }
    )
  }
}
