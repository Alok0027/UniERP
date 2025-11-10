/**
 * Light Mode Theme Configuration for ERP System
 * Accent: #2563EB (blue-600), Background: #FFFFFF (white), Text: #4B5563 (gray-600)
 */

export const lightModeTheme = {
  // Core Colors
  primary: '#2563EB',      // Blue-600 - Main accent color
  background: '#FFFFFF',   // Pure white background  
  text: '#4B5563',        // Gray-600 - Main text color
  
  // Primary Color Palette
  colors: {
    primary: {
      50: '#EFF6FF',   // Very light blue
      100: '#DBEAFE',  // Light blue
      200: '#BFDBFE',  // Medium light blue
      300: '#93C5FD',  // Medium blue
      400: '#60A5FA',  // Medium dark blue
      500: '#3B82F6',  // Standard blue
      600: '#2563EB',  // Main accent blue ⭐
      700: '#1D4ED8',  // Dark blue
      800: '#1E40AF',  // Darker blue
      900: '#1E3A8A',  // Very dark blue
    },
    
    // Neutral Colors
    neutral: {
      white: '#FFFFFF',    // Pure white
      50: '#F9FAFB',      // Surface color
      100: '#F3F4F6',     // Very light gray
      200: '#E5E7EB',     // Border color
      300: '#D1D5DB',     // Light border
      400: '#9CA3AF',     // Medium gray
      500: '#6B7280',     // Light text
      600: '#4B5563',     // Main text color ⭐
      700: '#374151',     // Dark text
      800: '#1F2937',     // Very dark text
      900: '#111827',     // Near black
    },
    
    // Status Colors
    success: {
      50: '#F0FDF4',
      500: '#22C55E',
      600: '#16A34A',
    },
    warning: {
      50: '#FFFBEB',
      500: '#F59E0B',
      600: '#D97706',
    },
    error: {
      50: '#FEF2F2',
      500: '#EF4444',
      600: '#DC2626',
    },
    info: {
      50: '#EFF6FF',
      500: '#3B82F6',
      600: '#2563EB',
    }
  },
  
  // UI Components
  ui: {
    background: '#FFFFFF',     // Pure white background ⭐
    surface: '#F9FAFB',       // Light gray surface
    border: '#E5E7EB',        // Gray-200 borders
    borderLight: '#F3F4F6',   // Gray-100 light borders
    shadow: 'rgba(0, 0, 0, 0.1)', // Subtle shadows
    
    text: {
      primary: '#4B5563',     // Gray-600 main text ⭐
      secondary: '#6B7280',   // Gray-500 secondary text
      muted: '#9CA3AF',       // Gray-400 muted text
      inverse: '#FFFFFF',     // White text on dark backgrounds
    },
    
    button: {
      primary: '#2563EB',         // Blue-600 primary button ⭐
      primaryHover: '#1D4ED8',    // Blue-700 hover
      secondary: '#F3F4F6',       // Light gray secondary
      secondaryHover: '#E5E7EB',  // Gray-200 hover
    },
    
    focus: {
      ring: '#2563EB',           // Focus ring color
      ringOpacity: 0.5,          // Focus ring opacity
    }
  },
  
  // Portal-specific Themes
  portals: {
    admin: {
      accent: '#2563EB',         // Blue-600
      light: '#DBEAFE',          // Blue-100
      name: 'admin-theme'
    },
    faculty: {
      accent: '#1D4ED8',         // Blue-700
      light: '#BFDBFE',          // Blue-200
      name: 'faculty-theme'
    },
    student: {
      accent: '#3B82F6',         // Blue-500
      light: '#EFF6FF',          // Blue-50
      name: 'student-theme'
    },
    parent: {
      accent: '#1E40AF',         // Blue-800
      light: '#93C5FD',          // Blue-300
      name: 'parent-theme'
    }
  }
} as const

