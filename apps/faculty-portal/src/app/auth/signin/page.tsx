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

export default function FacultySignInPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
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
