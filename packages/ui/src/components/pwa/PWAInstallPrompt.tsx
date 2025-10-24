'use client'

import React, { useState, useEffect } from 'react'
import { Download, X, Smartphone, Monitor, Wifi, WifiOff } from 'lucide-react'
import { usePWA } from '../../hooks/usePWA'
import { useNotifications } from '../../hooks/useNotifications'
import { cn } from '../../lib/utils'

interface PWAInstallPromptProps {
  className?: string
}

export function PWAInstallPrompt({ className }: PWAInstallPromptProps) {
  const { isInstallable, isInstalled, install, hideInstallPrompt } = usePWA()
  const [showPrompt, setShowPrompt] = useState(false)

  useEffect(() => {
    // Show prompt after a delay if installable and not installed
    if (isInstallable && !isInstalled) {
      const timer = setTimeout(() => {
        setShowPrompt(true)
      }, 3000) // Show after 3 seconds

      return () => clearTimeout(timer)
    }
  }, [isInstallable, isInstalled])

  if (!showPrompt || !isInstallable || isInstalled) {
    return null
  }

  const handleInstall = async () => {
    await install()
    setShowPrompt(false)
  }

  const handleDismiss = () => {
    setShowPrompt(false)
    hideInstallPrompt()
  }

  return (
    <div className={cn(
      "fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-sm",
      "bg-white rounded-lg shadow-lg border border-gray-200 p-4",
      "animate-in slide-in-from-bottom-4 duration-300",
      className
    )}>
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Download className="h-5 w-5 text-blue-600" />
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-gray-900">
            Install UniERP App
          </h3>
          <p className="text-xs text-gray-600 mt-1">
            Get quick access and offline features by installing our app
          </p>
          
          <div className="flex space-x-2 mt-3">
            <button
              onClick={handleInstall}
              className="flex-1 bg-blue-600 text-white text-xs font-medium py-2 px-3 rounded-md hover:bg-blue-700 transition-colors"
            >
              Install
            </button>
            <button
              onClick={handleDismiss}
              className="flex-1 bg-gray-100 text-gray-700 text-xs font-medium py-2 px-3 rounded-md hover:bg-gray-200 transition-colors"
            >
              Not Now
            </button>
          </div>
        </div>
        
        <button
          onClick={handleDismiss}
          className="flex-shrink-0 p-1 text-gray-400 hover:text-gray-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

interface PWAStatusIndicatorProps {
  className?: string
}

export function PWAStatusIndicator({ className }: PWAStatusIndicatorProps) {
  const { isInstalled, isOnline } = usePWA()
  const { permission, isSupported } = useNotifications()

  if (!isInstalled) return null

  return (
    <div className={cn(
      "flex items-center space-x-2 text-xs text-gray-600",
      className
    )}>
      {/* Installation Status */}
      <div className="flex items-center space-x-1">
        <Smartphone className="h-3 w-3 text-green-600" />
        <span>App Installed</span>
      </div>

      {/* Online Status */}
      <div className="flex items-center space-x-1">
        {isOnline ? (
          <>
            <Wifi className="h-3 w-3 text-green-600" />
            <span>Online</span>
          </>
        ) : (
          <>
            <WifiOff className="h-3 w-3 text-red-600" />
            <span>Offline</span>
          </>
        )}
      </div>

      {/* Notification Status */}
      {isSupported && (
        <div className="flex items-center space-x-1">
          <div className={cn(
            "w-2 h-2 rounded-full",
            permission === 'granted' ? 'bg-green-600' : 
            permission === 'denied' ? 'bg-red-600' : 'bg-yellow-600'
          )} />
          <span>
            {permission === 'granted' ? 'Notifications On' :
             permission === 'denied' ? 'Notifications Off' : 'Notifications Pending'}
          </span>
        </div>
      )}
    </div>
  )
}

interface PWAFeaturesProps {
  className?: string
}

export function PWAFeatures({ className }: PWAFeaturesProps) {
  const { isSupported, isInstalled } = usePWA()

  if (!isSupported) {
    return (
      <div className={cn(
        "bg-yellow-50 border border-yellow-200 rounded-lg p-4",
        className
      )}>
        <h3 className="text-sm font-semibold text-yellow-800 mb-2">
          Limited Mobile Features
        </h3>
        <p className="text-xs text-yellow-700">
          Your browser doesn't support all PWA features. Consider using a modern browser for the best experience.
        </p>
      </div>
    )
  }

  const features = [
    {
      title: 'Offline Access',
      description: 'Use the app even without internet connection',
      available: true
    },
    {
      title: 'Push Notifications',
      description: 'Get notified about important updates',
      available: true
    },
    {
      title: 'Home Screen Install',
      description: 'Add to your device home screen for quick access',
      available: true
    },
    {
      title: 'Background Sync',
      description: 'Data syncs automatically when you come online',
      available: true
    },
    {
      title: 'Native-like Experience',
      description: 'App-like interface and navigation',
      available: isInstalled
    }
  ]

  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-lg font-semibold text-gray-900">
        Mobile App Features
      </h3>
      
      <div className="grid gap-3">
        {features.map((feature, index) => (
          <div
            key={index}
            className={cn(
              "flex items-start space-x-3 p-3 rounded-lg border",
              feature.available 
                ? "bg-green-50 border-green-200" 
                : "bg-gray-50 border-gray-200"
            )}
          >
            <div className={cn(
              "w-2 h-2 rounded-full mt-2 flex-shrink-0",
              feature.available ? "bg-green-600" : "bg-gray-400"
            )} />
            <div>
              <h4 className="text-sm font-medium text-gray-900">
                {feature.title}
              </h4>
              <p className="text-xs text-gray-600 mt-1">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {!isInstalled && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-blue-800 mb-2">
            Install for Full Experience
          </h4>
          <p className="text-xs text-blue-700 mb-3">
            Install the UniERP app to unlock all features and get the best mobile experience.
          </p>
          <PWAInstallButton />
        </div>
      )}
    </div>
  )
}

interface PWAInstallButtonProps {
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function PWAInstallButton({ 
  variant = 'primary', 
  size = 'md',
  className 
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, install } = usePWA()

  if (!isInstallable || isInstalled) {
    return null
  }

  const baseClasses = "inline-flex items-center justify-center font-medium rounded-lg transition-colors"
  
  const variantClasses = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200"
  }

  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base"
  }

  return (
    <button
      onClick={install}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      <Download className="h-4 w-4 mr-2" />
      Install App
    </button>
  )
}
