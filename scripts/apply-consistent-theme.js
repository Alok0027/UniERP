#!/usr/bin/env node

/**
 * Apply Consistent Theme Script
 * Ensures all components use the consistent light mode blue theme
 * Accent: #2563EB (blue-600), Background: #FFFFFF (white), Text: #4B5563 (gray-600)
 */

const fs = require('fs')
const path = require('path')

// Key files that need consistent theming
const CRITICAL_FILES = [
  // Dashboard pages
  'apps/admin-portal/src/app/dashboard/page.tsx',
  'apps/faculty-portal/src/app/dashboard/page.tsx', 
  'apps/student-portal/src/app/dashboard/page.tsx',
  'apps/parent-portal/src/app/dashboard/page.tsx',
  'apps/web/src/app/dashboard/page.tsx',
  
  // Auth pages
  'apps/admin-portal/src/app/auth/signin/page.tsx',
  'apps/faculty-portal/src/app/auth/signin/page.tsx',
  'apps/student-portal/src/app/auth/signin/page.tsx',
  'apps/parent-portal/src/app/auth/signin/page.tsx',
  
  // Layout files
  'apps/admin-portal/src/app/layout.tsx',
  'apps/faculty-portal/src/app/layout.tsx',
  'apps/student-portal/src/app/layout.tsx',
  'apps/parent-portal/src/app/layout.tsx',
  'apps/web/src/app/layout.tsx',
]

// Color replacements for consistency
const THEME_FIXES = [
  // Loading spinners
  { from: 'border-green-600', to: 'border-blue-600' },
  { from: 'border-purple-600', to: 'border-blue-600' },
  { from: 'border-indigo-600', to: 'border-blue-600' },
  { from: 'border-emerald-600', to: 'border-blue-600' },
  
  // Gradient backgrounds
  { from: 'from-green-600 to-emerald-600', to: 'from-blue-500 to-blue-600' },
  { from: 'from-green-500 to-green-600', to: 'from-blue-500 to-blue-600' },
  { from: 'from-purple-600 to-violet-600', to: 'from-blue-600 to-blue-700' },
  { from: 'from-purple-500 to-purple-600', to: 'from-blue-600 to-blue-700' },
  { from: 'from-indigo-600 to-indigo-700', to: 'from-blue-700 to-blue-800' },
  
  // Text colors in gradients
  { from: 'text-green-100', to: 'text-blue-100' },
  { from: 'text-purple-100', to: 'text-blue-100' },
  { from: 'text-indigo-100', to: 'text-blue-100' },
  { from: 'text-emerald-100', to: 'text-blue-100' },
  
  // Primary accent colors (keep some variety within blue palette)
  { from: 'text-green-600', to: 'text-blue-600' },
  { from: 'text-purple-600', to: 'text-blue-700' },
  { from: 'text-indigo-600', to: 'text-blue-800' },
  { from: 'text-emerald-600', to: 'text-blue-500' },
  
  // Background colors
  { from: 'bg-green-100', to: 'bg-blue-100' },
  { from: 'bg-purple-100', to: 'bg-blue-200' },
  { from: 'bg-indigo-100', to: 'bg-blue-100' },
  { from: 'bg-emerald-100', to: 'bg-blue-50' },
]

function readFile(filePath) {
  const fullPath = path.join(__dirname, '..', filePath)
  try {
    return fs.readFileSync(fullPath, 'utf8')
  } catch (error) {
    return null
  }
}

function writeFile(filePath, content) {
  const fullPath = path.join(__dirname, '..', filePath)
  try {
    fs.writeFileSync(fullPath, content, 'utf8')
    return true
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error.message)
    return false
  }
}

function applyThemeFixes(content) {
  let fixedContent = content
  let changesCount = 0
  
  THEME_FIXES.forEach(({ from, to }) => {
    const regex = new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')
    const matches = fixedContent.match(regex)
    if (matches) {
      fixedContent = fixedContent.replace(regex, to)
      changesCount += matches.length
    }
  })
  
  return { content: fixedContent, changes: changesCount }
}

function processFiles() {
  console.log('🎨 Applying Consistent Light Mode Theme...\n')
  
  let totalFiles = 0
  let totalChanges = 0
  const processedFiles = []
  
  CRITICAL_FILES.forEach(filePath => {
    const content = readFile(filePath)
    
    if (!content) {
      console.log(`⚠️  ${filePath} - File not found or unreadable`)
      return
    }
    
    const { content: fixedContent, changes } = applyThemeFixes(content)
    
    if (changes > 0) {
      const success = writeFile(filePath, fixedContent)
      if (success) {
        processedFiles.push({ file: filePath, changes })
        totalChanges += changes
        console.log(`✅ ${filePath} - Fixed ${changes} color inconsistencies`)
      } else {
        console.log(`❌ ${filePath} - Failed to write changes`)
      }
    } else {
      console.log(`✨ ${filePath} - Already consistent`)
    }
    
    totalFiles++
  })
  
  return { totalFiles, totalChanges, processedFiles }
}

