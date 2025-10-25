/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@college-erp/ui', '@college-erp/database', '@college-erp/auth', '@college-erp/utils'],
  experimental: {
    // appDir is enabled by default in Next.js 14
  },
  env: {
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET || 'development-secret-key',
    NEXTAUTH_URL: process.env.NEXTAUTH_URL || 'http://localhost:3004',
    DATABASE_URL: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/college_erp',
    PORTAL_TYPE: 'PARENT',
  },
}

module.exports = nextConfig
