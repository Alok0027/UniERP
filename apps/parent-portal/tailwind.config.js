/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          50: '#eff6ff',   // Light blue
          100: '#dbeafe',  // Light blue
          200: '#bfdbfe',  // Medium light blue
          300: '#93c5fd',  // Medium blue
          400: '#60a5fa',  // Medium dark blue
          500: '#3b82f6',  // Standard blue
          600: '#2563eb',  // Main accent blue
          700: '#1d4ed8',  // Dark blue
          800: '#1e40af',  // Darker blue - Parent accent ⭐
          900: '#1e3a8a',  // Very dark blue
        },
      },
    },
  },
  plugins: [],
}
