import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from './auth'
import { UserRole } from '@prisma/client'

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// Success Response Helper
export function createSuccessResponse<T>(
  data?: T, 
  message?: string,
  pagination?: ApiResponse['pagination']
): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
    pagination
  }
}

// Error Response Helper
export function createErrorResponse(error: string, message?: string): ApiResponse {
  return {
    success: false,
    error,
    message
  }
}

// Handle API Errors
export function handleApiError(error: unknown): ApiResponse {
  console.error('API Error:', error)
  
  if (error instanceof Error) {
    return createErrorResponse(error.message)
  }
  
  return createErrorResponse('Internal server error')
}

// Authentication Middleware
export async function requireAuth(
  request: NextRequest,
  allowedRoles?: UserRole[]
): Promise<{ user: any; error?: NextResponse }> {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || !session.user) {
      return {
        user: null,
        error: NextResponse.json(
          createErrorResponse('Authentication required'),
          { status: 401 }
        )
      }
    }
    
    if (allowedRoles && !allowedRoles.includes(session.user.role)) {
      return {
        user: null,
        error: NextResponse.json(
          createErrorResponse('Insufficient permissions'),
          { status: 403 }
        )
      }
    }
    
    return { user: session.user }
  } catch (error) {
    return {
      user: null,
      error: NextResponse.json(
        handleApiError(error),
        { status: 500 }
      )
    }
  }
}

// Pagination Helper
export function getPaginationParams(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '10')))
  const skip = (page - 1) * limit
  
  return { page, limit, skip }
}

// Search and Filter Helper
export function getSearchParams(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search') || ''
  const sortBy = searchParams.get('sortBy') || 'createdAt'
  const sortOrder = searchParams.get('sortOrder') === 'asc' ? 'asc' : 'desc'
  
  return { search, sortBy, sortOrder }
}

// Validation Helper
export async function validateRequestBody<T>(
  request: NextRequest,
  schema?: any
): Promise<{ data: T; error?: NextResponse }> {
  try {
    const body = await request.json()
    
    if (schema) {
      const result = schema.safeParse(body)
      if (!result.success) {
        return {
          data: null as any,
          error: NextResponse.json(
            createErrorResponse('Validation failed', result.error.message),
            { status: 400 }
          )
        }
      }
      return { data: result.data }
    }
    
    return { data: body }
  } catch (error) {
    return {
      data: null as any,
      error: NextResponse.json(
        createErrorResponse('Invalid JSON body'),
        { status: 400 }
      )
    }
  }
}

// Rate Limiting Helper
const rateLimitMap = new Map()

export function rateLimit(
  identifier: string,
  maxRequests = 100,
  windowMs = 15 * 60 * 1000 // 15 minutes
): boolean {
  const now = Date.now()
  const windowStart = now - windowMs
  
  if (!rateLimitMap.has(identifier)) {
    rateLimitMap.set(identifier, [])
  }
  
  const requests = rateLimitMap.get(identifier)
  
  // Remove old requests outside the window
  const validRequests = requests.filter((time: number) => time > windowStart)
  
  if (validRequests.length >= maxRequests) {
    return false // Rate limit exceeded
  }
  
  validRequests.push(now)
  rateLimitMap.set(identifier, validRequests)
  
  return true // Request allowed
}

// CORS Helper
export function setCorsHeaders(response: NextResponse): NextResponse {
  response.headers.set('Access-Control-Allow-Origin', '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  return response
}

// Cache Helper
const cache = new Map()

export function getFromCache<T>(key: string): T | null {
  const item = cache.get(key)
  if (!item) return null
  
  if (Date.now() > item.expiry) {
    cache.delete(key)
    return null
  }
  
  return item.data
}

export function setCache<T>(key: string, data: T, ttlMs = 5 * 60 * 1000): void {
  cache.set(key, {
    data,
    expiry: Date.now() + ttlMs
  })
}

// File Upload Helper
export function validateFileUpload(
  file: File,
  maxSize = 10 * 1024 * 1024, // 10MB
  allowedTypes = ['image/jpeg', 'image/png', 'application/pdf']
): { valid: boolean; error?: string } {
  if (file.size > maxSize) {
    return {
      valid: false,
      error: `File size exceeds ${maxSize / 1024 / 1024}MB limit`
    }
  }
  
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: `File type ${file.type} not allowed`
    }
  }
  
  return { valid: true }
}

// Database Transaction Helper
export async function withTransaction<T>(
  callback: (tx: any) => Promise<T>
): Promise<T> {
  const { prisma } = await import('./prisma')
  return prisma.$transaction(callback)
}

// Audit Log Helper
export async function createAuditLog(
  userId: string,
  action: string,
  module: string,
  description: string,
  metadata?: any
) {
  const { prisma } = await import('./prisma')
  
  return prisma.auditLog.create({
    data: {
      userId,
      action,
      module,
      description,
      metadata,
      severity: 'LOW'
    }
  })
}

// Permission Check Helper
export function hasPermission(user: any, permission: string): boolean {
  // Admin has all permissions
  if (user.role === 'ADMIN') return true
  
  // Check role-specific permissions
  switch (user.role) {
    case 'FACULTY':
      return ['view_students', 'manage_grades', 'view_attendance', 'manage_assignments'].includes(permission)
    case 'STUDENT':
      return ['view_grades', 'view_attendance', 'submit_assignments', 'pay_fees'].includes(permission)
    case 'PARENT':
      return ['view_child_grades', 'view_child_attendance', 'pay_fees'].includes(permission)
    default:
      return false
  }
}

// Email Helper
export async function sendEmail(
  to: string,
  subject: string,
  html: string,
  attachments?: any[]
) {
  // Implementation would depend on email service (nodemailer, etc.)
  console.log(`Email sent to ${to}: ${subject}`)
}

// SMS Helper
export async function sendSMS(
  phone: string,
  message: string
) {
  // Implementation would depend on SMS service (Twilio, etc.)
  console.log(`SMS sent to ${phone}: ${message}`)
}

// Notification Helper
export async function sendNotification(
  userId: string,
  title: string,
  message: string,
  type: 'info' | 'success' | 'warning' | 'error' = 'info'
) {
  // Implementation would depend on notification service (Pusher, etc.)
  console.log(`Notification sent to ${userId}: ${title} - ${message}`)
}
