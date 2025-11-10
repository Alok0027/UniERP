// Light Mode Theme - Clean & Professional
// Accent: #2563EB (blue-600), Background: #FFFFFF (white), Text: #4B5563 (gray-600)

export const theme = {
  colors: {
    // Primary Colors - Blue Accent Theme
    primary: {
      50: '#eff6ff',   // Very light blue
      100: '#dbeafe',  // Light blue
      200: '#bfdbfe',  // Medium light blue
      300: '#93c5fd',  // Medium blue
      400: '#60a5fa',  // Medium dark blue
      500: '#3b82f6',  // Standard blue
      600: '#2563eb',  // Main accent blue ⭐
      700: '#1d4ed8',  // Dark blue
      800: '#1e40af',  // Darker blue
      900: '#1e3a8a',  // Very dark blue
    },
    
    // Neutral Colors - Light Mode Optimized
    neutral: {
      0: '#ffffff',    // Pure white background ⭐
      50: '#f9fafb',   // Surface color
      100: '#f3f4f6',  // Very light gray
      200: '#e5e7eb',  // Border color
      300: '#d1d5db',  // Light border
      400: '#9ca3af',  // Medium gray
      500: '#6b7280',  // Light text
      600: '#4b5563',  // Main text color ⭐
      700: '#374151',  // Dark text
      800: '#1f2937',  // Very dark text
      900: '#111827',  // Near black
      950: '#030712',  // Pure black
    },
    
    // Status Colors
    success: {
      50: '#f0fdf4',
      500: '#22c55e',
      600: '#16a34a',
    },
    
    warning: {
      50: '#fffbeb',
      500: '#f59e0b',
      600: '#d97706',
    },
    
    error: {
      50: '#fef2f2',
      500: '#ef4444',
      600: '#dc2626',
    },
    
    info: {
      50: '#eff6ff',
      500: '#3b82f6',
      600: '#2563eb',
    }
  },
  
  // Portal-specific accent colors (while maintaining the main theme)
  portals: {
    admin: {
      accent: '#2563eb', // Blue 600
      light: '#dbeafe', // Blue 100
    },
    faculty: {
      accent: '#1d4ed8', // Blue 700
      light: '#bfdbfe', // Blue 200
    },
    student: {
      accent: '#3b82f6', // Blue 500
      light: '#eff6ff', // Blue 50
    },
    parent: {
      accent: '#1e40af', // Blue 800
      light: '#93c5fd', // Blue 300
    }
  },
  
  // Common UI Elements - Light Mode Optimized
  ui: {
    background: '#ffffff',     // Pure white background ⭐
    surface: '#f9fafb',       // Light gray surface
    border: '#e5e7eb',        // Gray-200 borders
    text: {
      primary: '#4b5563',     // Gray-600 main text ⭐
      secondary: '#6b7280',   // Gray-500 secondary text
      muted: '#9ca3af',       // Gray-400 muted text
    },
    button: {
      primary: '#2563eb',     // Blue-600 primary button ⭐
      primaryHover: '#1d4ed8', // Blue-700 hover
      secondary: '#f3f4f6',   // Light gray secondary
      secondaryHover: '#e5e7eb', // Gray-200 hover
    }
  }
}

// CSS Variables for easy usage
export const cssVariables = `
  :root {
    --color-primary: ${theme.colors.primary[600]};
    --color-primary-light: ${theme.colors.primary[100]};
    --color-background: ${theme.ui.background};
    --color-surface: ${theme.ui.surface};
    --color-border: ${theme.ui.border};
    --color-text-primary: ${theme.ui.text.primary};
    --color-text-secondary: ${theme.ui.text.secondary};
    --color-text-muted: ${theme.ui.text.muted};
  }
`

export default theme
