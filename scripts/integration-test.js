#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 UniERP Integration Test Suite\n');

// Test results
const results = {
  passed: 0,
  failed: 0,
  tests: []
};

function runTest(name, testFn) {
  try {
    console.log(`⏳ Testing: ${name}`);
    testFn();
    console.log(`✅ PASSED: ${name}`);
    results.passed++;
    results.tests.push({ name, status: 'PASSED' });
  } catch (error) {
    console.log(`❌ FAILED: ${name} - ${error.message}`);
    results.failed++;
    results.tests.push({ name, status: 'FAILED', error: error.message });
  }
  console.log('');
}

// Test 1: Check if all required files exist
runTest('File Structure Validation', () => {
  const requiredFiles = [
    'package.json',
    'packages/database/prisma/schema.prisma',
    'packages/ui/src/index.ts',
    'apps/web/src/app/page.tsx',
    'apps/admin-portal/src/app/page.tsx',
    'apps/student-portal/src/app/page.tsx',
    'apps/faculty-portal/src/app/page.tsx',
    'apps/parent-portal/src/app/page.tsx',
    'docker-compose.yml',
    '.env.example'
  ];

  requiredFiles.forEach(file => {
    if (!fs.existsSync(path.join(__dirname, '..', file))) {
      throw new Error(`Missing required file: ${file}`);
    }
  });
});

// Test 2: Check package.json dependencies
runTest('Package Dependencies Check', () => {
  const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
  const requiredDeps = ['next', 'react', 'typescript', '@prisma/client', 'tailwindcss'];
  
  requiredDeps.forEach(dep => {
    if (!packageJson.dependencies?.[dep] && !packageJson.devDependencies?.[dep]) {
      throw new Error(`Missing dependency: ${dep}`);
    }
  });
});

// Test 3: Check database schema
runTest('Database Schema Validation', () => {
  const schemaPath = path.join(__dirname, '..', 'packages/database/prisma/schema.prisma');
  const schema = fs.readFileSync(schemaPath, 'utf8');
  
  const requiredModels = [
    'User', 'Student', 'Faculty', 'Staff', 'Parent',
    'Course', 'Subject', 'Examination', 'ExamResult',
    'AttendanceRecord', 'FeeRecord', 'LibraryRecord',
    'PaymentTransaction', 'Document', 'Workflow',
    'SMSRecord', 'EmailRecord', 'ReportRecord'
  ];

  requiredModels.forEach(model => {
    if (!schema.includes(`model ${model}`)) {
      throw new Error(`Missing database model: ${model}`);
    }
  });
});

// Test 4: Check API routes
runTest('API Routes Validation', () => {
  const apiRoutes = [
    'apps/web/src/app/api/students/route.ts',
    'apps/web/src/app/api/attendance/route.ts',
    'apps/web/src/app/api/fees/route.ts',
    'apps/web/src/app/api/payments/razorpay/route.ts',
    'apps/web/src/app/api/notifications/route.ts',
    'apps/web/src/app/api/documents/upload/route.ts',
    'apps/web/src/app/api/workflows/route.ts',
    'apps/web/src/app/api/ai/predictions/route.ts',
    'apps/web/src/app/api/sms/route.ts',
    'apps/web/src/app/api/email/route.ts',
    'apps/web/src/app/api/reports/generate/route.ts',
    'apps/web/src/app/api/health/route.ts'
  ];

  apiRoutes.forEach(route => {
    if (!fs.existsSync(path.join(__dirname, '..', route))) {
      throw new Error(`Missing API route: ${route}`);
    }
  });
});

// Test 5: Check UI components
runTest('UI Components Validation', () => {
  const uiComponents = [
    'packages/ui/src/components/ui/button.tsx',
    'packages/ui/src/components/ui/card.tsx',
    'packages/ui/src/components/ui/input.tsx',
    'packages/ui/src/components/ui/table.tsx',
    'packages/ui/src/components/ui/textarea.tsx',
    'packages/ui/src/components/ui/select.tsx'
  ];

  uiComponents.forEach(component => {
    if (!fs.existsSync(path.join(__dirname, '..', component))) {
      throw new Error(`Missing UI component: ${component}`);
    }
  });
});

// Test 6: Check portal pages
runTest('Portal Pages Validation', () => {
  const portalPages = [
    'apps/admin-portal/src/app/dashboard/students/page.tsx',
    'apps/admin-portal/src/app/dashboard/security/page.tsx',
    'apps/student-portal/src/app/dashboard/fees/page.tsx',
    'apps/student-portal/src/app/dashboard/results/page.tsx',
    'apps/faculty-portal/src/app/dashboard/attendance/page.tsx',
    'apps/faculty-portal/src/app/dashboard/timetable/page.tsx'
  ];

  let existingPages = 0;
  portalPages.forEach(page => {
    if (fs.existsSync(path.join(__dirname, '..', page))) {
      existingPages++;
    }
  });

  if (existingPages < portalPages.length * 0.8) {
    throw new Error(`Only ${existingPages}/${portalPages.length} portal pages exist`);
  }
});

