import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../../../lib/auth'
import { ComputerVisionService } from '../../../../../lib/ai-services'
import { createSuccessResponse, createErrorResponse } from '../../../../../lib/api-utils'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json(createErrorResponse('Unauthorized'), { status: 401 })
    }

    const body = await request.json()
    const { imageData, documentType } = body

    if (!imageData || !documentType) {
      return NextResponse.json(
        createErrorResponse('Image data and document type are required'),
        { status: 400 }
      )
    }

    // Verify document using AI
    const result = await ComputerVisionService.analyzeDocument(imageData, documentType)

    // Log the verification attempt
    console.log(`Document verification attempt by ${session.user.email}: ${documentType}`)

    return NextResponse.json(createSuccessResponse(result, 'Document verification completed'))
  } catch (error) {
    console.error('Document verification error:', error)
    return NextResponse.json(
      createErrorResponse('Document verification failed'),
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json(
    createErrorResponse('Method not allowed'),
    { status: 405 }
  )
}
