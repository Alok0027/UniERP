/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  transpilePackages: ["@college-erp/ui", "@college-erp/database", "@college-erp/auth", "@college-erp/utils"],
  images: {
    domains: ['localhost', 'example.com'],
  },
  env: {
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    DATABASE_URL: process.env.DATABASE_URL,
    PORTAL_TYPE: 'FACULTY',
  },
}

module.exports = nextConfig
