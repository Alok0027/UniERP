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
import { Shield, Eye, EyeOff, Mail, User, Settings } from 'lucide-react'
import toast from 'react-hot-toast'

const signInSchema = z.object({
  identifier: z.string().min(1, 'Admin ID or Email is required'),
  password: z.string().min(1, 'Password is required'),
})

type SignInFormData = z.infer<typeof signInSchema>

export default function AdminSignInPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loginType, setLoginType] = useState<'adminId' | 'email'>('adminId')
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
        email: loginType === 'email' ? data.identifier : data.identifier.includes('@') ? data.identifier : 'admin@college.edu',
        password: data.password,
        redirect: false,
      })

      if (result?.error) {
        toast.error('Invalid credentials. Please check your Admin ID/Email and password.')
      } else {
        toast.success('Welcome to Admin Portal!')
        const session = await getSession()
        
        if (!session?.user?.role || !['ADMIN', 'SUPER_ADMIN', 'PRINCIPAL'].includes(session.user.role)) {
          toast.error('Access denied. This portal is for administrators only.')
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-violet-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="flex items-center justify-center w-12 h-12 bg-purple-600 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-purple-800">Admin Portal</CardTitle>
          <CardDescription>
            Administrative access to College ERP System
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex mb-4 bg-gray-100 rounded-lg p-1">
            <button
              type="button"
              onClick={() => setLoginType('adminId')}
              className={`flex-1 flex items-center justify-center py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                loginType === 'adminId'
                  ? 'bg-white text-purple-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <User className="w-4 h-4 mr-2" />
              Admin ID
            </button>
            <button
              type="button"
              onClick={() => setLoginType('email')}
              className={`flex-1 flex items-center justify-center py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                loginType === 'email'
                  ? 'bg-white text-purple-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Mail className="w-4 h-4 mr-2" />
              Email
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="identifier">
                {loginType === 'adminId' ? 'Admin ID' : 'Email Address'}
              </Label>
              <Input
                id="identifier"
                type={loginType === 'email' ? 'email' : 'text'}
                placeholder={
                  loginType === 'adminId' 
                    ? 'Enter your Admin ID' 
                    : 'Enter your admin email'
                }
                {...register('identifier')}
                className={errors.identifier ? 'border-red-500' : ''}
              />
              {errors.identifier && (
                <p className="text-sm text-red-500">{errors.identifier.message}</p>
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
                  className={errors.password ? 'border-red-500' : ''}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
              {errors.password && (
                <p className="text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">
              Demo Admin Credentials
            </p>
            <div className="text-xs text-purple-600">
              <p><strong>Super Admin:</strong> admin@college.edu / admin123</p>
            </div>
          </div>

          <div className="mt-4 text-center">
            <button className="text-sm text-purple-600 hover:text-purple-800 underline">
              Forgot Password?
            </button>
          </div>

          <div className="mt-6 pt-4 border-t text-center">
            <p className="text-xs text-muted-foreground">
              Secure administrative access • Contact IT for support
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
