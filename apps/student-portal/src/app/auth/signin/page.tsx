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
import { GraduationCap, Eye, EyeOff, Mail, User, Lock } from 'lucide-react'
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
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <Card className="w-full max-w-md bg-white border border-gray-200 shadow-lg">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-2">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-600">Student Portal</CardTitle>
          <CardDescription className="text-gray-500">Sign in to access your student account</CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="identifier" className="text-gray-600 font-medium">
                {loginType === 'collegeId' ? 'College ID' : 'Email'}
              </Label>
              <div className="relative">
                {loginType === 'collegeId' ? (
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                ) : (
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                )}
                <Input
                  id="identifier"
                  type="text"
                  placeholder={loginType === 'collegeId' ? 'Enter your College ID' : 'Enter your email'}
                  className="pl-10 bg-white border-gray-200 text-gray-600 focus:border-blue-600 focus:ring-blue-600"
                  {...register('identifier')}
                />
              </div>
              {errors.identifier && (
                <p className="text-sm text-red-500">{errors.identifier.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-600 font-medium">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className="pl-10 pr-10 bg-white border-gray-200 text-gray-600 focus:border-blue-600 focus:ring-blue-600"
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
                <p className="text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setLoginType(loginType === 'collegeId' ? 'email' : 'collegeId')}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Use {loginType === 'collegeId' ? 'Email' : 'College ID'}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
