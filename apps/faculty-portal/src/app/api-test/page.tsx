'use client'

import { useState } from 'react'
import { Button } from '@college-erp/ui'

export default function ApiTestPage() {
  const [response, setResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const testApi = async (metric?: string) => {
    setLoading(true)
    try {
      const url = metric 
        ? `/api/analytics-mock?metric=${metric}`
        : '/api/analytics-mock'
      
      console.log('🚀 Testing API:', url)
      
      const res = await fetch(url)
      const data = await res.json()
      setResponse({ endpoint: url, status: res.status, data })
      
      console.log('✅ API Response:', data)
    } catch (error) {
      const endpoint = metric 
        ? `/api/analytics-mock?metric=${metric}`
        : '/api/analytics-mock'
      setResponse({ 
        endpoint, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Faculty Portal API Test</h1>
      
      <div className="space-y-4 mb-6">
        <Button onClick={() => testApi()} disabled={loading}>
          Test All Analytics
        </Button>
        <Button onClick={() => testApi('classes')} disabled={loading}>
          Test Classes Metric
        </Button>
        <Button onClick={() => testApi('students')} disabled={loading}>
          Test Students Metric
        </Button>
        <Button onClick={() => testApi('assignments')} disabled={loading}>
          Test Assignments Metric
        </Button>
        <Button onClick={() => testApi('attendance')} disabled={loading}>
          Test Attendance Metric
        </Button>
      </div>

      {loading && (
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
          <span>Loading...</span>
        </div>
      )}

      {response && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">API Response:</h2>
          <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-sm">
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}
      
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-semibold text-blue-900 mb-2">
          🔍 How to See Network Requests:
        </h3>
        <ol className="list-decimal list-inside space-y-1 text-blue-800 text-sm">
          <li>Open Developer Tools (F12)</li>
          <li>Go to the <strong>Network</strong> tab</li>
          <li>Click any test button above</li>
          <li>Look for requests to <code>/api/analytics-mock</code></li>
        </ol>
      </div>
    </div>
  )
}
