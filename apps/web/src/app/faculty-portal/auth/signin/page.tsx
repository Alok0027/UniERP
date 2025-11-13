'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { UserCheck, Eye, EyeOff, User, Lock, ArrowLeft } from 'lucide-react'

export default function FacultySignInPage() {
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
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (username.trim() && password.trim()) {
        localStorage.setItem('auth', JSON.stringify({
          isAuthenticated: true,
          user: {
            username,
            portalType: 'faculty',
            name: 'Demo Faculty',
            role: 'faculty'
          }
        }))

        window.location.href = '/faculty-portal/dashboard'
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
    setUsername('faculty@college.edu')
    setPassword('faculty123')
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

        <div className="bg-white shadow-lg rounded-xl border border-gray-200">
          <div className="p-6 text-center border-b border-gray-200">
            <h2 className="text-xl font-semibold text-blue-600">Faculty Portal</h2>
            <p className="text-gray-600 text-sm">Teaching and academic management access</p>
          </div>
          <div className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-normal text-gray-700">Username</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Faculty ID (e.g., FAC001)"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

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

              {error && (
                <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => { setUsername('faculty'); setPassword('faculty123'); }}
                  className="text-sm text-gray-500 hover:text-gray-700 underline"
                >
                  Use Demo Credentials
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="font-semibold text-sm mb-2">Demo Credentials:</h3>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span>Username:</span>
              <span className="bg-gray-200 px-2 py-1 rounded">faculty</span>
            </div>
            <div className="flex justify-between">
              <span>Password:</span>
              <span className="bg-gray-200 px-2 py-1 rounded">faculty123</span>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">Access other portals:</p>
          <div className="flex justify-center space-x-2">
            <a href="/admin-portal/auth/signin" className="text-xs bg-white border px-3 py-2 rounded-lg text-blue-600 hover:bg-gray-50">
              Admin Portal
            </a>
            <a href="/student-portal/auth/signin" className="text-xs bg-white border px-3 py-2 rounded-lg text-blue-600 hover:bg-gray-50">
              Student Portal
            </a>
            <a href="/parent-portal/auth/signin" className="text-xs bg-white border px-3 py-2 rounded-lg text-blue-600 hover:bg-gray-50">
              Parent Portal
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
