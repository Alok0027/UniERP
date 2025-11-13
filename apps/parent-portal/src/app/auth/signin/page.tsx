'use client'

import { useState } from 'react'
import { signIn, getSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Heart, Eye, EyeOff, User, Lock } from 'lucide-react'

export default function ParentSignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError('Invalid credentials. Please try again.')
      } else {
        // Check if user has parent role
        const session = await getSession()
        if (session?.user?.role === 'PARENT') {
          router.push('/dashboard')
        } else {
          setError('Access denied. This portal is for parents only.')
        }
      }
    } catch (err) {
      setError('Login failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const fillDemoCredentials = () => {
    setEmail('parent@demo.com')
    setPassword('parent123')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50 p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 bg-orange-600">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-medium text-gray-900">UniERP</h1>
          <p className="text-gray-600 mt-1">Educational Management System</p>
        </div>

        {/* Login Card */}
        <div className="bg-white shadow-lg rounded-lg">
          <div className="p-6 text-center border-b">
            <h2 className="text-xl font-semibold text-orange-700">Parent Portal</h2>
            <p className="text-gray-600 text-sm">Stay connected with your child's academic journey</p>
          </div>
          <div className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-sm font-normal text-gray-700">Email</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    placeholder="parent@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="text-sm font-normal text-gray-700">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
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

              {/* Error Message */}
              {error && (
                <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">
                  {error}
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                className="w-full bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </button>

              {/* Demo Credentials */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="text-sm text-gray-500 hover:text-gray-700 underline"
                >
                  Use Demo Credentials
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Demo Info */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="font-semibold text-sm mb-2">Demo Credentials:</h3>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span>Email:</span>
              <span className="bg-gray-200 px-2 py-1 rounded">parent@demo.com</span>
            </div>
            <div className="flex justify-between">
              <span>Password:</span>
              <span className="bg-gray-200 px-2 py-1 rounded">parent123</span>
            </div>
          </div>
        </div>

        {/* Portal Links */}
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">Access other portals:</p>
          <div className="flex justify-center space-x-2">
            <a href="/admin-portal/auth/signin" className="text-xs bg-white border px-3 py-2 rounded-lg text-purple-600 hover:bg-gray-50">
              Admin Portal
            </a>
            <a href="/faculty-portal/auth/signin" className="text-xs bg-white border px-3 py-2 rounded-lg text-blue-600 hover:bg-gray-50">
              Faculty Portal
            </a>
            <a href="/student-portal/auth/signin" className="text-xs bg-white border px-3 py-2 rounded-lg text-green-600 hover:bg-gray-50">
              Student Portal
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
