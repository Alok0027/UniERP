// TypeScript version of Service Worker for type checking only
// This file is for IDE type checking - the actual service worker is sw.js
// 
// PURPOSE: This file resolves TypeScript errors by providing proper type definitions
// for Service Worker APIs. Your actual service worker code runs from sw.js.
// This TypeScript file is excluded from the build process and only used for type checking.

/// <reference lib="webworker" />
/// <reference path="./sw-types.d.ts" />

// Use the service worker global scope - this provides all the necessary types
declare var self: ServiceWorkerGlobalScope;

// Add missing service worker event types that aren't in the standard webworker lib
interface SyncEvent extends ExtendableEvent {
  readonly tag: string;
  readonly lastChance: boolean;
}

interface PushEvent extends ExtendableEvent {
  readonly data: PushMessageData | null;
}

interface NotificationEvent extends ExtendableEvent {
  readonly notification: Notification;
  readonly action: string;
}

interface PushMessageData {
  arrayBuffer(): ArrayBuffer;
  blob(): Blob;
  json(): any;
  text(): string;
}

// Extend the ServiceWorkerGlobalScope to include the missing event listeners and properties
declare global {
  interface ServiceWorkerGlobalScope {
    // Missing event listeners
    addEventListener(type: 'sync', listener: (event: SyncEvent) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: 'push', listener: (event: PushEvent) => void, options?: boolean | AddEventListenerOptions): void;
    addEventListener(type: 'notificationclick', listener: (event: NotificationEvent) => void, options?: boolean | AddEventListenerOptions): void;
    
    // Ensure these properties are available (in case they're missing)
    readonly registration: ServiceWorkerRegistration;
    readonly clients: Clients;
    skipWaiting(): Promise<void>;
  }
  
  // Ensure ExtendableEvent has waitUntil method
  interface ExtendableEvent {
    waitUntil(f: Promise<any>): void;
  }
  
  // Ensure FetchEvent has all required properties
  interface FetchEvent {
    readonly request: Request;
    readonly clientId: string;
    respondWith(r: Response | Promise<Response>): void;
  }
}

// Service Worker for UniERP PWA
const CACHE_NAME = 'unierp-v1.0.0'
const STATIC_CACHE = 'unierp-static-v1.0.0'
const DYNAMIC_CACHE = 'unierp-dynamic-v1.0.0'

// Assets to cache immediately
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/_next/static/css/app.css',
  '/_next/static/js/app.js',
  '/offline.html'
]

// API routes to cache
const API_CACHE_PATTERNS = [
  /^\/api\/notifications/,
  /^\/api\/students/,
  /^\/api\/attendance/,
  /^\/api\/examinations/,
  /^\/api\/fees/
]

// Install event - cache static assets
self.addEventListener('install', (event: ExtendableEvent) => {
  console.log('Service Worker: Installing...')
  
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => {
        console.log('Service Worker: Caching static assets')
        return cache.addAll(STATIC_ASSETS)
      })
      .then(() => {
        console.log('Service Worker: Static assets cached')
        return self.skipWaiting()
      })
      .catch((error) => {
        console.error('Service Worker: Failed to cache static assets', error)
      })
  )
})

// Activate event - clean up old caches
self.addEventListener('activate', (event: ExtendableEvent) => {
  console.log('Service Worker: Activating...')
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
              console.log('Service Worker: Deleting old cache', cacheName)
              return caches.delete(cacheName)
            }
          })
        )
      })
      .then(() => {
        console.log('Service Worker: Activated')
        return self.clients.claim()
      })
  )
})

// Fetch event - serve cached content when offline
self.addEventListener('fetch', (event: FetchEvent) => {
  const { request } = event
  const url = new URL(request.url)

  // Handle different types of requests
  if (request.method === 'GET') {
    // Static assets - cache first strategy
    if (isStaticAsset(request.url)) {
      event.respondWith(cacheFirst(request))
    }
    // API requests - network first with cache fallback
    else if (isAPIRequest(request.url)) {
      event.respondWith(networkFirstWithCache(request))
    }
    // Navigation requests - network first with offline fallback
    else if (request.mode === 'navigate') {
      event.respondWith(networkFirstWithOffline(request))
    }
    // Other requests - network first
    else {
      event.respondWith(networkFirst(request))
    }
  }
})

// Background sync for offline actions
self.addEventListener('sync', (event: SyncEvent) => {
  console.log('Service Worker: Background sync triggered', event.tag)
  
  if (event.tag === 'attendance-sync') {
    event.waitUntil(syncAttendance())
  } else if (event.tag === 'notification-sync') {
    event.waitUntil(syncNotifications())
  } else if (event.tag === 'fee-payment-sync') {
    event.waitUntil(syncFeePayments())
  }
})

