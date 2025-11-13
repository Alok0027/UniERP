'use client'

import { useState } from 'react'
import { Button } from '@college-erp/ui'

export default function FacultyApiTestPage() {
  const [responses, setResponses] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const testAllApis = async () => {
    setLoading(true)
    setResponses([])
    
    const apiTests = [
      { name: 'Analytics - Classes', url: '/api/analytics?metric=classes' },
      { name: 'Analytics - Students', url: '/api/analytics?metric=students' },
      { name: 'Analytics - Assignments', url: '/api/analytics?metric=assignments' },
      { name: 'Analytics - Attendance', url: '/api/analytics?metric=attendance' },
      { name: 'Today\'s Classes', url: '/api/classes/today' },
      { name: 'Recent Activities', url: '/api/activities/recent' }
    ]

    const results = []

    for (const test of apiTests) {
      try {
        console.log(`🚀 Testing ${test.name}:`, test.url)
        
        const res = await fetch(test.url, { 
          credentials: 'include', 
          cache: 'no-store' 
        })
        
        const data = await res.json()
        
        results.push({
          name: test.name,
          url: test.url,
          status: res.status,
          success: res.ok,
          data: data,
          timestamp: new Date().toISOString()
        })
        
        console.log(`✅ ${test.name} response:`, data)
      } catch (error) {
        results.push({
          name: test.name,
          url: test.url,
          status: 'ERROR',
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
          timestamp: new Date().toISOString()
        })
        
        console.error(`❌ ${test.name} error:`, error)
      }
    }

    setResponses(results)
    setLoading(false)
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Faculty Dashboard API Test</h1>
      
      <div className="mb-6">
        <Button 
          onClick={testAllApis} 
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700"
        >
          {loading ? 'Testing APIs...' : 'Test All Faculty APIs'}
        </Button>
      </div>

      {loading && (
        <div className="flex items-center space-x-2 mb-6">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <span className="text-lg">Running API tests...</span>
        </div>
      )}

      {responses.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">API Test Results:</h2>
          
          {responses.map((response, index) => (
            <div 
              key={index} 
              className={`border rounded-lg p-4 ${
                response.success ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">{response.name}</h3>
                <div className="flex items-center space-x-2">
                  <span 
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      response.success 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {response.status}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(response.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>
              
              <div className="text-sm text-gray-600 mb-2">
                <strong>URL:</strong> {response.url}
              </div>
              
              <div className="bg-white rounded border p-3">
                <pre className="text-xs overflow-auto max-h-40">
                  {JSON.stringify(response.data || response.error, null, 2)}
                </pre>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-8 p-6 bg-blue-50 rounded-lg">
        <h3 className="font-semibold text-blue-900 mb-3">
          🔍 How to See Network Requests:
        </h3>
        <ol className="list-decimal list-inside space-y-2 text-blue-800 text-sm">
          <li>Open Developer Tools (F12)</li>
          <li>Go to the <strong>Network</strong> tab</li>
          <li>Click "Test All Faculty APIs" button above</li>
          <li>Watch for requests to <code>/api/analytics</code>, <code>/api/classes/today</code>, and <code>/api/activities/recent</code></li>
          <li>Click on any request to see headers, response, and timing</li>
        </ol>
        
        <div className="mt-4 p-3 bg-blue-100 rounded">
          <strong>Expected Results:</strong>
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
            <li>All requests should return <span className="font-mono bg-white px-1 rounded">200 OK</span></li>
            <li>Analytics should return <code>value</code> and <code>change</code> fields</li>
            <li>Classes should return array of today's schedule</li>
            <li>Activities should return array of recent faculty actions</li>
            <li>All requests include <code>credentials: 'include'</code> and <code>cache: 'no-store'</code></li>
          </ul>
        </div>
      </div>
    </div>
  )
}
