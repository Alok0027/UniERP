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
import { Users, Eye, EyeOff, Mail, User, BookOpen } from 'lucide-react'
import toast from 'react-hot-toast'

const signInSchema = z.object({
  identifier: z.string().min(1, 'Faculty ID or Email is required'),
  password: z.string().min(1, 'Password is required'),
})

type SignInFormData = z.infer<typeof signInSchema>

export default function FacultySignInPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loginType, setLoginType] = useState<'facultyId' | 'email'>('facultyId')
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
        email: loginType === 'email' ? data.identifier : `${data.identifier}@faculty.college.edu`,
        password: data.password,
        redirect: false,
      })

      if (result?.error) {
        toast.error('Invalid credentials. Please check your Faculty ID/Email and password.')
      } else {
        toast.success('Welcome to Faculty Portal!')
        const session = await getSession()
        
        if (session?.user?.role !== 'FACULTY') {
          toast.error('Access denied. This portal is for faculty only.')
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-2">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">Faculty Portal</CardTitle>
          <CardDescription>Sign in to access your faculty account</CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="identifier">
                {loginType === 'facultyId' ? 'Faculty ID' : 'Email'}
              </Label>
              <div className="relative">
                {loginType === 'facultyId' ? (
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                ) : (
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                )}
                <Input
                  id="identifier"
                  type="text"
                  placeholder={loginType === 'facultyId' ? 'Enter your Faculty ID' : 'Enter your email'}
                  className="pl-10"
                  {...register('identifier')}
                />
              </div>
              {errors.identifier && (
                <p className="text-sm text-destructive">{errors.identifier.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password.message}</p>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setLoginType(loginType === 'facultyId' ? 'email' : 'facultyId')}
                className="text-sm text-blue-600 hover:text-blue-800 underline"
              >
                Sign in with {loginType === 'facultyId' ? 'Email' : 'Faculty ID'} instead
              </button>
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <button className="text-sm text-blue-600 hover:text-blue-800 underline">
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
