import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from '../components/providers'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'UniERP - Educational Management System',
  description: 'Complete ERP solution for educational institutions with 24 modules across 6 major categories. PWA-enabled with offline functionality.',
  keywords: ['ERP', 'Education', 'Management', 'PWA', 'Mobile App', 'Offline', 'India'],
  authors: [{ name: 'UniERP Team' }],
  creator: 'UniERP',
  publisher: 'UniERP',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'UniERP',
  },
  applicationName: 'UniERP',
  openGraph: {
    type: 'website',
    siteName: 'UniERP',
    title: 'UniERP - Educational Management System',
    description: 'Complete ERP solution for educational institutions',
  },
  twitter: {
    card: 'summary',
    title: 'UniERP - Educational Management System',
    description: 'Complete ERP solution for educational institutions',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#2563eb' },
    { media: '(prefers-color-scheme: dark)', color: '#1e40af' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
