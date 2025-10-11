import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'
import { db } from '@college-erp/database'
import { createSuccessResponse, createErrorResponse, handleApiError } from '@college-erp/utils'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(createErrorResponse('Unauthorized'), { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || ''
    const availability = searchParams.get('availability') || ''

    const skip = (page - 1) * limit

    const where = {
      AND: [
        search ? {
          OR: [
            { title: { contains: search, mode: 'insensitive' as const } },
            { author: { contains: search, mode: 'insensitive' as const } },
            { isbn: { contains: search, mode: 'insensitive' as const } },
          ]
        } : {},
        category ? { category: { contains: category, mode: 'insensitive' as const } } : {},
        availability === 'available' ? { availableCopies: { gt: 0 } } : {},
        availability === 'unavailable' ? { availableCopies: { lte: 0 } } : {},
      ]
    }

    const [books, total] = await Promise.all([
      db.book.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          title: 'asc'
        }
      }),
      db.book.count({ where })
    ])

    const response = {
      books,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      }
    }

    return NextResponse.json(createSuccessResponse(response))
  } catch (error) {
    console.error('Error fetching books:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(createErrorResponse('Unauthorized'), { status: 401 })
    }

    // Check if user has permission to add books
    if (!['ADMIN', 'SUPER_ADMIN', 'STAFF'].includes(session.user.role)) {
      return NextResponse.json(createErrorResponse('Insufficient permissions'), { status: 403 })
    }

    const body = await request.json()
    
    const book = await db.book.create({
      data: {
        isbn: body.isbn,
        title: body.title,
        author: body.author,
        publisher: body.publisher,
        category: body.category,
        totalCopies: body.totalCopies,
        availableCopies: body.totalCopies, // Initially all copies are available
        price: body.price,
        location: body.location,
      }
    })

    return NextResponse.json(createSuccessResponse(book, 'Book added successfully'))
  } catch (error) {
    console.error('Error adding book:', error)
    return NextResponse.json(handleApiError(error), { status: 500 })
  }
}
