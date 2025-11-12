#!/usr/bin/env node

/**
 * Color Consistency Fixer Script
 * Automatically fixes color inconsistencies to match the light mode blue theme
 * Accent: #2563EB (blue-600), Background: #FFFFFF (white), Text: #4B5563 (gray-600)
 */

const fs = require('fs')
const path = require('path')
const glob = require('glob')

// Color mappings to fix inconsistencies
const COLOR_REPLACEMENTS = {
  // Gradient backgrounds - convert to blue variants
  'from-green-600 to-emerald-600': 'from-blue-500 to-blue-600',
  'from-green-500 to-green-600': 'from-blue-500 to-blue-600', 
  'from-purple-600 to-violet-600': 'from-blue-600 to-blue-700',
  'from-purple-500 to-purple-600': 'from-blue-600 to-blue-700',
  'from-indigo-600 to-indigo-700': 'from-blue-700 to-blue-800',
  'from-emerald-600 to-green-600': 'from-blue-500 to-blue-600',
  
  // Loading spinners
  'border-green-600': 'border-blue-600',
  'border-purple-600': 'border-blue-600',
  'border-indigo-600': 'border-blue-600',
  'border-emerald-600': 'border-blue-600',
  
  // Text colors in gradients
  'text-green-100': 'text-blue-100',
  'text-purple-100': 'text-blue-100',
  'text-indigo-100': 'text-blue-100',
  'text-emerald-100': 'text-blue-100',
  
  // Icon and accent colors - keep some variety but use blue palette
  'text-green-600': 'text-blue-600',
  'text-purple-600': 'text-blue-700',
  'text-indigo-600': 'text-blue-800',
  'text-emerald-600': 'text-blue-500',
  
  // Background colors for status indicators
  'bg-green-100': 'bg-blue-100',
  'bg-purple-100': 'bg-blue-200',
  'bg-indigo-100': 'bg-blue-100',
  'bg-emerald-100': 'bg-blue-50',
  
  // Keep some semantic colors but ensure consistency
  'bg-green-50': 'bg-green-50',     // Keep success colors
  'bg-red-50': 'bg-red-50',         // Keep error colors  
  'bg-yellow-50': 'bg-yellow-50',   // Keep warning colors
}

// Portal-specific color schemes
const PORTAL_COLORS = {
  'admin-portal': {
    gradient: 'from-blue-600 to-blue-700',
    accent: 'blue-600',
    light: 'blue-100'
  },
  'faculty-portal': {
    gradient: 'from-blue-700 to-blue-800', 
    accent: 'blue-700',
    light: 'blue-200'
  },
  'student-portal': {
    gradient: 'from-blue-500 to-blue-600',
    accent: 'blue-500', 
    light: 'blue-50'
  },
  'parent-portal': {
    gradient: 'from-blue-800 to-blue-900',
    accent: 'blue-800',
    light: 'blue-300'
  }
}

function findFiles(pattern, options = {}) {
  return new Promise((resolve, reject) => {
    glob(pattern, options, (err, files) => {
      if (err) reject(err)
      else resolve(files)
    })
  })
}

function readFile(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8')
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error.message)
    return null
  }
}

function writeFile(filePath, content) {
  try {
    fs.writeFileSync(filePath, content, 'utf8')
    return true
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error.message)
    return false
  }
}

function getPortalFromPath(filePath) {
  if (filePath.includes('admin-portal')) return 'admin-portal'
  if (filePath.includes('faculty-portal')) return 'faculty-portal'
  if (filePath.includes('student-portal')) return 'student-portal'
  if (filePath.includes('parent-portal')) return 'parent-portal'
  return 'web'
}

