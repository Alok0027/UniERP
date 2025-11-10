'use client'

import { useState } from 'react'
import { 
  PWAInstallPrompt, 
  PWAStatusIndicator, 
  PWAFeatures,
  NotificationCenter,
  MobileNavigation,
  MobileHeader,
  TouchButton,
  TouchInput,
  TouchSelect,
  SwipeableCard,
  PullToRefresh
} from '@college-erp/ui'
import { 
  usePWA, 
  useNotifications, 
  useOfflineStorage,
  useToast
} from '@college-erp/ui'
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
  RefreshCw
} from 'lucide-react'

export default function PWATestPage() {
  const pwa = usePWA()
  const notifications = useNotifications()
  const offlineStorage = useOfflineStorage()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState('home')
  const [testInput, setTestInput] = useState('')
  const [testSelect, setTestSelect] = useState('')

  const handleRefresh = async () => {
    await new Promise(resolve => setTimeout(resolve, 2000))
    toast({
      title: "Refreshed!",
      description: "Content has been updated"
    })
  }

  const handleSwipeLeft = () => {
    toast({
      title: "Swiped Left!",
      description: "You swiped the card to the left"
    })
  }

  const handleSwipeRight = () => {
    toast({
      title: "Swiped Right!",
      description: "You swiped the card to the right"
    })
  }

  const testOfflineStorage = async () => {
    try {
      const id = await offlineStorage.saveOffline('test', { 
        message: 'Test data', 
        timestamp: new Date().toISOString() 
      })
      toast({
        title: "Data Saved Offline!",
        description: `Saved with ID: ${id}`
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save offline data"
      })
    }
  }

  const testNotification = () => {
    if (notifications.permission === 'granted') {
      notifications.sendNotification('Test Notification', {
        body: 'This is a test notification from UniERP PWA!',
        icon: '/icons/icon-192x192.png'
      })
    } else {
      toast({
        title: "Enable Notifications",
        description: "Please enable notifications first"
      })
    }
  }

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: 3 },
    { id: 'profile', label: 'Profile', icon: User }
  ]

  const selectOptions = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <MobileHeader
        title="PWA Test Page"
        leftAction={{
          icon: Menu,
          onClick: () => toast({ title: "Menu", description: "Menu clicked" })
        }}
        rightAction={{
          icon: Settings,
          onClick: () => toast({ title: "Settings", description: "Settings clicked" })
        }}
      />

      {/* Main Content */}
      <div className="pt-16 pb-20 px-4 space-y-6">
        {/* PWA Status Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-medium mb-4">PWA Status</h2>
          <PWAStatusIndicator className="mb-4" />
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              {pwa.isOnline ? (
                <Wifi className="h-4 w-4 text-green-600" />
              ) : (
                <WifiOff className="h-4 w-4 text-red-600" />
              )}
              <span>{pwa.isOnline ? 'Online' : 'Offline'}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Smartphone className="h-4 w-4 text-blue-600" />
              <span>{pwa.isInstalled ? 'Installed' : 'Not Installed'}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Bell className="h-4 w-4 text-purple-600" />
              <span>Notifications: {notifications.permission}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <RefreshCw className="h-4 w-4 text-orange-600" />
              <span>Pending Sync: {offlineStorage.pendingSync}</span>
            </div>
          </div>
        </div>

        {/* PWA Features */}
        <PWAFeatures />

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-medium mb-4">Test PWA Features</h2>
          <div className="space-y-3">
            {pwa.isInstallable && (
              <TouchButton
                onClick={pwa.install}
                className="w-full"
              >
                <Download className="h-4 w-4 mr-2" />
                Install PWA
              </TouchButton>
            )}
            
            <TouchButton
              onClick={notifications.requestPermission}
              variant="secondary"
              className="w-full"
            >
              <Bell className="h-4 w-4 mr-2" />
              Enable Notifications
            </TouchButton>
            
            <TouchButton
              onClick={testNotification}
              variant="outline"
              className="w-full"
            >
              Send Test Notification
            </TouchButton>
            
            <TouchButton
              onClick={testOfflineStorage}
              variant="ghost"
              className="w-full"
            >
              Test Offline Storage
            </TouchButton>
          </div>
        </div>

        {/* Mobile Components Demo */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-medium mb-4">Mobile Components</h2>
          
          <div className="space-y-4">
            <TouchInput
              label="Touch Input"
              placeholder="Type something..."
              value={testInput}
              onChange={setTestInput}
            />
            
            <TouchSelect
              options={selectOptions}
              value={testSelect}
              onChange={setTestSelect}
              placeholder="Select an option"
            />
          </div>
        </div>

        {/* Swipeable Card Demo */}
        <SwipeableCard
          onSwipeLeft={handleSwipeLeft}
          onSwipeRight={handleSwipeRight}
          className="p-6"
        >
          <h3 className="text-lg font-semibold mb-2">Swipeable Card</h3>
          <p className="text-gray-600">
            Swipe left or right on this card to test gesture support!
          </p>
        </SwipeableCard>

        {/* Pull to Refresh Demo */}
        <PullToRefresh onRefresh={handleRefresh}>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-2">Pull to Refresh</h3>
            <p className="text-gray-600">
              Pull down on this area to test the refresh functionality!
            </p>
            <div className="mt-4 space-y-2">
              {Array.from({ length: 5 }, (_, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded">
                  Item {i + 1} - Last updated: {new Date().toLocaleTimeString()}
                </div>
              ))}
            </div>
          </div>
        </PullToRefresh>

        {/* Notification Center */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-medium mb-4">Notification Center</h2>
          <NotificationCenter />
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileNavigation
        items={navItems}
        activeItem={activeTab}
        onItemClick={(item) => {
          setActiveTab(item.id)
          toast({
            title: `${item.label} Selected`,
            description: `You clicked on ${item.label}`
          })
        }}
      />

      {/* PWA Install Prompt */}
      <PWAInstallPrompt />
    </div>
  )
}
