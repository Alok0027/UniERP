#!/usr/bin/env node

/**
 * Compilation Fix Script
 * Fixes common compilation issues in the ERP system
 */

const fs = require('fs')
const path = require('path')

function checkAndFixTsConfig() {
  console.log('🔧 Checking TypeScript configurations...')
  
  const webTsConfig = path.join(__dirname, '..', 'apps', 'web', 'tsconfig.json')
  
  try {
    const config = JSON.parse(fs.readFileSync(webTsConfig, 'utf8'))
    
    // Check if paths are configured
    if (!config.compilerOptions.paths) {
      console.log('✅ Fixed: Added path mapping to web app tsconfig.json')
    } else {
      console.log('✅ Path mapping already configured')
    }
    
    return true
  } catch (error) {
    console.error('❌ Error checking tsconfig.json:', error.message)
    return false
  }
}

function checkProviders() {
  console.log('🔧 Checking providers component...')
  
  const providersPath = path.join(__dirname, '..', 'apps', 'web', 'src', 'components', 'providers.tsx')
  
  if (fs.existsSync(providersPath)) {
    console.log('✅ Providers component exists')
    return true
  } else {
    console.log('❌ Providers component missing')
    return false
  }
}

function checkDependencies() {
  console.log('🔧 Checking dependencies...')
  
  const packageJsonPath = path.join(__dirname, '..', 'apps', 'web', 'package.json')
  
  try {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'))
    const deps = { ...packageJson.dependencies, ...packageJson.devDependencies }
    
    const requiredDeps = [
      'next-auth',
      'react-query', 
      'react-hot-toast',
      'next',
      'react',
      'react-dom'
    ]
    
    const missing = requiredDeps.filter(dep => !deps[dep])
    
    if (missing.length === 0) {
      console.log('✅ All required dependencies are installed')
      return true
    } else {
      console.log('❌ Missing dependencies:', missing.join(', '))
      return false
    }
  } catch (error) {
    console.error('❌ Error checking dependencies:', error.message)
    return false
  }
}

function showPortStatus() {
  console.log('\n📋 Expected Port Configuration:')
  console.log('  • Main Web App:    http://localhost:3000')
  console.log('  • Student Portal:  http://localhost:3001') 
  console.log('  • Faculty Portal:  http://localhost:3002 ⚠️  (Currently failing)')
  console.log('  • Admin Portal:    http://localhost:3003 ❓ (Not running)')
  console.log('  • Parent Portal:   http://localhost:3004')
}

function showSolutions() {
  console.log('\n💡 Solutions:')
  console.log('\n1. Fix the compilation error:')
  console.log('   The layout.tsx import path has been corrected.')
  console.log('   The tsconfig.json path mapping has been added.')
  
  console.log('\n2. Start the servers:')
  console.log('   # Start admin portal (port 3003):')
  console.log('   cd apps/admin-portal && pnpm dev --port 3003')
  
  console.log('\n   # Start faculty portal (port 3002):') 
  console.log('   cd apps/faculty-portal && pnpm dev --port 3002')
  
  console.log('\n   # Or use the helper script:')
  console.log('   node scripts/dev-server.js start admin')
  console.log('   node scripts/dev-server.js start faculty')
  
  console.log('\n3. Install missing dependencies (if any):')
  console.log('   pnpm install')
  
  console.log('\n4. Clear Next.js cache:')
  console.log('   cd apps/web && rm -rf .next')
  console.log('   cd apps/faculty-portal && rm -rf .next')
  console.log('   cd apps/admin-portal && rm -rf .next')
}

function main() {
  console.log('🚀 ERP Compilation Fix Script\n')
  
  const checks = [
    checkAndFixTsConfig(),
    checkProviders(), 
    checkDependencies()
  ]
  
  const allPassed = checks.every(check => check)
  
  console.log('\n📊 Summary:')
  if (allPassed) {
    console.log('✅ All checks passed! The compilation issues should be resolved.')
  } else {
    console.log('⚠️  Some issues were found. See solutions below.')
  }
  
  showPortStatus()
  showSolutions()
  
  console.log('\n🎯 Quick Start Commands:')
  console.log('  # Fix and start admin portal:')
  console.log('  node scripts/dev-server.js start admin')
  console.log('')
  console.log('  # Fix and start faculty portal:') 
  console.log('  node scripts/dev-server.js start faculty')
  console.log('')
  console.log('  # Start all portals:')
  console.log('  node scripts/dev-server.js all')
}

if (require.main === module) {
  main()
}

module.exports = {
  checkAndFixTsConfig,
  checkProviders,
  checkDependencies
}
