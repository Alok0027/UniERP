'use client'

import React from 'react'
import { ThemeProvider, usePortalTheme, useThemeColors } from '../components/ThemeProvider'
import { colors, ui, components } from '../utils/theme-utils'

// Example Portal Header Component
function PortalHeader({ title, portalType }: { 
  title: string
  portalType: 'admin' | 'faculty' | 'student' | 'parent'
}) {
  const portalTheme = usePortalTheme(portalType)
  
  return (
    <header 
      className="p-6 border-b"
      style={{
        backgroundColor: ui.background,
        borderColor: ui.border,
        color: ui.text.primary
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: portalTheme.accent }}
          >
            <span className="text-white font-medium">
              {portalType.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h1 className="text-xl font-medium" style={{ color: ui.text.primary }}>
              {title}
            </h1>
            <p className="text-sm" style={{ color: ui.text.secondary }}>
              {portalType.charAt(0).toUpperCase() + portalType.slice(1)} Portal
            </p>
          </div>
        </div>
        <button 
          style={components.button.portal(portalType)}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.9'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1'
          }}
        >
          Settings
        </button>
      </div>
    </header>
  )
}

// Example Card Component
function StatsCard({ 
  title, 
  value, 
  change, 
  icon,
  status = 'neutral'
}: {
  title: string
  value: string
  change: string
  icon: React.ReactNode
  status?: 'success' | 'warning' | 'error' | 'neutral'
}) {
  const getStatusColor = () => {
    switch (status) {
      case 'success': return colors.success()
      case 'warning': return colors.warning()
      case 'error': return colors.error()
      default: return colors.primary()
    }
  }

  return (
    <div style={components.card()}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm" style={{ color: ui.text.secondary }}>
            {title}
          </p>
          <p className="text-2xl font-medium mt-1" style={{ color: ui.text.primary }}>
            {value}
          </p>
          <p className="text-sm mt-2" style={{ color: getStatusColor() }}>
            {change}
          </p>
        </div>
        <div 
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ 
            backgroundColor: colors.primary(100),
            color: colors.primary()
          }}
        >
          {icon}
        </div>
      </div>
    </div>
  )
}

// Example Form Component
function LoginForm() {
  return (
    <div style={components.card()}>
      <h2 className="text-lg font-medium mb-4" style={{ color: ui.text.primary }}>
        Sign In
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: ui.text.primary }}>
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            style={components.input()}
            onFocus={(e) => {
              e.target.style.borderColor = colors.primary()
              e.target.style.boxShadow = `0 0 0 3px ${colors.primary(100)}`
            }}
            onBlur={(e) => {
              e.target.style.borderColor = ui.border
              e.target.style.boxShadow = 'none'
            }}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: ui.text.primary }}>
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            style={components.input()}
            onFocus={(e) => {
              e.target.style.borderColor = colors.primary()
              e.target.style.boxShadow = `0 0 0 3px ${colors.primary(100)}`
            }}
            onBlur={(e) => {
              e.target.style.borderColor = ui.border
              e.target.style.boxShadow = 'none'
            }}
          />
        </div>
        <div className="flex space-x-3">
          <button style={components.button.primary()}>
            Sign In
          </button>
          <button style={components.button.secondary()}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

// Example Status Badges
function StatusBadges() {
  const badgeStyle = (bgColor: string, textColor: string) => ({
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: '500',
    backgroundColor: bgColor,
    color: textColor,
    display: 'inline-block',
    margin: '0.25rem'
  })

  return (
    <div style={components.card()}>
      <h3 className="text-lg font-medium mb-4" style={{ color: ui.text.primary }}>
        Status Indicators
      </h3>
      <div>
        <span style={badgeStyle(colors.success(50), colors.success())}>
          Active
        </span>
        <span style={badgeStyle(colors.warning(50), colors.warning())}>
          Pending
        </span>
        <span style={badgeStyle(colors.error(50), colors.error())}>
          Inactive
        </span>
        <span style={badgeStyle(colors.info(50), colors.info())}>
          Info
        </span>
      </div>
    </div>
  )
}

// Main Example Component
export function LightModeExample() {
  return (
    <ThemeProvider defaultPortal="admin">
      <div style={{ backgroundColor: colors.neutral(50), minHeight: '100vh' }}>
        <PortalHeader title="ERP Dashboard" portalType="admin" />
        
        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="Total Students"
                value="2,547"
                change="+12% from last month"
                status="success"
                icon={<span>👥</span>}
              />
              <StatsCard
                title="Active Courses"
                value="28"
                change="+2 new courses"
                status="success"
                icon={<span>📚</span>}
              />
              <StatsCard
                title="Pending Fees"
                value="₹1.2L"
                change="5 students pending"
                status="warning"
                icon={<span>💰</span>}
              />
              <StatsCard
                title="System Status"
                value="Online"
                change="99.9% uptime"
                status="success"
                icon={<span>🟢</span>}
              />
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <LoginForm />
              <StatusBadges />
            </div>

            {/* Portal Variations */}
            <div className="mt-8">
              <h2 className="text-xl font-medium mb-4" style={{ color: ui.text.primary }}>
                Portal Themes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {(['admin', 'faculty', 'student', 'parent'] as const).map((portal) => (
                  <div key={portal} style={components.card()}>
                    <div className="text-center">
                      <div 
                        className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center"
                        style={{ backgroundColor: colors.portal(portal).accent }}
                      >
                        <span className="text-white text-xl font-medium">
                          {portal.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <h3 className="font-medium" style={{ color: ui.text.primary }}>
                        {portal.charAt(0).toUpperCase() + portal.slice(1)} Portal
                      </h3>
                      <p className="text-sm mt-1" style={{ color: ui.text.secondary }}>
                        Accent: {colors.portal(portal).accent}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </ThemeProvider>
  )
}

export default LightModeExample
