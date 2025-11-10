/**
 * Light Mode Theme System for ERP
 * 
 * This module provides a comprehensive light mode theme system with:
 * - Consistent color palette (Blue accent #2563EB, White background #FFFFFF, Gray text #4B5563)
 * - Portal-specific theme variations
 * - TypeScript support with full type safety
 * - React components and hooks
 * - Utility functions for easy theme access
 * - CSS variables and Tailwind integration
 */

// Core theme configuration
export { 
  lightModeTheme as default,
  lightModeTheme,
  generateCSSVariables,
  tailwindThemeExtension,
  getPortalThemeClass,
  themeUtils
} from './config'

// React components and hooks
export {
  ThemeProvider,
  useTheme,
  usePortalTheme,
  useThemeColors,
  useUIColors
} from '../components/ThemeProvider'

// Utility functions
export {
  colors,
  ui,
  generateClasses,
  validateTheme,
  contrast,
  portal,
  components
} from '../utils/theme-utils'

// Import for internal use
import { validateTheme } from '../utils/theme-utils'
import { generateCSSVariables } from './config'

// Type definitions
export type {
  PortalType,
  ColorShade
} from '../utils/theme-utils'

// Example component
export { LightModeExample } from '../examples/LightModeExample'

// Theme constants for easy access
export const THEME_COLORS = {
  // Core colors
  PRIMARY: '#2563EB',      // Blue-600 - Main accent
  BACKGROUND: '#FFFFFF',   // Pure white background
  TEXT: '#4B5563',        // Gray-600 - Main text
  
  // Portal accents
  ADMIN: '#2563EB',       // Blue-600
  FACULTY: '#1D4ED8',     // Blue-700
  STUDENT: '#3B82F6',     // Blue-500
  PARENT: '#1E40AF',      // Blue-800
  
  // UI elements
  SURFACE: '#F9FAFB',     // Gray-50 - Card backgrounds
  BORDER: '#E5E7EB',      // Gray-200 - Borders
  TEXT_SECONDARY: '#6B7280', // Gray-500 - Secondary text
  TEXT_MUTED: '#9CA3AF',  // Gray-400 - Muted text
  
  // Status colors
  SUCCESS: '#22C55E',     // Green-500
  WARNING: '#F59E0B',     // Yellow-500
  ERROR: '#EF4444',       // Red-500
  INFO: '#3B82F6',        // Blue-500
} as const

// CSS class names for common use cases
export const THEME_CLASSES = {
  // Background classes
  BG_PRIMARY: 'bg-primary-600',
  BG_SURFACE: 'bg-neutral-50',
  BG_WHITE: 'bg-white',
  
  // Text classes
  TEXT_PRIMARY: 'text-neutral-600',
  TEXT_SECONDARY: 'text-neutral-500',
  TEXT_MUTED: 'text-neutral-400',
  TEXT_INVERSE: 'text-white',
  
  // Border classes
  BORDER_DEFAULT: 'border-neutral-200',
  BORDER_LIGHT: 'border-neutral-100',
  
  // Portal theme classes
  ADMIN_THEME: 'admin-theme',
  FACULTY_THEME: 'faculty-theme',
  STUDENT_THEME: 'student-theme',
  PARENT_THEME: 'parent-theme',
} as const

// Quick setup function for new components
export const setupLightModeTheme = () => {
  // Validate theme
  const isValid = validateTheme()
  if (!isValid) {
    console.error('Light mode theme validation failed')
    return false
  }
  
  // Apply CSS variables to document
  const style = document.createElement('style')
  style.textContent = generateCSSVariables()
  document.head.appendChild(style)
  
  // Add light mode class to body
  document.body.classList.add('light')
  
  console.log('✅ Light mode theme initialized successfully')
  return true
}

// Theme usage examples and documentation
export const USAGE_EXAMPLES = {
  // Basic color usage
  colors: `
    import { colors } from '@college-erp/ui/theme'
    
    // Primary colors
    const primaryColor = colors.primary() // #2563EB
    const lightBlue = colors.primary(100) // #DBEAFE
    
    // Neutral colors
    const textColor = colors.neutral() // #4B5563
    const backgroundColor = colors.neutral('white') // #FFFFFF
    
    // Portal colors
    const adminAccent = colors.portal('admin').accent // #2563EB
  `,
  
  // React component usage
  component: `
    import { ThemeProvider, usePortalTheme } from '@college-erp/ui/theme'
    
    function MyComponent() {
      const theme = usePortalTheme('admin')
      
      return (
        <div style={{ backgroundColor: theme.accent }}>
          Admin Portal Content
        </div>
      )
    }
    
    function App() {
      return (
        <ThemeProvider defaultPortal="admin">
          <MyComponent />
        </ThemeProvider>
      )
    }
  `,
  
  // CSS variables usage
  css: `
    .my-component {
      background-color: var(--color-background);
      color: var(--color-text-primary);
      border: 1px solid var(--color-border);
    }
    
    .portal-button {
      background-color: var(--portal-accent);
      color: var(--color-text-inverse);
    }
  `,
  
  // Tailwind classes
  tailwind: `
    <div className="bg-white text-neutral-600 border border-neutral-200">
      <button className="bg-primary-600 text-white px-4 py-2 rounded">
        Primary Button
      </button>
    </div>
  `
}

// Export everything for convenience
export * from './config'
export * from '../components/ThemeProvider'
export * from '../utils/theme-utils'
