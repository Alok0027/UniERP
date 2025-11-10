#!/usr/bin/env node

/**
 * Light Mode Theme Verification Script
 * Verifies that all portals have consistent light mode theming
 */

const fs = require('fs')
const path = require('path')

// Expected light mode colors
const LIGHT_MODE_COLORS = {
  accent: '#2563EB',      // Blue-600 - Main accent
  background: '#FFFFFF',   // Pure white background
  text: '#4B5563',        // Gray-600 - Main text
  surface: '#F9FAFB',     // Gray-50 - Card backgrounds
  border: '#E5E7EB',      // Gray-200 - Borders
}

// Portal-specific accent variations
const PORTAL_ACCENTS = {
  admin: '#2563EB',       // Blue-600
  faculty: '#1D4ED8',     // Blue-700
  student: '#3B82F6',     // Blue-500
  parent: '#1E40AF',      // Blue-800
}

// Files to check
const FILES_TO_CHECK = {
  css: [
    'apps/web/src/app/globals.css',
    'apps/admin-portal/src/app/globals.css',
    'apps/faculty-portal/src/app/globals.css',
    'apps/parent-portal/src/app/globals.css',
    'apps/student-portal/src/app/globals.css',
  ],
  tailwind: [
    'apps/web/tailwind.config.js',
    'apps/admin-portal/tailwind.config.js',
    'apps/faculty-portal/tailwind.config.js',
    'apps/parent-portal/tailwind.config.js',
    'apps/student-portal/tailwind.config.js',
  ],
  theme: [
    'apps/web/src/styles/theme.ts',
    'packages/ui/src/theme/config.ts',
  ]
}

function readFile(filePath) {
  const fullPath = path.join(__dirname, '..', filePath)
  try {
    return fs.readFileSync(fullPath, 'utf8')
  } catch (error) {
    return null
  }
}

function checkCSSFiles() {
  console.log('🎨 Checking CSS Variables in globals.css files...\n')
  
  let allGood = true
  
  FILES_TO_CHECK.css.forEach(file => {
    const content = readFile(file)
    if (!content) {
      console.log(`❌ ${file} - File not found`)
      allGood = false
      return
    }
    
    const checks = {
      hasLightModeComment: content.includes('Light Mode Theme'),
      hasBackgroundWhite: content.includes('--background: 0 0% 100%') || content.includes('#FFFFFF'),
      hasTextGray: content.includes('--foreground: 215 16% 47%') || content.includes('#4B5563'),
      hasPrimaryBlue: content.includes('--primary: 221 83% 53%') || content.includes('#2563EB'),
      hasBorderGray: content.includes('--border: 214 32% 91%') || content.includes('#E5E7EB'),
    }
    
    const passed = Object.values(checks).filter(Boolean).length
    const total = Object.keys(checks).length
    
    if (passed === total) {
      console.log(`✅ ${file} - All light mode colors present (${passed}/${total})`)
    } else {
      console.log(`⚠️  ${file} - Some colors missing (${passed}/${total})`)
      Object.entries(checks).forEach(([check, result]) => {
        if (!result) {
          console.log(`   - Missing: ${check}`)
        }
      })
      allGood = false
    }
  })
  
  return allGood
}

function checkTailwindConfigs() {
  console.log('\n🎯 Checking Tailwind Configurations...\n')
  
  let allGood = true
  
  FILES_TO_CHECK.tailwind.forEach(file => {
    const content = readFile(file)
    if (!content) {
      console.log(`❌ ${file} - File not found`)
      allGood = false
      return
    }
    
    const checks = {
      hasPrimaryColors: content.includes('#2563eb') || content.includes('hsl(var(--primary))'),
      hasBlueShades: content.includes('#eff6ff') && content.includes('#1e3a8a'),
      hasCSS_Variables: content.includes('hsl(var(--') || content.includes('var(--'),
      hasExtendedColors: content.includes('extend') && content.includes('colors'),
    }
    
    const passed = Object.values(checks).filter(Boolean).length
    const total = Object.keys(checks).length
    
    if (passed >= 3) {
      console.log(`✅ ${file} - Light mode config present (${passed}/${total})`)
    } else {
      console.log(`⚠️  ${file} - Config needs attention (${passed}/${total})`)
      allGood = false
    }
  })
  
  return allGood
}

