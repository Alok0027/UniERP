'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Building, Eye, EyeOff, User, Lock, ArrowLeft, GraduationCap } from 'lucide-react'

export default function AdminSignInPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Demo authentication - accept any non-empty credentials
      if (username.trim() && password.trim()) {
        // Store auth info in localStorage for demo
        localStorage.setItem('auth', JSON.stringify({
          isAuthenticated: true,
          user: {
            username,
            portalType: 'admin',
            name: 'Demo Admin',
            role: 'admin'
          }
        }))

        // Redirect to dashboard
        window.location.href = '/admin-portal/dashboard'
      } else {
        setError('Invalid credentials. Please try again.')
      }
    } catch (err) {
      setError('Login failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const fillDemoCredentials = () => {
    setUsername('admin@college.edu')
    setPassword('admin123')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      {/* Back Button */}
      <Link 
        href="/login" 
        className="absolute top-6 left-6 flex items-center text-gray-600 hover:text-blue-600 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Portal Selection
      </Link>

      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center mb-4">
            <Image
              src="/logo.jpeg"
              alt="UniERP Logo"
              width={64}
              height={64}
              className="rounded-lg"
              style={{
                width: '64px',
                height: '64px',
                objectFit: 'contain'
              }}
              priority
            />
          </div>
          <h1 className="text-3xl font-medium text-gray-900">
            College ERP System
          </h1>
          <p className="text-gray-600 mt-1">Sign in to access your account</p>
        </div>

        {/* Login Card */}
        <div className="bg-white shadow-lg rounded-xl border border-gray-200">
          <div className="p-6 text-center border-b border-gray-200">
            <h2 className="text-xl font-semibold text-blue-600">Admin Portal</h2>
            <p className="text-gray-600 text-sm">Administrative access to the complete ERP system</p>
          </div>
          <div className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-sm font-normal text-gray-700">Email</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Enter your email"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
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
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <h3 className="font-semibold text-sm mb-3 text-blue-800">Demo Credentials:</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-blue-700">Admin:</span>
              <span className="bg-white px-3 py-1 rounded border text-blue-800 font-mono">admin@college.edu / admin123</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-700">Student:</span>
              <span className="bg-white px-3 py-1 rounded border text-blue-800 font-mono">student@college.edu / student123</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-700">Faculty:</span>
              <span className="bg-white px-3 py-1 rounded border text-blue-800 font-mono">faculty@college.edu / faculty123</span>
            </div>
          </div>
        </div>

        {/* Portal Links */}
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">Access other portals:</p>
          <div className="flex justify-center space-x-2">
            <a href="/faculty-portal/auth/signin" className="text-xs bg-white border px-3 py-2 rounded-lg text-blue-600 hover:bg-gray-50">
              Faculty Portal
            </a>
            <a href="/student-portal/auth/signin" className="text-xs bg-white border px-3 py-2 rounded-lg text-green-600 hover:bg-gray-50">
              Student Portal
            </a>
            <a href="/parent-portal/auth/signin" className="text-xs bg-white border px-3 py-2 rounded-lg text-orange-600 hover:bg-gray-50">
              Parent Portal
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
