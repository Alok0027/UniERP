import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { prisma } from './prisma'
import { UserRole } from '@prisma/client'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
        role: { label: 'Role', type: 'text' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required')
        }

        try {
          // Find user in database
          const user = await prisma.user.findUnique({
            where: { email: credentials.email },
            include: {
              student: true,
              faculty: true,
              parent: true,
              admin: true
            }
          })

          if (!user) {
            throw new Error('No user found with this email')
          }

          // Check if user is active
          if (user.status !== 'ACTIVE') {
            throw new Error('Account is not active')
          }

          // Verify password
          const isPasswordValid = await bcrypt.compare(credentials.password, user.password)
          if (!isPasswordValid) {
            // Increment login attempts
            await prisma.user.update({
              where: { id: user.id },
              data: { loginAttempts: { increment: 1 } }
            })
            throw new Error('Invalid password')
          }

          // Check if account is locked due to too many failed attempts
          if (user.loginAttempts >= 5) {
            await prisma.user.update({
              where: { id: user.id },
              data: { status: 'LOCKED' }
            })
            throw new Error('Account locked due to too many failed login attempts')
          }

          // Reset login attempts and update last login
          await prisma.user.update({
            where: { id: user.id },
            data: {
              loginAttempts: 0,
              lastLogin: new Date()
            }
          })

          // Create audit log
          await prisma.auditLog.create({
            data: {
              userId: user.id,
              action: 'LOGIN_SUCCESS',
              module: 'AUTHENTICATION',
              description: `User ${user.email} logged in successfully`,
              severity: 'LOW'
            }
          })

          // Return user data for session
          return {
            id: user.id,
            email: user.email,
            name: `${user.firstName} ${user.lastName}`,
            role: user.role,
            status: user.status,
            student: user.student,
            faculty: user.faculty,
            parent: user.parent,
            admin: user.admin
          }
        } catch (error) {
          console.error('Authentication error:', error)
          throw error
        }
      }
    })
  ],
  
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours
  },
  
  jwt: {
    maxAge: 24 * 60 * 60, // 24 hours
  },
  
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.status = user.status
        token.student = user.student
        token.faculty = user.faculty
        token.parent = user.parent
        token.admin = user.admin
      }
      return token
    },
    
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!
        session.user.role = token.role as UserRole
        session.user.status = token.status
        session.user.student = token.student
        session.user.faculty = token.faculty
        session.user.parent = token.parent
        session.user.admin = token.admin
      }
      return session
    },
    
    async redirect({ url, baseUrl }) {
      // Redirect to appropriate portal based on user role
      if (url.startsWith('/')) return `${baseUrl}${url}`
      else if (new URL(url).origin === baseUrl) return url
      return baseUrl
    }
  },
  
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error',
  },
  
  events: {
    async signIn({ user, account, profile }) {
      // Log successful sign in
      await prisma.auditLog.create({
        data: {
          userId: user.id,
          action: 'SIGN_IN',
          module: 'AUTHENTICATION',
          description: `User signed in via ${account?.provider || 'credentials'}`,
          severity: 'LOW'
        }
      })
    },
    
    async signOut({ session, token }) {
      // Log sign out
      if (token?.sub) {
        await prisma.auditLog.create({
          data: {
            userId: token.sub,
            action: 'SIGN_OUT',
            module: 'AUTHENTICATION',
            description: 'User signed out',
            severity: 'LOW'
          }
        })
      }
    }
  },
  
  debug: process.env.NODE_ENV === 'development',
}

// Helper function to hash passwords
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = parseInt(process.env.BCRYPT_ROUNDS || '12')
  return bcrypt.hash(password, saltRounds)
}

// Helper function to verify passwords
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// Helper function to get user by session
export async function getUserFromSession(session: any) {
  if (!session?.user?.id) return null
  
  return await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      student: true,
      faculty: true,
      parent: true,
      admin: true
    }
  })
}

// Helper function to check user permissions
export function hasPermission(user: any, permission: string): boolean {
  if (user.role === 'ADMIN') return true
  
  if (user.admin?.permissions?.includes(permission)) return true
  if (user.faculty && ['view_students', 'manage_grades'].includes(permission)) return true
  if (user.student && ['view_grades', 'view_attendance'].includes(permission)) return true
  if (user.parent && ['view_child_grades', 'pay_fees'].includes(permission)) return true
  
  return false
}

// Middleware helper for API routes
export function requireAuth(roles?: UserRole[]) {
  return async (req: any, res: any, next: any) => {
    try {
      const session = await getServerSession(req, res, authOptions)
      
      if (!session) {
        return res.status(401).json({ error: 'Authentication required' })
      }
      
      if (roles && !roles.includes(session.user.role)) {
        return res.status(403).json({ error: 'Insufficient permissions' })
      }
      
      req.user = session.user
      next()
    } catch (error) {
      return res.status(500).json({ error: 'Authentication error' })
    }
  }
}
