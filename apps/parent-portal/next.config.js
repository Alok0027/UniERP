/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@college-erp/ui', '@college-erp/database', '@college-erp/auth', '@college-erp/utils'],
  experimental: {
    appDir: true,
  },
}

module.exports = nextConfig
