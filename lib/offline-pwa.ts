// PWA and Offline Capabilities
export interface PWAConfig {
  name: string
  shortName: string
  description: string
  themeColor: string
  backgroundColor: string
  display: 'standalone' | 'fullscreen' | 'minimal-ui' | 'browser'
  orientation: 'portrait' | 'landscape' | 'any'
  startUrl: string
  scope: string
  icons: PWAIcon[]
  categories: string[]
  shortcuts: PWAShortcut[]
}

export interface PWAIcon {
  src: string
  sizes: string
  type: string
  purpose?: 'any' | 'maskable' | 'monochrome'
}

export interface PWAShortcut {
  name: string
  shortName?: string
  description?: string
  url: string
  icons?: PWAIcon[]
}

export interface OfflineData {
  key: string
  data: any
  timestamp: number
  expiresAt?: number
  version: string
}

export interface SyncTask {
  id: string
  type: string
  data: any
  timestamp: number
  retryCount: number
  maxRetries: number
  status: 'pending' | 'syncing' | 'completed' | 'failed'
}

// Service Worker Manager
export class ServiceWorkerManager {
  private static instance: ServiceWorkerManager
  private registration: ServiceWorkerRegistration | null = null
  private isOnline: boolean = navigator.onLine

  private constructor() {
    this.setupOnlineStatusListeners()
  }

  static getInstance(): ServiceWorkerManager {
    if (!ServiceWorkerManager.instance) {
      ServiceWorkerManager.instance = new ServiceWorkerManager()
    }
    return ServiceWorkerManager.instance
  }

  // Register service worker
  async register(): Promise<ServiceWorkerRegistration | null> {
    if ('serviceWorker' in navigator) {
      try {
        this.registration = await navigator.serviceWorker.register('/sw.js', {
          scope: '/'
        })

        console.log('Service Worker registered successfully')
        
        // Handle updates
        this.registration.addEventListener('updatefound', () => {
          const newWorker = this.registration!.installing
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // New version available
                this.notifyUpdate()
              }
            })
          }
        })

        return this.registration
      } catch (error) {
        console.error('Service Worker registration failed:', error)
        return null
      }
    }
    return null
  }

  // Update service worker
  async update(): Promise<void> {
    if (this.registration) {
      await this.registration.update()
    }
  }

  // Skip waiting and activate new service worker
  async skipWaiting(): Promise<void> {
    if (this.registration?.waiting) {
      this.registration.waiting.postMessage({ type: 'SKIP_WAITING' })
    }
  }

  // Check if app is installable
  isInstallable(): boolean {
    return 'beforeinstallprompt' in window
  }

  // Get installation status
  async getInstallationStatus(): Promise<'installed' | 'installable' | 'not-installable'> {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      return 'installed'
    }
    
    if (this.isInstallable()) {
      return 'installable'
    }
    
    return 'not-installable'
  }

  private setupOnlineStatusListeners(): void {
    window.addEventListener('online', () => {
      this.isOnline = true
      this.handleOnlineStatusChange(true)
    })

    window.addEventListener('offline', () => {
      this.isOnline = false
      this.handleOnlineStatusChange(false)
    })
  }

  private handleOnlineStatusChange(isOnline: boolean): void {
    // Notify app about connectivity change
    window.dispatchEvent(new CustomEvent('connectivity-change', {
      detail: { isOnline }
    }))

    if (isOnline) {
      // Trigger background sync when coming online
      BackgroundSyncManager.getInstance().syncPendingTasks()
    }
  }

  private notifyUpdate(): void {
    // Notify app about available update
    window.dispatchEvent(new CustomEvent('app-update-available'))
  }
}

// Offline Storage Manager
export class OfflineStorageManager {
  private static instance: OfflineStorageManager
  private dbName = 'UniERP-Offline'
  private dbVersion = 1
  private db: IDBDatabase | null = null

  private constructor() {}

  static getInstance(): OfflineStorageManager {
    if (!OfflineStorageManager.instance) {
      OfflineStorageManager.instance = new OfflineStorageManager()
    }
    return OfflineStorageManager.instance
  }

