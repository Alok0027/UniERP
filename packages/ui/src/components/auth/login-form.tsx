'use client'

import React, { useState } from 'react'
import { Eye, EyeOff, User, Lock, Building, GraduationCap, Users, UserCheck } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { cn } from '../../lib/utils'

interface LoginFormProps {
  portalType: 'admin' | 'faculty' | 'student' | 'parent'
  onLogin?: (credentials: { username: string; password: string; portalType: string }) => void
  className?: string
}

const portalConfig = {
  admin: {
    title: 'Admin Portal',
    description: 'Administrative access to the complete ERP system',
    icon: Building,
    color: 'bg-purple-600',
    textColor: 'text-purple-600',
    bgColor: 'bg-purple-50',
    placeholder: 'Admin ID (e.g., ADM001)',
    demoCredentials: { username: 'admin', password: 'admin123' }
  },
  faculty: {
    title: 'Faculty Portal',
    description: 'Teaching staff access for academic management',
    icon: UserCheck,
    color: 'bg-blue-600',
    textColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    placeholder: 'Faculty ID (e.g., FAC001)',
    demoCredentials: { username: 'faculty', password: 'faculty123' }
  },
  student: {
    title: 'Student Portal',
    description: 'Student access for academic and personal information',
    icon: GraduationCap,
    color: 'bg-green-600',
    textColor: 'text-green-600',
    bgColor: 'bg-green-50',
    placeholder: 'Student ID (e.g., STU001)',
    demoCredentials: { username: 'student', password: 'student123' }
  },
  parent: {
    title: 'Parent Portal',
    description: 'Parent access to monitor student progress',
    icon: Users,
    color: 'bg-orange-600',
    textColor: 'text-orange-600',
    bgColor: 'bg-orange-50',
    placeholder: 'Parent ID (e.g., PAR001)',
    demoCredentials: { username: 'parent', password: 'parent123' }
  }
}

export function LoginForm({ portalType, onLogin, className }: LoginFormProps) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const config = portalConfig[portalType]
  const Icon = config.icon

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Demo authentication - accept demo credentials or any non-empty values
      if ((username === config.demoCredentials.username && password === config.demoCredentials.password) ||
          (username.trim() && password.trim())) {
        
        // Store auth info in localStorage for demo
        localStorage.setItem('auth', JSON.stringify({
          isAuthenticated: true,
          user: {
            username,
            portalType,
            name: `Demo ${portalType.charAt(0).toUpperCase() + portalType.slice(1)}`,
            role: portalType
          }
        }))

        if (onLogin) {
          onLogin({ username, password, portalType })
        }

        // Redirect to appropriate dashboard
        const dashboardUrl = `/${portalType === 'admin' ? 'admin-portal' : 
                              portalType === 'faculty' ? 'faculty-portal' :
                              portalType === 'student' ? 'student-portal' : 'parent-portal'}/dashboard`
        
        window.location.href = dashboardUrl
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
    setUsername(config.demoCredentials.username)
    setPassword(config.demoCredentials.password)
  }

  return (
    <div className={cn("min-h-screen flex items-center justify-center p-4", config.bgColor, className)}>
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className={cn("inline-flex items-center justify-center w-16 h-16 rounded-full mb-4", config.color)}>
            <Icon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-medium text-gray-900">UniERP</h1>
          <p className="text-gray-600 mt-1">Educational Management System</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className={cn("text-xl", config.textColor)}>
              {config.title}
            </CardTitle>
            <CardDescription>
              {config.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Username Field */}
              <div className="space-y-2">
                <label className="text-sm font-normal text-gray-700">
                  Username
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder={config.placeholder}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="text-sm font-normal text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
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
              <Button
                type="submit"
                className={cn("w-full", config.color)}
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>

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
          </CardContent>
        </Card>

        {/* Demo Info */}
        <Card className="bg-gray-50">
          <CardContent className="p-4">
            <h3 className="font-semibold text-sm mb-2">Demo Credentials:</h3>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Username:</span>
                <Badge variant="outline">{config.demoCredentials.username}</Badge>
              </div>
              <div className="flex justify-between">
                <span>Password:</span>
                <Badge variant="outline">{config.demoCredentials.password}</Badge>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Or enter any non-empty credentials for demo access
            </p>
          </CardContent>
        </Card>

        {/* Portal Links */}
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">Access other portals:</p>
          <div className="flex justify-center space-x-2">
            {Object.entries(portalConfig).map(([key, portal]) => {
              if (key === portalType) return null
              const PortalIcon = portal.icon
              return (
                <a
                  key={key}
                  href={`/${key === 'admin' ? 'admin-portal' : 
                          key === 'faculty' ? 'faculty-portal' :
                          key === 'student' ? 'student-portal' : 'parent-portal'}/auth/signin`}
                  className={cn(
                    "inline-flex items-center px-3 py-2 rounded-lg text-xs font-normal transition-colors",
                    "bg-white border hover:bg-gray-50",
                    portal.textColor
                  )}
                >
                  <PortalIcon className="w-3 h-3 mr-1" />
                  {portal.title}
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