function checkThemeFiles() {
  console.log('\n📋 Checking Theme Configuration Files...\n')
  
  let allGood = true
  
  FILES_TO_CHECK.theme.forEach(file => {
    const content = readFile(file)
    if (!content) {
      console.log(`❌ ${file} - File not found`)
      allGood = false
      return
    }
    
    const checks = {
      hasLightModeColors: content.includes('#2563EB') && content.includes('#FFFFFF') && content.includes('#4B5563'),
      hasPortalVariations: content.includes('admin') && content.includes('faculty') && content.includes('student'),
      hasColorPalette: content.includes('primary') && content.includes('neutral'),
      hasUIColors: content.includes('background') && content.includes('text'),
    }
    
    const passed = Object.values(checks).filter(Boolean).length
    const total = Object.keys(checks).length
    
    if (passed >= 3) {
      console.log(`✅ ${file} - Theme configuration complete (${passed}/${total})`)
    } else {
      console.log(`⚠️  ${file} - Theme needs attention (${passed}/${total})`)
      allGood = false
    }
  })
  
  return allGood
}

function showColorSummary() {
  console.log('\n🎨 Light Mode Color Scheme Summary:\n')
  
  console.log('📌 Core Colors:')
  Object.entries(LIGHT_MODE_COLORS).forEach(([name, color]) => {
    console.log(`  • ${name.padEnd(12)}: ${color}`)
  })
  
  console.log('\n🏢 Portal Accent Variations:')
  Object.entries(PORTAL_ACCENTS).forEach(([portal, color]) => {
    console.log(`  • ${portal.padEnd(8)} Portal: ${color}`)
  })
  
  console.log('\n✨ Key Features:')
  console.log('  • Pure white backgrounds (#FFFFFF)')
  console.log('  • High contrast gray text (#4B5563)')
  console.log('  • Blue accent theme (#2563EB)')
  console.log('  • Consistent across all portals')
  console.log('  • CSS variables for easy maintenance')
  console.log('  • Tailwind integration')
}

function showRecommendations() {
  console.log('\n💡 Usage Recommendations:\n')
  
  console.log('1. CSS Variables:')
  console.log('   background-color: var(--color-background);')
  console.log('   color: var(--color-text-primary);')
  console.log('   border: 1px solid var(--color-border);\n')
  
  console.log('2. Tailwind Classes:')
  console.log('   <div className="bg-white text-gray-600 border border-gray-200">')
  console.log('   <button className="bg-blue-600 text-white hover:bg-blue-700">\n')
  
  console.log('3. Portal-Specific Styling:')
  console.log('   Admin:   bg-blue-600   (#2563EB)')
  console.log('   Faculty: bg-blue-700   (#1D4ED8)')
  console.log('   Student: bg-blue-500   (#3B82F6)')
  console.log('   Parent:  bg-blue-800   (#1E40AF)')
}

function main() {
  console.log('🚀 Light Mode Theme Verification\n')
  console.log('Checking consistency across all ERP portals...\n')
  
  const results = [
    checkCSSFiles(),
    checkTailwindConfigs(),
    checkThemeFiles()
  ]
  
  const allPassed = results.every(result => result)
  
  console.log('\n📊 Verification Summary:')
  console.log(`  • CSS Variables: ${results[0] ? '✅ Pass' : '❌ Fail'}`)
  console.log(`  • Tailwind Configs: ${results[1] ? '✅ Pass' : '❌ Fail'}`)
  console.log(`  • Theme Files: ${results[2] ? '✅ Pass' : '❌ Fail'}`)
  console.log(`  • Overall Status: ${allPassed ? '✅ All Good!' : '⚠️  Needs Attention'}`)
  
  showColorSummary()
  
  if (allPassed) {
    console.log('\n🎉 Light Mode Theme is consistently implemented across all portals!')
    showRecommendations()
  } else {
    console.log('\n🔧 Some files need attention. Please review the issues above.')
  }
  
  console.log('\n📖 For detailed documentation, see: LIGHT_MODE_THEME.md')
}

if (require.main === module) {
  main()
}

module.exports = {
  checkCSSFiles,
  checkTailwindConfigs,
  checkThemeFiles,
  LIGHT_MODE_COLORS,
  PORTAL_ACCENTS
}