  // Initialize IndexedDB
  async initialize(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.dbVersion)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        this.db = request.result
        resolve()
      }

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result

        // Create object stores
        if (!db.objectStoreNames.contains('offline-data')) {
          const store = db.createObjectStore('offline-data', { keyPath: 'key' })
          store.createIndex('timestamp', 'timestamp')
          store.createIndex('expiresAt', 'expiresAt')
        }

        if (!db.objectStoreNames.contains('sync-tasks')) {
          const store = db.createObjectStore('sync-tasks', { keyPath: 'id' })
          store.createIndex('status', 'status')
          store.createIndex('timestamp', 'timestamp')
        }

        if (!db.objectStoreNames.contains('cached-responses')) {
          const store = db.createObjectStore('cached-responses', { keyPath: 'url' })
          store.createIndex('timestamp', 'timestamp')
        }
      }
    })
  }

  // Store data offline
  async storeData(key: string, data: any, expiresIn?: number): Promise<void> {
    if (!this.db) await this.initialize()

    const offlineData: OfflineData = {
      key,
      data,
      timestamp: Date.now(),
      expiresAt: expiresIn ? Date.now() + expiresIn : undefined,
      version: '1.0'
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['offline-data'], 'readwrite')
      const store = transaction.objectStore('offline-data')
      const request = store.put(offlineData)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  // Retrieve data from offline storage
  async getData(key: string): Promise<any | null> {
    if (!this.db) await this.initialize()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['offline-data'], 'readonly')
      const store = transaction.objectStore('offline-data')
      const request = store.get(key)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        const result = request.result as OfflineData
        
        if (!result) {
          resolve(null)
          return
        }

        // Check if data has expired
        if (result.expiresAt && Date.now() > result.expiresAt) {
          this.removeData(key)
          resolve(null)
          return
        }

        resolve(result.data)
      }
    })
  }

  // Remove data from offline storage
  async removeData(key: string): Promise<void> {
    if (!this.db) await this.initialize()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['offline-data'], 'readwrite')
      const store = transaction.objectStore('offline-data')
      const request = store.delete(key)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  // Clear expired data
  async clearExpiredData(): Promise<void> {
    if (!this.db) await this.initialize()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['offline-data'], 'readwrite')
      const store = transaction.objectStore('offline-data')
      const index = store.index('expiresAt')
      const request = index.openCursor(IDBKeyRange.upperBound(Date.now()))

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        const cursor = request.result
        if (cursor) {
          cursor.delete()
          cursor.continue()
        } else {
          resolve()
        }
      }
    })
  }

  // Get storage usage
  async getStorageUsage(): Promise<{ used: number; quota: number }> {
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      const estimate = await navigator.storage.estimate()
      return {
        used: estimate.usage || 0,
        quota: estimate.quota || 0
      }
    }
    return { used: 0, quota: 0 }
  }
}

// Background Sync Manager
export class BackgroundSyncManager {
  private static instance: BackgroundSyncManager
  private storageManager: OfflineStorageManager

  private constructor() {
    this.storageManager = OfflineStorageManager.getInstance()
  }

  static getInstance(): BackgroundSyncManager {
    if (!BackgroundSyncManager.instance) {
      BackgroundSyncManager.instance = new BackgroundSyncManager()
    }
    return BackgroundSyncManager.instance
  }