// Push notifications
self.addEventListener('push', (event: PushEvent) => {
  console.log('Service Worker: Push notification received')
  
  const options = {
    body: 'You have new updates in UniERP',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'View Details',
        icon: '/icons/checkmark.png'
      },
      {
        action: 'close',
        title: 'Close',
        icon: '/icons/xmark.png'
      }
    ]
  }

  if (event.data) {
    const data = event.data.json()
    options.body = data.message || options.body
    options.data = { ...options.data, ...data }
  }

  event.waitUntil(
    self.registration.showNotification('UniERP Notification', options)
  )
})

// Notification click handler
self.addEventListener('notificationclick', (event: NotificationEvent) => {
  console.log('Service Worker: Notification clicked')
  
  event.notification.close()

  if (event.action === 'explore') {
    event.waitUntil(
      self.clients.openWindow('/')
    )
  }
})

// Cache strategies
async function cacheFirst(request: Request): Promise<Response> {
  try {
    const cachedResponse = await caches.match(request)
    if (cachedResponse) {
      return cachedResponse
    }

    const networkResponse = await fetch(request)
    if (networkResponse.ok) {
      const cache = await caches.open(STATIC_CACHE)
      cache.put(request, networkResponse.clone())
    }
    return networkResponse
  } catch (error) {
    console.error('Cache first strategy failed:', error)
    return new Response('Offline', { status: 503 })
  }
}

async function networkFirstWithCache(request: Request): Promise<Response> {
  try {
    const networkResponse = await fetch(request)
    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE)
      cache.put(request, networkResponse.clone())
    }
    return networkResponse
  } catch (error) {
    console.log('Network failed, trying cache:', error)
    const cachedResponse = await caches.match(request)
    if (cachedResponse) {
      return cachedResponse
    }
    
    // Return offline data for specific API endpoints
    if (request.url.includes('/api/')) {
      return new Response(JSON.stringify({
        error: 'Offline',
        message: 'This data is not available offline',
        offline: true
      }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' }
      })
    }
    
    return new Response('Offline', { status: 503 })
  }
}

async function networkFirstWithOffline(request: Request): Promise<Response> {
  try {
    const networkResponse = await fetch(request)
    return networkResponse
  } catch (error) {
    console.log('Network failed for navigation, serving offline page')
    const offlineResponse = await caches.match('/offline.html')
    return offlineResponse || new Response('Offline', { status: 503 })
  }
}

async function networkFirst(request: Request): Promise<Response> {
  try {
    return await fetch(request)
  } catch (error) {
    const cachedResponse = await caches.match(request)
    return cachedResponse || new Response('Offline', { status: 503 })
  }
}

// Helper functions
function isStaticAsset(url: string): boolean {
  return url.includes('/_next/static/') || 
         url.includes('/icons/') || 
         url.includes('/images/') ||
         url.endsWith('.css') ||
         url.endsWith('.js') ||
         url.endsWith('.png') ||
         url.endsWith('.jpg') ||
         url.endsWith('.svg')
}

function isAPIRequest(url: string): boolean {
  return url.includes('/api/') || API_CACHE_PATTERNS.some(pattern => pattern.test(url))
}

// Background sync functions
async function syncAttendance(): Promise<void> {
  try {
    console.log('Syncing offline attendance data...')
    
    // Get offline attendance data from IndexedDB
    const offlineData = await getOfflineAttendanceData()
    
    for (const record of offlineData) {
      try {
        const response = await fetch('/api/attendance', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record)
        })
        
        if (response.ok) {
          await removeOfflineAttendanceData(record.id)
          console.log('Attendance record synced:', record.id)
        }
      } catch (error) {
        console.error('Failed to sync attendance record:', error)
      }
    }
  } catch (error) {
    console.error('Attendance sync failed:', error)
  }
}

async function syncNotifications(): Promise<void> {
  try {
    console.log('Syncing notifications...')
    // Fetch latest notifications
    const response = await fetch('/api/notifications')
    if (response.ok) {
      const notifications = await response.json()
      // Store in cache for offline access
      const cache = await caches.open(DYNAMIC_CACHE)
      cache.put('/api/notifications', new Response(JSON.stringify(notifications)))
    }
  } catch (error) {
    console.error('Notification sync failed:', error)
  }
}

async function syncFeePayments(): Promise<void> {
  try {
    console.log('Syncing offline fee payments...')
    // Implementation for syncing offline fee payment data
  } catch (error) {
    console.error('Fee payment sync failed:', error)
  }
}

// IndexedDB helpers (simplified - would need proper implementation)
async function getOfflineAttendanceData(): Promise<any[]> {
  // Return offline attendance data from IndexedDB
  return []
}

async function removeOfflineAttendanceData(id: string): Promise<void> {
  // Remove synced data from IndexedDB
  console.log('Removing offline data:', id)
}

// Message handling for communication with main thread
self.addEventListener('message', (event: ExtendableMessageEvent) => {
  console.log('Service Worker: Message received', event.data)
  
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }
  
  if (event.data && event.data.type === 'CACHE_URLS') {
    event.waitUntil(
      caches.open(DYNAMIC_CACHE)
        .then(cache => cache.addAll(event.data.urls))
    )
  }
})

export {};
