import { withAuth } from '@college-erp/auth'
import { UserRole } from '@college-erp/database'

export default withAuth({
  requiredRole: [UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.PRINCIPAL],
  redirectTo: '/auth/signin'
})

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - auth (authentication pages)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|auth).*)',
  ],
}