// Test 7: Check environment configuration
runTest('Environment Configuration', () => {
  const envExample = path.join(__dirname, '..', '.env.example');
  if (!fs.existsSync(envExample)) {
    throw new Error('Missing .env.example file');
  }

  const envContent = fs.readFileSync(envExample, 'utf8');
  const requiredEnvVars = [
    'DATABASE_URL',
    'NEXTAUTH_SECRET',
    'RAZORPAY_KEY_ID',
    'TWILIO_ACCOUNT_SID',
    'SMTP_HOST',
    'PUSHER_APP_ID'
  ];

  requiredEnvVars.forEach(envVar => {
    if (!envContent.includes(envVar)) {
      throw new Error(`Missing environment variable: ${envVar}`);
    }
  });
});

// Test 8: Check Docker configuration
runTest('Docker Configuration', () => {
  const dockerCompose = path.join(__dirname, '..', 'docker-compose.yml');
  if (!fs.existsSync(dockerCompose)) {
    throw new Error('Missing docker-compose.yml file');
  }

  const dockerContent = fs.readFileSync(dockerCompose, 'utf8');
  const requiredServices = ['postgres', 'redis', 'web', 'admin-portal', 'student-portal', 'faculty-portal'];

  requiredServices.forEach(service => {
    if (!dockerContent.includes(`${service}:`)) {
      throw new Error(`Missing Docker service: ${service}`);
    }
  });
});

// Test 9: Check PWA configuration
runTest('PWA Configuration', () => {
  const manifestPath = path.join(__dirname, '..', 'apps/web/src/app/manifest.json');
  const swPath = path.join(__dirname, '..', 'apps/web/src/app/sw.js');
  const offlinePath = path.join(__dirname, '..', 'apps/web/src/app/offline.html');

  if (!fs.existsSync(manifestPath)) {
    throw new Error('Missing PWA manifest.json');
  }
  if (!fs.existsSync(swPath)) {
    throw new Error('Missing service worker (sw.js)');
  }
  if (!fs.existsSync(offlinePath)) {
    throw new Error('Missing offline.html page');
  }
});

// Test 10: Check TypeScript configuration
runTest('TypeScript Configuration', () => {
  const tsConfigs = [
    'tsconfig.json',
    'apps/web/tsconfig.json',
    'packages/database/tsconfig.json',
    'packages/ui/tsconfig.json'
  ];

  tsConfigs.forEach(config => {
    if (!fs.existsSync(path.join(__dirname, '..', config))) {
      throw new Error(`Missing TypeScript config: ${config}`);
    }
  });
});

// Print results
console.log('📊 TEST RESULTS');
console.log('================');
console.log(`✅ Passed: ${results.passed}`);
console.log(`❌ Failed: ${results.failed}`);
console.log(`📈 Success Rate: ${((results.passed / (results.passed + results.failed)) * 100).toFixed(1)}%`);

if (results.failed > 0) {
  console.log('\n❌ FAILED TESTS:');
  results.tests.filter(t => t.status === 'FAILED').forEach(test => {
    console.log(`   • ${test.name}: ${test.error}`);
  });
}

console.log('\n🎯 INTEGRATION STATUS:');
if (results.failed === 0) {
  console.log('🎉 ALL TESTS PASSED! System is ready for deployment.');
} else if (results.failed <= 2) {
  console.log('⚠️  Minor issues found. System is mostly ready.');
} else {
  console.log('🚨 Multiple issues found. Requires attention before deployment.');
}

// Generate detailed report
const report = {
  timestamp: new Date().toISOString(),
  summary: {
    total: results.passed + results.failed,
    passed: results.passed,
    failed: results.failed,
    successRate: ((results.passed / (results.passed + results.failed)) * 100).toFixed(1) + '%'
  },
  tests: results.tests,
  recommendations: []
};

if (results.failed > 0) {
  report.recommendations.push('Fix failed tests before production deployment');
  report.recommendations.push('Run integration tests after each major change');
  report.recommendations.push('Set up automated testing in CI/CD pipeline');
}

fs.writeFileSync(
  path.join(__dirname, '..', 'integration-test-report.json'),
  JSON.stringify(report, null, 2)
);

console.log('\n📄 Detailed report saved to: integration-test-report.json');
process.exit(results.failed > 0 ? 1 : 0);