  // Add task to sync queue
  async addSyncTask(type: string, data: any, maxRetries: number = 3): Promise<string> {
    const task: SyncTask = {
      id: this.generateTaskId(),
      type,
      data,
      timestamp: Date.now(),
      retryCount: 0,
      maxRetries,
      status: 'pending'
    }

    await this.storageManager.initialize()
    
    return new Promise((resolve, reject) => {
      const transaction = this.storageManager['db']!.transaction(['sync-tasks'], 'readwrite')
      const store = transaction.objectStore('sync-tasks')
      const request = store.put(task)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        resolve(task.id)
        
        // Try to sync immediately if online
        if (navigator.onLine) {
          this.syncTask(task.id)
        }
      }
    })
  }

  // Sync pending tasks
  async syncPendingTasks(): Promise<void> {
    if (!navigator.onLine) return

    const tasks = await this.getPendingTasks()
    
    for (const task of tasks) {
      await this.syncTask(task.id)
    }
  }

  // Sync specific task
  async syncTask(taskId: string): Promise<void> {
    const task = await this.getTask(taskId)
    if (!task || task.status === 'completed') return

    try {
      await this.updateTaskStatus(taskId, 'syncing')
      
      // Perform sync based on task type
      await this.performSync(task)
      
      await this.updateTaskStatus(taskId, 'completed')
      await this.removeTask(taskId)
      
    } catch (error) {
      console.error('Sync task failed:', error)
      
      task.retryCount++
      
      if (task.retryCount >= task.maxRetries) {
        await this.updateTaskStatus(taskId, 'failed')
      } else {
        await this.updateTaskStatus(taskId, 'pending')
        // Schedule retry with exponential backoff
        setTimeout(() => {
          this.syncTask(taskId)
        }, Math.pow(2, task.retryCount) * 1000)
      }
    }
  }

  // Get pending tasks
  private async getPendingTasks(): Promise<SyncTask[]> {
    await this.storageManager.initialize()
    
    return new Promise((resolve, reject) => {
      const transaction = this.storageManager['db']!.transaction(['sync-tasks'], 'readonly')
      const store = transaction.objectStore('sync-tasks')
      const index = store.index('status')
      const request = index.getAll('pending')

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }

  // Get specific task
  private async getTask(taskId: string): Promise<SyncTask | null> {
    await this.storageManager.initialize()
    
    return new Promise((resolve, reject) => {
      const transaction = this.storageManager['db']!.transaction(['sync-tasks'], 'readonly')
      const store = transaction.objectStore('sync-tasks')
      const request = store.get(taskId)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result || null)
    })
  }

  // Update task status
  private async updateTaskStatus(taskId: string, status: SyncTask['status']): Promise<void> {
    const task = await this.getTask(taskId)
    if (!task) return

    task.status = status
    
    return new Promise((resolve, reject) => {
      const transaction = this.storageManager['db']!.transaction(['sync-tasks'], 'readwrite')
      const store = transaction.objectStore('sync-tasks')
      const request = store.put(task)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  // Remove completed task
  private async removeTask(taskId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const transaction = this.storageManager['db']!.transaction(['sync-tasks'], 'readwrite')
      const store = transaction.objectStore('sync-tasks')
      const request = store.delete(taskId)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  // Perform actual sync operation
  private async performSync(task: SyncTask): Promise<void> {
    switch (task.type) {
      case 'attendance':
        await this.syncAttendance(task.data)
        break
      case 'grades':
        await this.syncGrades(task.data)
        break
      case 'profile':
        await this.syncProfile(task.data)
        break
      default:
        throw new Error(`Unknown sync task type: ${task.type}`)
    }
  }

  // Sync attendance data
  private async syncAttendance(data: any): Promise<void> {
    const response = await fetch('/api/attendance/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })

    if (!response.ok) {
      throw new Error(`Attendance sync failed: ${response.statusText}`)
    }
  }

  // Sync grades data
  private async syncGrades(data: any): Promise<void> {
    const response = await fetch('/api/grades/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })

    if (!response.ok) {
      throw new Error(`Grades sync failed: ${response.statusText}`)
    }
  }

  // Sync profile data
  private async syncProfile(data: any): Promise<void> {
    const response = await fetch('/api/profile/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })

    if (!response.ok) {
      throw new Error(`Profile sync failed: ${response.statusText}`)
    }
  }

  private generateTaskId(): string {
    return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }
}

// PWA Manifest Generator
export class PWAManifestGenerator {
  static generateManifest(config: PWAConfig): string {
    const manifest = {
      name: config.name,
      short_name: config.shortName,
      description: config.description,
      start_url: config.startUrl,
      scope: config.scope,
      display: config.display,
      orientation: config.orientation,
      theme_color: config.themeColor,
      background_color: config.backgroundColor,
      icons: config.icons,
      categories: config.categories,
      shortcuts: config.shortcuts,
      prefer_related_applications: false,
      related_applications: []
    }

    return JSON.stringify(manifest, null, 2)
  }

  static generateDefaultConfig(tenantName: string): PWAConfig {
    return {
      name: `${tenantName} - UniERP`,
      shortName: tenantName,
      description: `Educational management system for ${tenantName}`,
      themeColor: '#2563eb',
      backgroundColor: '#ffffff',
      display: 'standalone',
      orientation: 'portrait',
      startUrl: '/',
      scope: '/',
      icons: [
        {
          src: '/icons/icon-72x72.png',
          sizes: '72x72',
          type: 'image/png'
        },
        {
          src: '/icons/icon-96x96.png',
          sizes: '96x96',
          type: 'image/png'
        },
        {
          src: '/icons/icon-128x128.png',
          sizes: '128x128',
          type: 'image/png'
        },
        {
          src: '/icons/icon-144x144.png',
          sizes: '144x144',
          type: 'image/png'
        },
        {
          src: '/icons/icon-152x152.png',
          sizes: '152x152',
          type: 'image/png'
        },
        {
          src: '/icons/icon-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: '/icons/icon-384x384.png',
          sizes: '384x384',
          type: 'image/png'
        },
        {
          src: '/icons/icon-512x512.png',
          sizes: '512x512',
          type: 'image/png'
        }
      ],
      categories: ['education', 'productivity'],
      shortcuts: [
        {
          name: 'Dashboard',
          shortName: 'Dashboard',
          description: 'Go to dashboard',
          url: '/dashboard',
          icons: [
            {
              src: '/icons/shortcut-dashboard.png',
              sizes: '96x96',
              type: 'image/png'
            }
          ]
        },
        {
          name: 'Attendance',
          shortName: 'Attendance',
          description: 'Mark attendance',
          url: '/attendance',
          icons: [
            {
              src: '/icons/shortcut-attendance.png',
              sizes: '96x96',
              type: 'image/png'
            }
          ]
        },
        {
          name: 'Grades',
          shortName: 'Grades',
          description: 'View grades',
          url: '/grades',
          icons: [
            {
              src: '/icons/shortcut-grades.png',
              sizes: '96x96',
              type: 'image/png'
            }
          ]
        }
      ]
    }
  }
}

// Offline API Cache Manager
export class OfflineAPICache {
  private static instance: OfflineAPICache
  private storageManager: OfflineStorageManager

  private constructor() {
    this.storageManager = OfflineStorageManager.getInstance()
  }

  static getInstance(): OfflineAPICache {
    if (!OfflineAPICache.instance) {
      OfflineAPICache.instance = new OfflineAPICache()
    }
    return OfflineAPICache.instance
  }

  // Cache API response
  async cacheResponse(url: string, response: any, ttl: number = 3600000): Promise<void> {
    const cacheData = {
      url,
      response,
      timestamp: Date.now(),
      expiresAt: Date.now() + ttl
    }

    await this.storageManager.initialize()
    
    return new Promise((resolve, reject) => {
      const transaction = this.storageManager['db']!.transaction(['cached-responses'], 'readwrite')
      const store = transaction.objectStore('cached-responses')
      const request = store.put(cacheData)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  // Get cached response
  async getCachedResponse(url: string): Promise<any | null> {
    await this.storageManager.initialize()
    
    return new Promise((resolve, reject) => {
      const transaction = this.storageManager['db']!.transaction(['cached-responses'], 'readonly')
      const store = transaction.objectStore('cached-responses')
      const request = store.get(url)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        const result = request.result
        
        if (!result) {
          resolve(null)
          return
        }

        // Check if cache has expired
        if (Date.now() > result.expiresAt) {
          this.removeCachedResponse(url)
          resolve(null)
          return
        }

        resolve(result.response)
      }
    })
  }

  // Remove cached response
  async removeCachedResponse(url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const transaction = this.storageManager['db']!.transaction(['cached-responses'], 'readwrite')
      const store = transaction.objectStore('cached-responses')
      const request = store.delete(url)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  // Clear all cached responses
  async clearCache(): Promise<void> {
    return new Promise((resolve, reject) => {
      const transaction = this.storageManager['db']!.transaction(['cached-responses'], 'readwrite')
      const store = transaction.objectStore('cached-responses')
      const request = store.clear()

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }
}

// Enhanced fetch with offline support
export async function offlineFetch(url: string, options?: RequestInit): Promise<Response> {
  const cache = OfflineAPICache.getInstance()
  
  try {
    // Try network first
    const response = await fetch(url, options)
    
    if (response.ok && options?.method === 'GET') {
      // Cache successful GET responses
      const data = await response.clone().json()
      await cache.cacheResponse(url, data)
    }
    
    return response
  } catch (error) {
    // Network failed, try cache for GET requests
    if (!options?.method || options.method === 'GET') {
      const cachedData = await cache.getCachedResponse(url)
      
      if (cachedData) {
        return new Response(JSON.stringify(cachedData), {
          status: 200,
          statusText: 'OK (Cached)',
          headers: {
            'Content-Type': 'application/json'
          }
        })
      }
    }
    
    throw error
  }
}

export {
  ServiceWorkerManager,
  OfflineStorageManager,
  BackgroundSyncManager,
  PWAManifestGenerator,
  OfflineAPICache,
  PWAConfig,
  OfflineData,
  SyncTask
}
