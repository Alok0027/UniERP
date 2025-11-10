'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { lightModeTheme, generateCSSVariables, getPortalThemeClass } from '../theme/config'

interface ThemeContextType {
  theme: typeof lightModeTheme
  portal: keyof typeof lightModeTheme.portals | undefined
  setPortal: (portal: keyof typeof lightModeTheme.portals) => void
  isDarkMode: boolean
  toggleDarkMode: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

interface ThemeProviderProps {
  children: React.ReactNode
  defaultPortal?: keyof typeof lightModeTheme.portals
  enableDarkMode?: boolean
}

export function ThemeProvider({ 
  children, 
  defaultPortal,
  enableDarkMode = false 
}: ThemeProviderProps) {
  const [portal, setPortal] = useState<keyof typeof lightModeTheme.portals | undefined>(defaultPortal)
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Apply CSS variables when theme changes
  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = generateCSSVariables(lightModeTheme)
    document.head.appendChild(style)

    return () => {
      document.head.removeChild(style)
    }
  }, [])

  // Apply portal-specific theme class
  useEffect(() => {
    if (portal) {
      const themeClass = getPortalThemeClass(portal)
      document.body.classList.add(themeClass)
      
      return () => {
        document.body.classList.remove(themeClass)
      }
    }
  }, [portal])

  // Apply light/dark mode class
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark')
      document.body.classList.remove('light')
    } else {
      document.body.classList.add('light')
      document.body.classList.remove('dark')
    }
  }, [isDarkMode])

  const toggleDarkMode = () => {
    if (enableDarkMode) {
      setIsDarkMode(!isDarkMode)
    }
  }

  const value: ThemeContextType = {
    theme: lightModeTheme,
    portal,
    setPortal,
    isDarkMode,
    toggleDarkMode
  }

  return (
    <ThemeContext.Provider value={value}>
      <div className={`theme-provider ${portal ? getPortalThemeClass(portal) : ''} ${isDarkMode ? 'dark' : 'light'}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

// Portal-specific theme hooks
export function usePortalTheme(portalType: keyof typeof lightModeTheme.portals) {
  const { theme, setPortal } = useTheme()
  
  useEffect(() => {
    setPortal(portalType)
  }, [portalType, setPortal])

  return {
    accent: theme.portals[portalType].accent,
    light: theme.portals[portalType].light,
    themeClass: getPortalThemeClass(portalType)
  }
}

// Theme utility hooks
export function useThemeColors() {
  const { theme } = useTheme()
  return theme.colors
}

export function useUIColors() {
  const { theme } = useTheme()
  return theme.ui
}