// CSS Variables Generator
export const generateCSSVariables = (theme = lightModeTheme) => `
:root {
  /* Core Colors */
  --color-primary: ${theme.primary};
  --color-background: ${theme.background};
  --color-text: ${theme.text};
  
  /* Primary Palette */
  --color-primary-50: ${theme.colors.primary[50]};
  --color-primary-100: ${theme.colors.primary[100]};
  --color-primary-200: ${theme.colors.primary[200]};
  --color-primary-300: ${theme.colors.primary[300]};
  --color-primary-400: ${theme.colors.primary[400]};
  --color-primary-500: ${theme.colors.primary[500]};
  --color-primary-600: ${theme.colors.primary[600]};
  --color-primary-700: ${theme.colors.primary[700]};
  --color-primary-800: ${theme.colors.primary[800]};
  --color-primary-900: ${theme.colors.primary[900]};
  
  /* Neutral Palette */
  --color-white: ${theme.colors.neutral.white};
  --color-gray-50: ${theme.colors.neutral[50]};
  --color-gray-100: ${theme.colors.neutral[100]};
  --color-gray-200: ${theme.colors.neutral[200]};
  --color-gray-300: ${theme.colors.neutral[300]};
  --color-gray-400: ${theme.colors.neutral[400]};
  --color-gray-500: ${theme.colors.neutral[500]};
  --color-gray-600: ${theme.colors.neutral[600]};
  --color-gray-700: ${theme.colors.neutral[700]};
  --color-gray-800: ${theme.colors.neutral[800]};
  --color-gray-900: ${theme.colors.neutral[900]};
  
  /* UI Colors */
  --color-surface: ${theme.ui.surface};
  --color-border: ${theme.ui.border};
  --color-border-light: ${theme.ui.borderLight};
  --color-text-primary: ${theme.ui.text.primary};
  --color-text-secondary: ${theme.ui.text.secondary};
  --color-text-muted: ${theme.ui.text.muted};
  --color-text-inverse: ${theme.ui.text.inverse};
  
  /* Button Colors */
  --color-button-primary: ${theme.ui.button.primary};
  --color-button-primary-hover: ${theme.ui.button.primaryHover};
  --color-button-secondary: ${theme.ui.button.secondary};
  --color-button-secondary-hover: ${theme.ui.button.secondaryHover};
  
  /* Status Colors */
  --color-success: ${theme.colors.success[500]};
  --color-success-light: ${theme.colors.success[50]};
  --color-warning: ${theme.colors.warning[500]};
  --color-warning-light: ${theme.colors.warning[50]};
  --color-error: ${theme.colors.error[500]};
  --color-error-light: ${theme.colors.error[50]};
  --color-info: ${theme.colors.info[500]};
  --color-info-light: ${theme.colors.info[50]};
  
  /* Focus */
  --color-focus-ring: ${theme.ui.focus.ring};
  --color-focus-ring-opacity: ${theme.ui.focus.ringOpacity};
}
`

// Tailwind Config Extension
export const tailwindThemeExtension = {
  colors: {
    primary: {
      50: lightModeTheme.colors.primary[50],
      100: lightModeTheme.colors.primary[100],
      200: lightModeTheme.colors.primary[200],
      300: lightModeTheme.colors.primary[300],
      400: lightModeTheme.colors.primary[400],
      500: lightModeTheme.colors.primary[500],
      600: lightModeTheme.colors.primary[600],
      700: lightModeTheme.colors.primary[700],
      800: lightModeTheme.colors.primary[800],
      900: lightModeTheme.colors.primary[900],
    },
    neutral: {
      white: lightModeTheme.colors.neutral.white,
      50: lightModeTheme.colors.neutral[50],
      100: lightModeTheme.colors.neutral[100],
      200: lightModeTheme.colors.neutral[200],
      300: lightModeTheme.colors.neutral[300],
      400: lightModeTheme.colors.neutral[400],
      500: lightModeTheme.colors.neutral[500],
      600: lightModeTheme.colors.neutral[600],
      700: lightModeTheme.colors.neutral[700],
      800: lightModeTheme.colors.neutral[800],
      900: lightModeTheme.colors.neutral[900],
    },
    success: lightModeTheme.colors.success,
    warning: lightModeTheme.colors.warning,
    error: lightModeTheme.colors.error,
    info: lightModeTheme.colors.info,
  }
}

// Portal Theme Classes
export const getPortalThemeClass = (portal: keyof typeof lightModeTheme.portals) => {
  return lightModeTheme.portals[portal].name
}

// Theme Utilities
export const themeUtils = {
  // Get portal accent color
  getPortalAccent: (portal: keyof typeof lightModeTheme.portals) => 
    lightModeTheme.portals[portal].accent,
    
  // Get portal light color
  getPortalLight: (portal: keyof typeof lightModeTheme.portals) => 
    lightModeTheme.portals[portal].light,
    
  // Generate portal-specific CSS variables
  generatePortalVariables: (portal: keyof typeof lightModeTheme.portals) => `
    --portal-accent: ${lightModeTheme.portals[portal].accent};
    --portal-light: ${lightModeTheme.portals[portal].light};
  `,
  
  // Check if color is light or dark (for contrast)
  isLightColor: (color: string) => {
    // Simple light/dark detection based on common light colors
    const lightColors = ['#FFFFFF', '#F9FAFB', '#F3F4F6', '#EFF6FF', '#DBEAFE']
    return lightColors.includes(color.toUpperCase())
  }
}

export default lightModeTheme
