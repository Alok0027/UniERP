'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { usePWA } from '../../hooks/usePWA'
import { useNotifications } from '../../hooks/useNotifications'
import { useOfflineStorage } from '../../hooks/useOfflineStorage'

interface PWAContextType {
  // PWA State
  isInstallable: boolean
  isInstalled: boolean
  isOnline: boolean
  isSupported: boolean
  
  // Notification State
  notificationPermission: NotificationPermission
  notificationSupported: boolean
  subscription: PushSubscription | null
  
  // Offline State
  pendingSync: number
  lastSync: Date | null
  
  // Actions
  installApp: () => Promise<void>
  enableNotifications: () => Promise<void>
  syncOfflineData: () => Promise<boolean>
  showInstallPrompt: () => void
  hideInstallPrompt: () => void
}

const PWAContext = createContext<PWAContextType | undefined>(undefined)

interface PWAProviderProps {
  children: React.ReactNode
}

export function PWAProvider({ children }: PWAProviderProps) {
  const pwa = usePWA()
  const notifications = useNotifications()
  const offlineStorage = useOfflineStorage()
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('PWA: Service Worker registered successfully:', registration)
          setIsInitialized(true)
        })
        .catch((error) => {
          console.error('PWA: Service Worker registration failed:', error)
          setIsInitialized(true)
        })
    } else {
      setIsInitialized(true)
    }

    // Listen for app updates
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload()
      })
    }
  }, [])

  const installApp = async () => {
    await pwa.install()
  }

  const enableNotifications = async () => {
    const permission = await notifications.requestPermission()
    if (permission === 'granted') {
      await notifications.subscribe()
    }
  }

  const syncOfflineData = async () => {
    return await offlineStorage.syncData()
  }

  const contextValue: PWAContextType = {
    // PWA State
    isInstallable: pwa.isInstallable,
    isInstalled: pwa.isInstalled,
    isOnline: pwa.isOnline,
    isSupported: pwa.isSupported,
    
    // Notification State
    notificationPermission: notifications.permission,
    notificationSupported: notifications.isSupported,
    subscription: notifications.subscription,
    
    // Offline State
    pendingSync: offlineStorage.pendingSync,
    lastSync: offlineStorage.lastSync,
    
    // Actions
    installApp,
    enableNotifications,
    syncOfflineData,
    showInstallPrompt: pwa.showInstallPrompt,
    hideInstallPrompt: pwa.hideInstallPrompt
  }

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <PWAContext.Provider value={contextValue}>
      {children}
    </PWAContext.Provider>
  )
}

export function usePWAContext() {
  const context = useContext(PWAContext)
  if (context === undefined) {
    throw new Error('usePWAContext must be used within a PWAProvider')
  }
  return context
}
