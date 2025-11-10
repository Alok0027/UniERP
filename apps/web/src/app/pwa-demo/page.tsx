'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Download, 
  Bell, 
  Wifi, 
  WifiOff, 
  Smartphone, 
  Home, 
  Search, 
  User,
  Settings,
  Menu,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  X
} from 'lucide-react'

export default function PWADemoPage() {
  const [isOnline, setIsOnline] = useState(true)
  const [isInstallable, setIsInstallable] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default')
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    // Check online status
    setIsOnline(navigator.onLine)
    
    // Check if installed
    setIsInstalled(window.matchMedia('(display-mode: standalone)').matches)
    
    // Check notification permission
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission)
    }

    // Listen for install prompt
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setIsInstallable(true)
    }

    // Listen for online/offline
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const showToastMessage = (message: string) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleInstall = async () => {
    if (!deferredPrompt) return

    try {
      await deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      
      if (outcome === 'accepted') {
        setIsInstalled(true)
        setIsInstallable(false)
        showToastMessage('App installed successfully!')
      }
      
      setDeferredPrompt(null)
    } catch (error) {
      showToastMessage('Installation failed')
    }
  }

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      showToastMessage('Notifications not supported')
      return
    }

    try {
      const permission = await Notification.requestPermission()
      setNotificationPermission(permission)
      if (permission === 'granted') {
        showToastMessage('Notifications enabled!')
      }
    } catch (error) {
      showToastMessage('Failed to enable notifications')
    }
  }

  const sendTestNotification = () => {
    if (notificationPermission === 'granted') {
      new Notification('UniERP PWA Test', {
        body: 'This is a test notification from your PWA!',
        icon: '/favicon.ico'
      })
      showToastMessage('Test notification sent!')
    } else {
      showToastMessage('Please enable notifications first')
    }
  }

  const testOfflineStorage = () => {
    try {
      localStorage.setItem('pwa-test', JSON.stringify({
        message: 'Test offline data',
        timestamp: new Date().toISOString()
      }))
      showToastMessage('Data saved offline!')
    } catch (error) {
      showToastMessage('Failed to save offline data')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Smartphone className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-medium text-gray-900">PWA Demo</span>
            </Link>
            <nav className="flex space-x-4">
              <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                Back to Home
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* PWA Status */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-medium mb-6">PWA Status & Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 border rounded-lg">
              {isOnline ? (
                <Wifi className="h-8 w-8 text-green-600 mx-auto mb-2" />
              ) : (
                <WifiOff className="h-8 w-8 text-red-600 mx-auto mb-2" />
              )}
              <h3 className="font-semibold">Connection</h3>
              <p className="text-sm text-gray-600">{isOnline ? 'Online' : 'Offline'}</p>
            </div>

            <div className="text-center p-4 border rounded-lg">
              <Smartphone className={`h-8 w-8 mx-auto mb-2 ${isInstalled ? 'text-green-600' : 'text-gray-400'}`} />
              <h3 className="font-semibold">Installation</h3>
              <p className="text-sm text-gray-600">{isInstalled ? 'Installed' : 'Not Installed'}</p>
            </div>

            <div className="text-center p-4 border rounded-lg">
              <Bell className={`h-8 w-8 mx-auto mb-2 ${
                notificationPermission === 'granted' ? 'text-green-600' : 
                notificationPermission === 'denied' ? 'text-red-600' : 'text-yellow-600'
              }`} />
              <h3 className="font-semibold">Notifications</h3>
              <p className="text-sm text-gray-600 capitalize">{notificationPermission}</p>
            </div>

            <div className="text-center p-4 border rounded-lg">
              <RefreshCw className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-semibold">Service Worker</h3>
              <p className="text-sm text-gray-600">
                {'serviceWorker' in navigator ? 'Supported' : 'Not Supported'}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-medium mb-6">Test PWA Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {isInstallable && (
              <button
                onClick={handleInstall}
                className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="h-5 w-5 mr-2" />
                Install PWA
              </button>
            )}
            
            <button
              onClick={requestNotificationPermission}
              className="flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Bell className="h-5 w-5 mr-2" />
              Enable Notifications
            </button>
            
            <button
              onClick={sendTestNotification}
              className="flex items-center justify-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Bell className="h-5 w-5 mr-2" />
              Send Test Notification
            </button>
            
            <button
              onClick={testOfflineStorage}
              className="flex items-center justify-center px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              <RefreshCw className="h-5 w-5 mr-2" />
              Test Offline Storage
            </button>
          </div>
        </div>

        {/* PWA Features Info */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-medium mb-6">PWA Features Implemented</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-green-700">✅ Completed Features</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  Web App Manifest
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  Service Worker
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  Offline Functionality
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  Push Notifications
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  Install Prompts
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  Mobile Optimization
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-3 text-blue-700">📱 Mobile Components</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                  Touch-Optimized UI
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                  Mobile Navigation
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                  Swipe Gestures
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                  Pull to Refresh
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                  Safe Area Support
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                  Responsive Design
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-medium text-blue-900 mb-4">How to Test PWA Features</h2>
          <div className="space-y-3 text-sm text-blue-800">
            <p><strong>1. Install as PWA:</strong> Click "Install PWA" button when it appears (may take a few seconds)</p>
            <p><strong>2. Test Offline:</strong> Go to Chrome DevTools → Network → Check "Offline" and refresh</p>
            <p><strong>3. Enable Notifications:</strong> Click "Enable Notifications" and allow when prompted</p>
            <p><strong>4. Mobile Testing:</strong> Use Chrome DevTools mobile emulation or test on actual mobile device</p>
            <p><strong>5. Service Worker:</strong> Check Chrome DevTools → Application → Service Workers</p>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center">
          <CheckCircle className="h-5 w-5 mr-2" />
          {toastMessage}
          <button
            onClick={() => setShowToast(false)}
            className="ml-4 text-white hover:text-gray-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
