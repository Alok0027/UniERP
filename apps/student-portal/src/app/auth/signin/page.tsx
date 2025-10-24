'use client'

import { useState } from 'react'
import { signIn, getSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@college-erp/ui'
import { Input } from '@college-erp/ui'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { Label } from '@college-erp/ui'
import { GraduationCap, Eye, EyeOff, Mail, User } from 'lucide-react'
import toast from 'react-hot-toast'

const signInSchema = z.object({
  identifier: z.string().min(1, 'College ID or Email is required'),
  password: z.string().min(1, 'Password is required'),
})

type SignInFormData = z.infer<typeof signInSchema>

export default function StudentSignInPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loginType, setLoginType] = useState<'collegeId' | 'email'>('collegeId')
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  })

  const onSubmit = async (data: SignInFormData) => {
    setIsLoading(true)
    
    try {
      const result = await signIn('credentials', {
        email: loginType === 'email' ? data.identifier : `${data.identifier}@student.college.edu`,
        password: data.password,
        redirect: false,
      })

      if (result?.error) {
        toast.error('Invalid credentials. Please check your College ID/Email and password.')
      } else {
        toast.success('Welcome to Student Portal!')
        const session = await getSession()
        
        if (session?.user?.role !== 'STUDENT') {
          toast.error('Access denied. This portal is for students only.')
          return
        }
        
        router.push('/dashboard')
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <Card className="w-full max-w-md">
          </div>
          <h1 className="text-3xl font-bold text-gray-900">UniERP</h1>
          <p className="text-gray-600 mt-1">Educational Management System</p>
        </div>

        <div className="bg-white shadow-lg rounded-lg">
          <div className="p-6 text-center border-b">
            <h2 className="text-xl font-semibold text-green-600">Student Portal</h2>
            <p className="text-gray-600 text-sm">Student services and academic resources</p>
          </div>
          <div className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Username</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Student ID (e.g., STU001)"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => { setUsername('student'); setPassword('student123'); }}
                  className="text-sm text-gray-500 hover:text-gray-700 underline"
                >
                  Use Demo Credentials
                </button>
              </div>
            </form>
          </div>
        </div>

          <div className="mt-4 text-center">
            <button className="text-sm text-green-600 hover:text-green-800 underline">
              Forgot Password?
            </button>
          </div>

          <div className="mt-6 pt-4 border-t text-center">
            <p className="text-xs text-muted-foreground">
              Having trouble? Contact IT Support: support@college.edu
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
