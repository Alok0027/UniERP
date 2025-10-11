import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { UserRole, ModuleType } from '@college-erp/database'
import { canAccessModule } from './utils'

export interface AuthMiddlewareOptions {
  requiredRole?: UserRole[]
  requiredModule?: ModuleType
  redirectTo?: string
}

export const withAuth = (options: AuthMiddlewareOptions = {}) => {
  return async (request: NextRequest) => {
    const token = await getToken({ 
      req: request, 
      secret: process.env.NEXTAUTH_SECRET 
    })

    const { pathname } = request.nextUrl

    // Allow access to auth pages
    if (pathname.startsWith('/auth/')) {
      if (token) {
        // Redirect authenticated users away from auth pages
        return NextResponse.redirect(new URL('/dashboard', request.url))
      }
      return NextResponse.next()
    }

    // Require authentication for all other pages
    if (!token) {
      const signInUrl = new URL('/auth/signin', request.url)
      signInUrl.searchParams.set('callbackUrl', request.url)
      return NextResponse.redirect(signInUrl)
    }

    const userRole = token.role as UserRole

    // Check role requirements
    if (options.requiredRole && !options.requiredRole.includes(userRole)) {
      return NextResponse.redirect(
        new URL(options.redirectTo || '/unauthorized', request.url)
      )
    }

    // Check module access requirements
    if (options.requiredModule && !canAccessModule(userRole, options.requiredModule)) {
      return NextResponse.redirect(
        new URL(options.redirectTo || '/unauthorized', request.url)
      )
    }

    return NextResponse.next()
  }
}

export const requireAuth = withAuth()

export const requireAdmin = withAuth({
  requiredRole: [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.PRINCIPAL]
})

export const requireFaculty = withAuth({
  requiredRole: [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.PRINCIPAL, UserRole.HOD, UserRole.FACULTY]
})

export const requireStudent = withAuth({
  requiredRole: [UserRole.STUDENT]
})

export const requireParent = withAuth({
  requiredRole: [UserRole.PARENT]
})
