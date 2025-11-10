#!/usr/bin/env node

/**
 * Development Server Manager
 * Helps start and manage different portal applications on their designated ports
 */

const { spawn } = require('child_process')
const path = require('path')

// Port configurations from .env.example
const PORTS = {
  web: 3000,        // Main web app
  student: 3001,    // Student portal
  faculty: 3002,    // Faculty portal  
  admin: 3003,      // Admin portal
  parent: 3004      // Parent portal
}

const APPS = {
  web: 'apps/web',
  student: 'apps/student-portal',
  faculty: 'apps/faculty-portal', 
  admin: 'apps/admin-portal',
  parent: 'apps/parent-portal'
}

function startApp(appName, port) {
  console.log(`🚀 Starting ${appName} on port ${port}...`)
  
  const appPath = path.join(__dirname, '..', APPS[appName])
  
  const child = spawn('pnpm', ['dev', '--port', port.toString()], {
    cwd: appPath,
    stdio: 'inherit',
    shell: true
  })
  
  child.on('error', (error) => {
    console.error(`❌ Error starting ${appName}:`, error.message)
  })
  
  child.on('close', (code) => {
    if (code !== 0) {
      console.error(`❌ ${appName} exited with code ${code}`)
    }
  })
  
  return child
}

function showHelp() {
  console.log(`
🎯 ERP Development Server Manager

Usage: node scripts/dev-server.js [command] [app]

Commands:
  start <app>  - Start a specific portal
  all         - Start all portals
  list        - Show available portals and ports
  help        - Show this help message

Available Apps:
  web         - Main web app (port ${PORTS.web})
  student     - Student portal (port ${PORTS.student})
  faculty     - Faculty portal (port ${PORTS.faculty})
  admin       - Admin portal (port ${PORTS.admin})
  parent      - Parent portal (port ${PORTS.parent})

Examples:
  node scripts/dev-server.js start admin    # Start admin portal on port 3003
  node scripts/dev-server.js start faculty  # Start faculty portal on port 3002
  node scripts/dev-server.js all           # Start all portals
  node scripts/dev-server.js list          # Show port assignments
`)
}

function listPorts() {
  console.log('\n📋 Portal Port Assignments:')
  Object.entries(PORTS).forEach(([app, port]) => {
    console.log(`  • ${app.padEnd(8)} → http://localhost:${port}`)
  })
  console.log('')
}

function startAll() {
  console.log('🚀 Starting all portals...\n')
  
  const processes = []
  
  Object.entries(PORTS).forEach(([app, port]) => {
    const child = startApp(app, port)
    processes.push({ app, child })
  })
  
  // Handle graceful shutdown
  process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down all portals...')
    processes.forEach(({ app, child }) => {
      console.log(`  Stopping ${app}...`)
      child.kill('SIGINT')
    })
    process.exit(0)
  })
  
  console.log('\n✅ All portals started! Press Ctrl+C to stop all.\n')
  listPorts()
}

function main() {
  const args = process.argv.slice(2)
  const command = args[0]
  const app = args[1]
  
  switch (command) {
    case 'start':
      if (!app) {
        console.error('❌ Please specify an app to start')
        showHelp()
        return
      }
      
      if (!PORTS[app]) {
        console.error(`❌ Unknown app: ${app}`)
        console.error('Available apps:', Object.keys(PORTS).join(', '))
        return
      }
      
      startApp(app, PORTS[app])
      console.log(`\n✅ ${app} portal started on http://localhost:${PORTS[app]}`)
      break
      
    case 'all':
      startAll()
      break
      
    case 'list':
      listPorts()
      break
      
    case 'help':
    default:
      showHelp()
      break
  }
}

if (require.main === module) {
  main()
}

module.exports = { PORTS, APPS, startApp }
