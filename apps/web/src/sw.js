// UniERP Service Worker for PWA functionality
const CACHE_NAME = 'unierp-v1.0.0'
const STATIC_CACHE_NAME = 'unierp-static-v1.0.0'
const DYNAMIC_CACHE_NAME = 'unierp-dynamic-v1.0.0'

// Assets to cache for offline functionality
const STATIC_ASSETS = [
  '/',
  '/login',
  '/about',
  '/admin-portal/auth/signin',
  '/faculty-portal/auth/signin',
  '/student-portal/auth/signin',
  '/parent-portal/auth/signin',
  '/offline.html',
  '/manifest.json'
]

// API endpoints to cache
const API_CACHE_PATTERNS = [
  /\/api\/auth\//,
  /\/api\/dashboard\//,
  /\/api\/modules\//,
  /\/api\/notifications\//
]

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('UniERP Service Worker: Installing...')
  
  event.waitUntil(
    caches.open(STATIC_CACHE_NAME)
      .then((cache) => {
        console.log('UniERP Service Worker: Caching static assets')
        return cache.addAll(STATIC_ASSETS)
      })
      .then(() => {
        console.log('UniERP Service Worker: Installation complete')
        return self.skipWaiting()
      })
      .catch((error) => {
        console.error('UniERP Service Worker: Installation failed', error)
      })
  )
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('UniERP Service Worker: Activating...')
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE_NAME && 
                cacheName !== DYNAMIC_CACHE_NAME &&
                cacheName !== CACHE_NAME) {
              console.log('UniERP Service Worker: Deleting old cache', cacheName)
              return caches.delete(cacheName)
            }
          })
        )
      })
      .then(() => {
        console.log('UniERP Service Worker: Activation complete')
        return self.clients.claim()
      })
  )
})

// Fetch event - implement caching strategies
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return
  }

  // Skip chrome-extension and other non-http requests
  if (!request.url.startsWith('http')) {
    return
  }

  // Handle different types of requests
  if (isStaticAsset(request.url)) {
    // Cache First strategy for static assets
    event.respondWith(cacheFirst(request))
  } else if (isAPIRequest(request.url)) {
    // Network First strategy for API requests
    event.respondWith(networkFirst(request))
  } else if (isNavigationRequest(request)) {
    // Stale While Revalidate for navigation
    event.respondWith(staleWhileRevalidate(request))
  } else {
    // Default: Network First
    event.respondWith(networkFirst(request))
  }
})

// Push notification event
self.addEventListener('push', (event) => {
  console.log('UniERP Service Worker: Push notification received')
  
  const options = {
    body: 'You have new updates in UniERP',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    vibrate: [200, 100, 200],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: '1'
    },
    actions: [
      {
        action: 'explore',
        title: 'View Updates',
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
    options.body = data.body || options.body
    options.title = data.title || 'UniERP Notification'
    options.data = { ...options.data, ...data }
  }

  event.waitUntil(
    self.registration.showNotification('UniERP', options)
  )
})

// Notification click event
self.addEventListener('notificationclick', (event) => {
  console.log('UniERP Service Worker: Notification clicked')
  
  event.notification.close()

  if (event.action === 'explore') {
    // Open the app
    event.waitUntil(
      clients.openWindow('/')
    )
  } else if (event.action === 'close') {
    // Just close the notification
    return
  } else {
    // Default action - open the app
    event.waitUntil(
      clients.openWindow('/')
    )
  }
})

// Background sync event
self.addEventListener('sync', (event) => {
  console.log('UniERP Service Worker: Background sync triggered')
  
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync())
  }
})

// Utility functions
function isStaticAsset(url) {
  return url.includes('/static/') || 
         url.includes('/_next/') || 
         url.includes('/icons/') ||
         url.endsWith('.css') ||
         url.endsWith('.js') ||
         url.endsWith('.png') ||
         url.endsWith('.jpg') ||
         url.endsWith('.jpeg') ||
         url.endsWith('.svg')
}

function isAPIRequest(url) {
  return url.includes('/api/') || 
         API_CACHE_PATTERNS.some(pattern => pattern.test(url))
}

function isNavigationRequest(request) {
  return request.mode === 'navigate'
}

// Caching strategies
async function cacheFirst(request) {
  try {
    const cachedResponse = await caches.match(request)
    if (cachedResponse) {
      return cachedResponse
    }

    const networkResponse = await fetch(request)
    if (networkResponse.ok) {
      const cache = await caches.open(STATIC_CACHE_NAME)
      cache.put(request, networkResponse.clone())
    }
    return networkResponse
  } catch (error) {
    console.error('Cache First strategy failed:', error)
    return new Response('Offline', { status: 503 })
  }
}

async function networkFirst(request) {
  try {
    const networkResponse = await fetch(request)
    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE_NAME)
      cache.put(request, networkResponse.clone())
    }
    return networkResponse
  } catch (error) {
    console.log('Network failed, trying cache:', error)
    const cachedResponse = await caches.match(request)
    if (cachedResponse) {
      return cachedResponse
    }
    
    // Return offline page for navigation requests
    if (isNavigationRequest(request)) {
      return caches.match('/offline.html')
    }
    
    return new Response('Offline', { status: 503 })
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(DYNAMIC_CACHE_NAME)
  const cachedResponse = await cache.match(request)

  const fetchPromise = fetch(request).then((networkResponse) => {
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone())
    }
    return networkResponse
  }).catch(() => cachedResponse)

  return cachedResponse || fetchPromise
}

// Background sync function
async function doBackgroundSync() {
  try {
    // Sync offline data
    const offlineData = await getOfflineData()
    if (offlineData.length > 0) {
      await syncOfflineData(offlineData)
      await clearOfflineData()
    }
    
    // Update cache
    await updateCache()
    
    console.log('UniERP Service Worker: Background sync completed')
  } catch (error) {
    console.error('UniERP Service Worker: Background sync failed', error)
  }
}

// Offline data management
async function getOfflineData() {
  // Get data from IndexedDB or localStorage
  return []
}

async function syncOfflineData(data) {
  // Sync data with server
  for (const item of data) {
    try {
      await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      })
    } catch (error) {
      console.error('Failed to sync item:', error)
    }
  }
}

async function clearOfflineData() {
  // Clear synced data from local storage
}

async function updateCache() {
  // Update critical resources
  const cache = await caches.open(DYNAMIC_CACHE_NAME)
  const criticalResources = [
    '/api/dashboard/stats',
    '/api/notifications/latest'
  ]
  
  for (const resource of criticalResources) {
    try {
      const response = await fetch(resource)
      if (response.ok) {
        await cache.put(resource, response)
      }
    } catch (error) {
      console.log('Failed to update cache for:', resource)
    }
  }
}
