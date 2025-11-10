'use client'

import React, { useState, useEffect } from 'react'
import { Scan, CheckCircle, XCircle, Wifi, WifiOff, Book, User, Clock } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
// Alert component not available - using custom styling
import { cn } from '../../../lib/utils'

interface ScanResult {
  id: string
  type: 'book' | 'student'
  rfidTag: string
  title?: string
  studentName?: string
  studentId?: string
  isbn?: string
  status: 'success' | 'error' | 'warning'
  message: string
  timestamp: Date
}

interface RFIDScannerProps {
  onScan?: (result: ScanResult) => void
  onIssueBook?: (bookId: string, studentId: string) => void
  onReturnBook?: (bookId: string, studentId: string) => void
  className?: string
}

export function RFIDScanner({ 
  onScan,
  onIssueBook,
  onReturnBook,
  className 
}: RFIDScannerProps) {
  const [isConnected, setIsConnected] = useState(false)
  const [isScanning, setIsScanning] = useState(false)
  const [scanHistory, setScanHistory] = useState<ScanResult[]>([])
  const [currentBook, setCurrentBook] = useState<ScanResult | null>(null)
  const [currentStudent, setCurrentStudent] = useState<ScanResult | null>(null)
  const [operation, setOperation] = useState<'issue' | 'return' | null>(null)

  useEffect(() => {
    // Simulate RFID reader connection
    const connectReader = () => {
      setTimeout(() => {
        setIsConnected(true)
      }, 2000)
    }
    connectReader()
  }, [])

  const simulateScan = (type: 'book' | 'student') => {
    setIsScanning(true)
    
    setTimeout(() => {
      const mockResult: ScanResult = type === 'book' 
        ? {
            id: `book_${Date.now()}`,
            type: 'book',
            rfidTag: `RF${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
            title: 'Introduction to Computer Science',
            isbn: '978-0123456789',
            status: 'success',
            message: 'Book scanned successfully',
            timestamp: new Date()
          }
        : {
            id: `student_${Date.now()}`,
            type: 'student',
            rfidTag: `ST${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
            studentName: 'John Doe',
            studentId: 'CS2021001',
            status: 'success',
            message: 'Student ID scanned successfully',
            timestamp: new Date()
          }

      setScanHistory(prev => [mockResult, ...prev.slice(0, 9)])
      
      if (type === 'book') {
        setCurrentBook(mockResult)
      } else {
        setCurrentStudent(mockResult)
      }
      
      onScan?.(mockResult)
      setIsScanning(false)
    }, 1500)
  }

  const handleIssueBook = () => {
    if (currentBook && currentStudent) {
      onIssueBook?.(currentBook.id, currentStudent.id)
      
      const issueResult: ScanResult = {
        id: `issue_${Date.now()}`,
        type: 'book',
        rfidTag: 'TRANSACTION',
        title: `Issued: ${currentBook.title} to ${currentStudent.studentName}`,
        status: 'success',
        message: 'Book issued successfully',
        timestamp: new Date()
      }
      
      setScanHistory(prev => [issueResult, ...prev.slice(0, 9)])
      setCurrentBook(null)
      setCurrentStudent(null)
      setOperation(null)
    }
  }

  const handleReturnBook = () => {
    if (currentBook && currentStudent) {
      onReturnBook?.(currentBook.id, currentStudent.id)
      
      const returnResult: ScanResult = {
        id: `return_${Date.now()}`,
        type: 'book',
        rfidTag: 'TRANSACTION',
        title: `Returned: ${currentBook.title} by ${currentStudent.studentName}`,
        status: 'success',
        message: 'Book returned successfully',
        timestamp: new Date()
      }
      
      setScanHistory(prev => [returnResult, ...prev.slice(0, 9)])
      setCurrentBook(null)
      setCurrentStudent(null)
      setOperation(null)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'error': return <XCircle className="h-4 w-4 text-red-600" />
      case 'warning': return <Clock className="h-4 w-4 text-yellow-600" />
      default: return <Scan className="h-4 w-4" />
    }
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">RFID Scanner</h2>
          <p className="text-gray-600">Scan books and student IDs for library operations</p>
        </div>
        <div className="flex items-center gap-2">
          {isConnected ? (
            <Badge className="bg-green-100 text-green-800">
              <Wifi className="h-3 w-3 mr-1" />
              Connected
            </Badge>
          ) : (
            <Badge className="bg-red-100 text-red-800">
              <WifiOff className="h-3 w-3 mr-1" />
              Disconnected
            </Badge>
          )}
        </div>
      </div>

      {/* Connection Status */}
      {!isConnected && (
        <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
          <WifiOff className="h-4 w-4" />
          <span>RFID reader is not connected. Please check the hardware connection.</span>
        </div>
      )}

      {/* Scanner Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scanning Controls */}
        <Card>
          <CardHeader>
            <CardTitle>Scanner Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Button 
                onClick={() => simulateScan('book')}
                disabled={!isConnected || isScanning}
                className="h-20 flex flex-col gap-2"
              >
                <Book className="h-6 w-6" />
                {isScanning ? 'Scanning...' : 'Scan Book'}
              </Button>
              <Button 
                onClick={() => simulateScan('student')}
                disabled={!isConnected || isScanning}
                variant="outline"
                className="h-20 flex flex-col gap-2"
              >
                <User className="h-6 w-6" />
                {isScanning ? 'Scanning...' : 'Scan Student ID'}
              </Button>
            </div>

            {isScanning && (
              <div className="flex items-center justify-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-2">Scanning RFID tag...</span>
              </div>
            )}

            {/* Operation Buttons */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
              <Button 
                onClick={() => setOperation('issue')}
                disabled={!currentBook || !currentStudent}
                className="bg-green-600 hover:bg-green-700"
              >
                Issue Book
              </Button>
              <Button 
                onClick={() => setOperation('return')}
                disabled={!currentBook || !currentStudent}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Return Book
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Current Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Current Selection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Selected Book */}
            <div className="p-4 border rounded-lg">
              <h4 className="font-normal mb-2">Selected Book</h4>
              {currentBook ? (
                <div className="space-y-2">
                  <p className="font-normal">{currentBook.title}</p>
                  <p className="text-sm text-gray-600">ISBN: {currentBook.isbn}</p>
                  <p className="text-sm text-gray-600">RFID: {currentBook.rfidTag}</p>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No book selected</p>
              )}
            </div>

            {/* Selected Student */}
            <div className="p-4 border rounded-lg">
              <h4 className="font-normal mb-2">Selected Student</h4>
              {currentStudent ? (
                <div className="space-y-2">
                  <p className="font-normal">{currentStudent.studentName}</p>
                  <p className="text-sm text-gray-600">ID: {currentStudent.studentId}</p>
                  <p className="text-sm text-gray-600">RFID: {currentStudent.rfidTag}</p>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No student selected</p>
              )}
            </div>

            {/* Action Confirmation */}
            {operation && currentBook && currentStudent && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-normal mb-2">Confirm {operation === 'issue' ? 'Issue' : 'Return'}</h4>
                <p className="text-sm mb-3">
                  {operation === 'issue' ? 'Issue' : 'Return'} "{currentBook.title}" 
                  {operation === 'issue' ? ' to ' : ' from '} {currentStudent.studentName}?
                </p>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    onClick={operation === 'issue' ? handleIssueBook : handleReturnBook}
                  >
                    Confirm
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setOperation(null)}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Scan History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Scans</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {scanHistory.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No scans yet</p>
            ) : (
              scanHistory.map((scan) => (
                <div key={scan.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(scan.status)}
                    <div>
                      <p className="font-normal text-sm">
                        {scan.title || scan.studentName || 'Unknown'}
                      </p>
                      <p className="text-xs text-gray-600">{scan.message}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">
                      {scan.timestamp.toLocaleTimeString()}
                    </p>
                    <Badge variant="outline" className="text-xs">
                      {scan.type}
                    </Badge>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