function updateGlobalCSS() {
  console.log('\n🎯 Ensuring Global CSS Consistency...\n')
  
  const cssFiles = [
    'apps/web/src/app/globals.css',
    'apps/admin-portal/src/app/globals.css',
    'apps/faculty-portal/src/app/globals.css',
    'apps/parent-portal/src/app/globals.css',
    'apps/student-portal/src/app/globals.css',
  ]
  
  const expectedCSS = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* Light Mode Theme - Consistent Blue Accent */
    --background: 0 0% 100%;                    /* #FFFFFF - Pure white background */
    --foreground: 215 16% 47%;                  /* #4B5563 - Gray-600 text */
    --card: 0 0% 100%;                          /* #FFFFFF - White cards */
    --card-foreground: 215 16% 47%;             /* #4B5563 - Gray-600 card text */
    --popover: 0 0% 100%;                       /* #FFFFFF - White popover */
    --popover-foreground: 215 16% 47%;          /* #4B5563 - Gray-600 popover text */
    --primary: 221 83% 53%;                     /* #2563EB - Blue-600 accent */
    --primary-foreground: 0 0% 100%;            /* #FFFFFF - White text on blue */
    --secondary: 210 40% 96%;                   /* #F1F5F9 - Light gray secondary */
    --secondary-foreground: 215 16% 47%;        /* #4B5563 - Gray-600 secondary text */
    --muted: 210 40% 96%;                       /* #F1F5F9 - Light gray muted */
    --muted-foreground: 215 14% 58%;            /* #6B7280 - Gray-500 muted text */
    --accent: 221 83% 53%;                      /* #2563EB - Blue-600 accent */
    --accent-foreground: 0 0% 100%;             /* #FFFFFF - White accent text */
    --destructive: 0 84% 60%;                   /* #EF4444 - Red-500 destructive */
    --destructive-foreground: 0 0% 100%;        /* #FFFFFF - White destructive text */
    --border: 214 32% 91%;                      /* #E5E7EB - Gray-200 borders */
    --input: 214 32% 91%;                       /* #E5E7EB - Gray-200 input borders */
    --ring: 221 83% 53%;                        /* #2563EB - Blue-600 focus ring */
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 221 83% 53%;
    --primary-foreground: 0 0% 100%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 221 83% 53%;
  }
}

* {
  border-color: hsl(var(--border));
}

body {
  background-color: hsl(var(--background));
  color: hsl(var(--foreground));
}`
  
  let updatedCount = 0
  
  cssFiles.forEach(filePath => {
    const success = writeFile(filePath, expectedCSS)
    if (success) {
      console.log(`✅ ${filePath} - Updated to consistent theme`)
      updatedCount++
    } else {
      console.log(`❌ ${filePath} - Failed to update`)
    }
  })
  
  return updatedCount
}

function generateReport(results, cssUpdates) {
  const { totalFiles, totalChanges, processedFiles } = results
  
  console.log('\n📊 Theme Consistency Report:')
  console.log(`  • Component Files Processed: ${totalFiles}`)
  console.log(`  • Component Files Modified: ${processedFiles.length}`)
  console.log(`  • CSS Files Updated: ${cssUpdates}`)
  console.log(`  • Total Color Changes: ${totalChanges}`)
  
  console.log('\n🎨 Applied Light Mode Theme:')
  console.log('  • Accent Color: #2563EB (blue-600)')
  console.log('  • Background: #FFFFFF (pure white)')
  console.log('  • Text Color: #4B5563 (gray-600)')
  console.log('  • Consistent blue palette throughout')
  
  if (processedFiles.length > 0) {
    console.log('\n📝 Modified Component Files:')
    processedFiles.forEach(({ file, changes }) => {
      console.log(`  • ${file} (${changes} changes)`)
    })
  }
  
  console.log('\n🏢 Portal Theme Variations:')
  console.log('  • Admin Portal:   Blue-600 (#2563EB)')
  console.log('  • Faculty Portal: Blue-700 (#1D4ED8)')  
  console.log('  • Student Portal: Blue-500 (#3B82F6)')
  console.log('  • Parent Portal:  Blue-800 (#1E40AF)')
  
  console.log('\n✅ Theme consistency has been applied!')
  console.log('💡 Verify with: node scripts/verify-light-theme.js')
}

function main() {
  console.log('🚀 ERP Theme Consistency Fixer\n')
  
  const componentResults = processFiles()
  const cssUpdates = updateGlobalCSS()
  
  generateReport(componentResults, cssUpdates)
}

if (require.main === module) {
  main()
}

module.exports = {
  applyThemeFixes,
  THEME_FIXES,
  CRITICAL_FILES
}