function fixColorConsistency(content, filePath) {
  let fixedContent = content
  let changesCount = 0
  
  const portal = getPortalFromPath(filePath)
  
  // Apply general color replacements
  Object.entries(COLOR_REPLACEMENTS).forEach(([oldColor, newColor]) => {
    const regex = new RegExp(oldColor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')
    const matches = fixedContent.match(regex)
    if (matches) {
      fixedContent = fixedContent.replace(regex, newColor)
      changesCount += matches.length
    }
  })
  
  // Apply portal-specific fixes
  if (PORTAL_COLORS[portal]) {
    const portalConfig = PORTAL_COLORS[portal]
    
    // Fix main gradient backgrounds
    const gradientPatterns = [
      /from-\w+-\d+\s+to-\w+-\d+/g,
    ]
    
    gradientPatterns.forEach(pattern => {
      const matches = fixedContent.match(pattern)
      if (matches) {
        matches.forEach(match => {
          // Only replace if it's not already using the correct blue gradient
          if (!match.includes('blue')) {
            fixedContent = fixedContent.replace(match, portalConfig.gradient)
            changesCount++
          }
        })
      }
    })
  }
  
  return { content: fixedContent, changes: changesCount }
}

async function processFiles() {
  console.log('🎨 Starting Color Consistency Fix...\n')
  
  // Find all React/TypeScript files in apps
  const patterns = [
    'apps/*/src/**/*.{tsx,jsx,ts,js}',
    'packages/ui/src/**/*.{tsx,jsx,ts,js}',
  ]
  
  let totalFiles = 0
  let totalChanges = 0
  const processedFiles = []
  
  for (const pattern of patterns) {
    try {
      const files = await findFiles(pattern, { cwd: path.join(__dirname, '..') })
      
      for (const file of files) {
        const fullPath = path.join(__dirname, '..', file)
        const content = readFile(fullPath)
        
        if (!content) continue
        
        const { content: fixedContent, changes } = fixColorConsistency(content, file)
        
        if (changes > 0) {
          const success = writeFile(fullPath, fixedContent)
          if (success) {
            processedFiles.push({ file, changes })
            totalChanges += changes
            console.log(`✅ ${file} - Fixed ${changes} color inconsistencies`)
          } else {
            console.log(`❌ ${file} - Failed to write changes`)
          }
        }
        
        totalFiles++
      }
    } catch (error) {
      console.error(`Error processing pattern ${pattern}:`, error.message)
    }
  }
  
  return { totalFiles, totalChanges, processedFiles }
}

function generateReport(results) {
  const { totalFiles, totalChanges, processedFiles } = results
  
  console.log('\n📊 Color Consistency Fix Report:')
  console.log(`  • Files Scanned: ${totalFiles}`)
  console.log(`  • Files Modified: ${processedFiles.length}`)
  console.log(`  • Total Changes: ${totalChanges}`)
  
  if (processedFiles.length > 0) {
    console.log('\n📝 Modified Files:')
    processedFiles.forEach(({ file, changes }) => {
      console.log(`  • ${file} (${changes} changes)`)
    })
  }
  
  console.log('\n🎯 Applied Color Scheme:')
  console.log('  • Accent Color: #2563EB (blue-600)')
  console.log('  • Background: #FFFFFF (white)')
  console.log('  • Text Color: #4B5563 (gray-600)')
  
  console.log('\n🏢 Portal Color Variations:')
  Object.entries(PORTAL_COLORS).forEach(([portal, config]) => {
    console.log(`  • ${portal}: ${config.gradient} (${config.accent})`)
  })
  
  if (totalChanges > 0) {
    console.log('\n✅ Color consistency has been improved!')
    console.log('💡 Run the verification script to confirm: node scripts/verify-light-theme.js')
  } else {
    console.log('\n✨ No color inconsistencies found - theme is already consistent!')
  }
}

async function main() {
  try {
    const results = await processFiles()
    generateReport(results)
  } catch (error) {
    console.error('❌ Error during color consistency fix:', error.message)
    process.exit(1)
  }
}

if (require.main === module) {
  main()
}

module.exports = {
  fixColorConsistency,
  COLOR_REPLACEMENTS,
  PORTAL_COLORS
}
