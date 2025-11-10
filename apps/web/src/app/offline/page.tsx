import Link from 'next/link'
import { Button } from '@college-erp/ui'
import { WifiOff, RefreshCw, Home, GraduationCap } from 'lucide-react'

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <GraduationCap className="h-12 w-12 text-blue-600 mr-3" />
          <span className="text-2xl font-medium text-gray-900">UniERP</span>
        </div>

        {/* Offline Icon */}
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <WifiOff className="h-12 w-12 text-gray-400" />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-medium text-gray-900 mb-4">
          You're Offline
        </h1>

        {/* Description */}
        <p className="text-gray-600 mb-8 leading-relaxed">
          It looks like you've lost your internet connection. Don't worry - you can still access 
          some features of UniERP while offline. Your data will sync automatically when you're back online.
        </p>

        {/* Offline Features */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8 text-left">
          <h3 className="font-semibold text-gray-900 mb-4">Available Offline:</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
              View cached dashboard data
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
              Access previously loaded modules
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
              Browse offline content
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
              Save data locally (syncs when online)
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Button 
            onClick={() => window.location.reload()} 
            className="w-full"
            size="lg"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
          
          <Link href="/" className="block">
            <Button variant="outline" className="w-full" size="lg">
              <Home className="h-4 w-4 mr-2" />
              Go to Homepage
            </Button>
          </Link>
        </div>

        {/* Connection Status */}
        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            <span className="font-normal">Connection Status:</span> Offline
          </p>
          <p className="text-xs text-yellow-600 mt-1">
            We'll automatically reconnect when your internet is back
          </p>
        </div>

        {/* Tips */}
        <div className="mt-6 text-xs text-gray-500">
          <p>💡 Tip: Check your WiFi connection or mobile data</p>
        </div>
      </div>
    </div>
  )
}
