'use client'

import { useState, useEffect } from 'react'

interface OfflineData {
  id: string
  type: string
  data: any
  timestamp: number
  synced: boolean
}

interface OfflineStorageState {
  isOnline: boolean
  pendingSync: number
  lastSync: Date | null
}

interface OfflineStorageActions {
  saveOffline: (type: string, data: any) => Promise<string>
  getOfflineData: (type?: string) => Promise<OfflineData[]>
  syncData: () => Promise<boolean>
  clearSyncedData: () => Promise<void>
  deleteOfflineData: (id: string) => Promise<boolean>
}

const DB_NAME = 'UniERPOfflineDB'
const DB_VERSION = 1
const STORE_NAME = 'offlineData'

export function useOfflineStorage(): OfflineStorageState & OfflineStorageActions {
  const [isOnline, setIsOnline] = useState(true)
  const [pendingSync, setPendingSync] = useState(0)
  const [lastSync, setLastSync] = useState<Date | null>(null)
  const [db, setDb] = useState<IDBDatabase | null>(null)

  useEffect(() => {
    // Initialize IndexedDB
    initDB()

    // Set initial online status
    setIsOnline(navigator.onLine)

    // Listen for online/offline changes
    const handleOnline = () => {
      setIsOnline(true)
      syncData() // Auto-sync when coming online
    }
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    // Update pending sync count
    updatePendingCount()

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const initDB = async (): Promise<void> => {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        setDb(request.result)
        resolve()
      }

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result
        
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' })
          store.createIndex('type', 'type', { unique: false })
          store.createIndex('timestamp', 'timestamp', { unique: false })
          store.createIndex('synced', 'synced', { unique: false })
        }
      }
    })
  }

  const saveOffline = async (type: string, data: any): Promise<string> => {
    if (!db) throw new Error('Database not initialized')

    const offlineData: OfflineData = {
      id: generateId(),
      type,
      data,
      timestamp: Date.now(),
      synced: false
    }

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      const request = store.add(offlineData)

      request.onsuccess = () => {
        updatePendingCount()
        resolve(offlineData.id)
      }
      request.onerror = () => reject(request.error)
    })
  }

  const getOfflineData = async (type?: string): Promise<OfflineData[]> => {
    if (!db) return []

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readonly')
      const store = transaction.objectStore(STORE_NAME)
      
      let request: IDBRequest
      if (type) {
        const index = store.index('type')
        request = index.getAll(type)
      } else {
        request = store.getAll()
      }

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }

  const syncData = async (): Promise<boolean> => {
    if (!isOnline || !db) return false

    try {
      const unsyncedData = await getUnsyncedData()
      
      for (const item of unsyncedData) {
        try {
          // Send data to server
          const response = await fetch('/api/offline/sync', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              type: item.type,
              data: item.data,
              timestamp: item.timestamp
            })
          })

          if (response.ok) {
            // Mark as synced
            await markAsSynced(item.id)
          }
        } catch (error) {
          console.error('Failed to sync item:', item.id, error)
        }
      }

      setLastSync(new Date())
      updatePendingCount()
      return true
    } catch (error) {
      console.error('Sync failed:', error)
      return false
    }
  }

  const clearSyncedData = async (): Promise<void> => {
    if (!db) return

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      const index = store.index('synced')
      const request = index.openCursor(IDBKeyRange.only(true))

      request.onsuccess = (event) => {
        const cursor = (event.target as IDBRequest).result
        if (cursor) {
          cursor.delete()
          cursor.continue()
        } else {
          updatePendingCount()
          resolve()
        }
      }
      request.onerror = () => reject(request.error)
    })
  }

  const deleteOfflineData = async (id: string): Promise<boolean> => {
    if (!db) return false

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      const request = store.delete(id)

      request.onsuccess = () => {
        updatePendingCount()
        resolve(true)
      }
      request.onerror = () => reject(request.error)
    })
  }

  // Helper functions
  const getUnsyncedData = async (): Promise<OfflineData[]> => {
    if (!db) return []

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readonly')
      const store = transaction.objectStore(STORE_NAME)
      const index = store.index('synced')
      const request = index.getAll(IDBKeyRange.only(false))

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }

  const markAsSynced = async (id: string): Promise<void> => {
    if (!db) return

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      const getRequest = store.get(id)

      getRequest.onsuccess = () => {
        const data = getRequest.result
        if (data) {
          data.synced = true
          const putRequest = store.put(data)
          putRequest.onsuccess = () => resolve()
          putRequest.onerror = () => reject(putRequest.error)
        } else {
          resolve()
        }
      }
      getRequest.onerror = () => reject(getRequest.error)
    })
  }

  const updatePendingCount = async (): Promise<void> => {
    try {
      const unsyncedData = await getUnsyncedData()
      setPendingSync(unsyncedData.length)
    } catch (error) {
      console.error('Failed to update pending count:', error)
    }
  }

  const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  return {
    isOnline,
    pendingSync,
    lastSync,
    saveOffline,
    getOfflineData,
    syncData,
    clearSyncedData,
    deleteOfflineData
  }
}
