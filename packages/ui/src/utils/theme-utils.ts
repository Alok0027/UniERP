/**
 * Theme Utility Functions for Light Mode ERP System
 * Provides easy access to theme colors and utilities
 */

import { lightModeTheme } from '../theme/config'

export type PortalType = keyof typeof lightModeTheme.portals
export type ColorShade = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900

// Color Utilities
export const colors = {
  // Primary colors
  primary: (shade: ColorShade = 600) => lightModeTheme.colors.primary[shade],
  
  // Neutral colors
  neutral: (shade: ColorShade | 'white' = 600) => {
    if (shade === 'white') return lightModeTheme.colors.neutral.white
    return lightModeTheme.colors.neutral[shade as ColorShade]
  },
  
  // Status colors
  success: (shade: 50 | 500 | 600 = 500) => lightModeTheme.colors.success[shade],
  warning: (shade: 50 | 500 | 600 = 500) => lightModeTheme.colors.warning[shade],
  error: (shade: 50 | 500 | 600 = 500) => lightModeTheme.colors.error[shade],
  info: (shade: 50 | 500 | 600 = 500) => lightModeTheme.colors.info[shade],
  
  // Portal-specific colors
  portal: (type: PortalType) => ({
    accent: lightModeTheme.portals[type].accent,
    light: lightModeTheme.portals[type].light,
  })
}

// UI Utilities
export const ui = {
  background: lightModeTheme.ui.background,
  surface: lightModeTheme.ui.surface,
  border: lightModeTheme.ui.border,
  borderLight: lightModeTheme.ui.borderLight,
  shadow: lightModeTheme.ui.shadow,
  
  text: {
    primary: lightModeTheme.ui.text.primary,
    secondary: lightModeTheme.ui.text.secondary,
    muted: lightModeTheme.ui.text.muted,
    inverse: lightModeTheme.ui.text.inverse,
  },
  
  button: {
    primary: lightModeTheme.ui.button.primary,
    primaryHover: lightModeTheme.ui.button.primaryHover,
    secondary: lightModeTheme.ui.button.secondary,
    secondaryHover: lightModeTheme.ui.button.secondaryHover,
  }
}

// CSS Class Generators
export const generateClasses = {
  // Background classes
  bg: {
    primary: (shade: ColorShade = 600) => `bg-primary-${shade}`,
    neutral: (shade: ColorShade | 'white' = 100) => 
      shade === 'white' ? 'bg-white' : `bg-neutral-${shade}`,
    surface: () => 'bg-neutral-50',
    portal: (type: PortalType) => `bg-${type}-accent`,
  },
  
  // Text classes
  text: {
    primary: (shade: ColorShade = 600) => `text-primary-${shade}`,
    neutral: (shade: ColorShade = 600) => `text-neutral-${shade}`,
    portal: (type: PortalType) => `text-${type}-accent`,
    status: (status: 'success' | 'warning' | 'error' | 'info') => `text-${status}-500`,
  },
  
  // Border classes
  border: {
    default: () => 'border-neutral-200',
    light: () => 'border-neutral-100',
    primary: (shade: ColorShade = 600) => `border-primary-${shade}`,
    portal: (type: PortalType) => `border-${type}-accent`,
  }
}

// Theme Validation
export const validateTheme = () => {
  const requiredColors = ['primary', 'background', 'text']
  const missingColors = requiredColors.filter(color => !lightModeTheme[color as keyof typeof lightModeTheme])
  
  if (missingColors.length > 0) {
    console.warn('Missing required theme colors:', missingColors)
    return false
  }
  
  return true
}

// Color Contrast Utilities
export const contrast = {
  // Get appropriate text color for background
  getTextColor: (backgroundColor: string) => {
    // Simple implementation - in production, use proper contrast calculation
    const lightBackgrounds: string[] = [
      lightModeTheme.ui.background,
      lightModeTheme.ui.surface,
      lightModeTheme.colors.neutral.white,
      lightModeTheme.colors.neutral[50],
      lightModeTheme.colors.neutral[100]
    ]
    
    return lightBackgrounds.includes(backgroundColor) 
      ? lightModeTheme.ui.text.primary 
      : lightModeTheme.ui.text.inverse
  },
  
  // Check if color combination has good contrast
  hasGoodContrast: (foreground: string, background: string) => {
    // Simplified check - in production, calculate actual contrast ratio
    if (background === lightModeTheme.ui.background) {
      return foreground === lightModeTheme.ui.text.primary || 
             foreground === lightModeTheme.ui.text.secondary
    }
    return true
  }
}

// Portal Theme Utilities
export const portal = {
  // Get all portal theme data
  getTheme: (type: PortalType) => lightModeTheme.portals[type],
  
  // Get portal CSS class name
  getClassName: (type: PortalType) => lightModeTheme.portals[type].name,
  
  // Generate portal-specific CSS variables
  getCSSVariables: (type: PortalType) => `
    --portal-accent: ${lightModeTheme.portals[type].accent};
    --portal-light: ${lightModeTheme.portals[type].light};
  `,
  
  // Apply portal theme to element
  applyTheme: (element: HTMLElement, type: PortalType) => {
    element.classList.add(lightModeTheme.portals[type].name)
    element.style.setProperty('--portal-accent', lightModeTheme.portals[type].accent)
    element.style.setProperty('--portal-light', lightModeTheme.portals[type].light)
  }
}

// Component Style Generators
export const components = {
  // Button styles
  button: {
    primary: () => ({
      backgroundColor: ui.button.primary,
      color: ui.text.inverse,
      border: 'none',
      padding: '0.5rem 1rem',
      borderRadius: '0.375rem',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background-color 0.2s ease',
    }),
    
    secondary: () => ({
      backgroundColor: ui.button.secondary,
      color: ui.text.primary,
      border: `1px solid ${ui.border}`,
      padding: '0.5rem 1rem',
      borderRadius: '0.375rem',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background-color 0.2s ease',
    }),
    
    portal: (type: PortalType) => ({
      backgroundColor: lightModeTheme.portals[type].accent,
      color: ui.text.inverse,
      border: 'none',
      padding: '0.5rem 1rem',
      borderRadius: '0.375rem',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background-color 0.2s ease',
    })
  },
  
  // Card styles
  card: () => ({
    backgroundColor: ui.background,
    border: `1px solid ${ui.border}`,
    borderRadius: '0.5rem',
    boxShadow: `0 1px 3px ${ui.shadow}`,
    padding: '1.5rem',
  }),
  
  // Input styles
  input: () => ({
    backgroundColor: ui.background,
    border: `1px solid ${ui.border}`,
    borderRadius: '0.375rem',
    padding: '0.5rem 0.75rem',
    color: ui.text.primary,
    fontSize: '0.875rem',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  })
}

// Export everything for easy access
export default {
  colors,
  ui,
  generateClasses,
  validateTheme,
  contrast,
  portal,
  components,
  theme: lightModeTheme
}
