import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'UniERP - Complete School Management System',
    short_name: 'UniERP',
    description: 'Comprehensive ERP solution for educational institutions with student management, academics, finance, and more.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#059669',
    orientation: 'portrait-primary',
    categories: ['education', 'productivity', 'business'],
    lang: 'en',
    dir: 'ltr',
    icons: [
      {
        src: '/icons/icon-72x72.png',
        sizes: '72x72',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icons/icon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icons/icon-128x128.png',
        sizes: '128x128',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icons/icon-144x144.png',
        sizes: '144x144',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icons/icon-152x152.png',
        sizes: '152x152',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icons/icon-384x384.png',
        sizes: '384x384',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any'
      }
    ],
    screenshots: [
      {
        src: '/screenshots/desktop-dashboard.png',
        sizes: '1280x720',
        type: 'image/png'
      },
      {
        src: '/screenshots/mobile-student-portal.png',
        sizes: '390x844',
        type: 'image/png'
      }
    ],
    shortcuts: [
      {
        name: 'Student Portal',
        short_name: 'Students',
        description: 'Access student dashboard and academic information',
        url: '/student-portal',
        icons: [{ src: '/icons/student-shortcut.png', sizes: '96x96' }]
      },
      {
        name: 'Faculty Portal',
        short_name: 'Faculty',
        description: 'Access faculty dashboard and teaching tools',
        url: '/faculty-portal',
        icons: [{ src: '/icons/faculty-shortcut.png', sizes: '96x96' }]
      },
      {
        name: 'Admin Portal',
        short_name: 'Admin',
        description: 'Access administrative dashboard and management tools',
        url: '/admin-portal',
        icons: [{ src: '/icons/admin-shortcut.png', sizes: '96x96' }]
      },
      {
        name: 'Parent Portal',
        short_name: 'Parents',
        description: 'Access parent dashboard and child information',
        url: '/parent-portal',
        icons: [{ src: '/icons/parent-shortcut.png', sizes: '96x96' }]
      }
    ],
    related_applications: [
      {
        platform: 'play',
        url: 'https://play.google.com/store/apps/details?id=com.unierp.app',
        id: 'com.unierp.app'
      },
      {
        platform: 'itunes',
        url: 'https://apps.apple.com/app/unierp/id123456789',
        id: '123456789'
      }
    ],
    prefer_related_applications: false
  }
}
