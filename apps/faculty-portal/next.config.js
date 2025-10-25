/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // appDir is enabled by default in Next.js 14
  },
  transpilePackages: ["@college-erp/ui", "@college-erp/database", "@college-erp/auth", "@college-erp/utils"],
  images: {
    domains: ['localhost', 'example.com'],
  },
  env: {
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET || 'development-secret-key',
    NEXTAUTH_URL: process.env.NEXTAUTH_URL || 'http://localhost:3002',
    DATABASE_URL: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/college_erp',
    PORTAL_TYPE: 'FACULTY',
  },
}

module.exports = nextConfig
