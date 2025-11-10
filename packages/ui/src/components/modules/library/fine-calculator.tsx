'use client'

import React, { useState } from 'react'
import { Calculator, AlertTriangle, DollarSign, Calendar, Clock, CheckCircle } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { cn } from '../../../lib/utils'

interface FineRule {
  id: string
  name: string
  type: 'per_day' | 'flat_rate' | 'progressive'
  amount: number
  maxAmount?: number
  gracePeriod: number
  bookCategory?: string
  userType?: string
}

interface OverdueItem {
  id: string
  bookTitle: string
  isbn: string
  studentName: string
  studentId: string
  issueDate: Date
  dueDate: Date
  returnDate?: Date
  daysOverdue: number
  fineAmount: number
  status: 'overdue' | 'returned' | 'waived'
  category: string
}

interface FineCalculatorProps {
  fineRules?: FineRule[]
  overdueItems?: OverdueItem[]
  onCalculateFine?: (itemId: string) => void
  onWaiveFine?: (itemId: string) => void
  onCollectFine?: (itemId: string, amount: number) => void
  className?: string
}

export function FineCalculator({ 
  fineRules = [],
  overdueItems = [],
  onCalculateFine,
  onWaiveFine,
  onCollectFine,
  className 
}: FineCalculatorProps) {
  const [selectedRule, setSelectedRule] = useState<string>('')
  const [customAmount, setCustomAmount] = useState<number>(0)
  const [filterStatus, setFilterStatus] = useState<'all' | 'overdue' | 'returned' | 'waived'>('all')
  const [bulkAction, setBulkAction] = useState<string>('')
  const [selectedItems, setSelectedItems] = useState<string[]>([])

  // Default fine rules if none provided
  const defaultRules: FineRule[] = [
    {
      id: 'standard',
      name: 'Standard Books',
      type: 'per_day',
      amount: 2,
      maxAmount: 100,
      gracePeriod: 3,
      bookCategory: 'standard'
    },
    {
      id: 'reference',
      name: 'Reference Books',
      type: 'per_day',
      amount: 5,
      maxAmount: 200,
      gracePeriod: 1,
      bookCategory: 'reference'
    },
    {
      id: 'rare',
      name: 'Rare Books',
      type: 'progressive',
      amount: 10,
      maxAmount: 500,
      gracePeriod: 0,
      bookCategory: 'rare'
    }
  ]

  const rules = fineRules.length > 0 ? fineRules : defaultRules

  // Mock data if none provided
  const mockOverdueItems: OverdueItem[] = [
    {
      id: '1',
      bookTitle: 'Introduction to Algorithms',
      isbn: '978-0262033848',
      studentName: 'John Doe',
      studentId: 'CS2021001',
      issueDate: new Date('2024-01-15'),
      dueDate: new Date('2024-02-15'),
      daysOverdue: 15,
      fineAmount: 30,
      status: 'overdue',
      category: 'standard'
    },
    {
      id: '2',
      bookTitle: 'Database Systems Concepts',
      isbn: '978-0073523323',
      studentName: 'Jane Smith',
      studentId: 'CS2021002',
      issueDate: new Date('2024-01-10'),
      dueDate: new Date('2024-02-10'),
      returnDate: new Date('2024-02-25'),
      daysOverdue: 15,
      fineAmount: 30,
      status: 'returned',
      category: 'standard'
    }
  ]

  const items = overdueItems.length > 0 ? overdueItems : mockOverdueItems

  const filteredItems = items.filter(item => {
    if (filterStatus === 'all') return true
    return item.status === filterStatus
  })

  const calculateFine = (item: OverdueItem, rule: FineRule): number => {
    const effectiveDays = Math.max(0, item.daysOverdue - rule.gracePeriod)
    
    if (effectiveDays <= 0) return 0

    let fine = 0
    switch (rule.type) {
      case 'per_day':
        fine = effectiveDays * rule.amount
        break
      case 'flat_rate':
        fine = rule.amount
        break
      case 'progressive':
        // Progressive: first 7 days normal rate, then double
        const normalDays = Math.min(effectiveDays, 7)
        const extraDays = Math.max(0, effectiveDays - 7)
        fine = (normalDays * rule.amount) + (extraDays * rule.amount * 2)
        break
    }

    return rule.maxAmount ? Math.min(fine, rule.maxAmount) : fine
  }

  const totalFines = filteredItems.reduce((acc, item) => acc + item.fineAmount, 0)
  const totalOverdue = items.filter(item => item.status === 'overdue').length
  const totalCollected = items.filter(item => item.status === 'returned').reduce((acc, item) => acc + item.fineAmount, 0)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'overdue': return 'bg-red-100 text-red-800'
      case 'returned': return 'bg-green-100 text-green-800'
      case 'waived': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleBulkAction = () => {
    if (bulkAction && selectedItems.length > 0) {
      selectedItems.forEach(itemId => {
        if (bulkAction === 'waive') {
          onWaiveFine?.(itemId)
        } else if (bulkAction === 'calculate') {
          onCalculateFine?.(itemId)
        }
      })
      setSelectedItems([])
      setBulkAction('')
    }
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Fine Calculator</h2>
          <p className="text-gray-600">Manage library fines and penalties</p>
        </div>
        <Button>
          <Calculator className="h-4 w-4 mr-2" />
          Recalculate All
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Overdue</p>
                <p className="text-2xl font-medium text-red-600">{totalOverdue}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Pending Fines</p>
                <p className="text-2xl font-medium">₹{totalFines.toFixed(2)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Collected</p>
                <p className="text-2xl font-medium text-green-600">₹{totalCollected.toFixed(2)}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Avg Fine</p>
                <p className="text-2xl font-medium">₹{items.length > 0 ? (totalFines / items.length).toFixed(2) : '0.00'}</p>
              </div>
              <Calculator className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fine Rules */}
      <Card>
        <CardHeader>
          <CardTitle>Fine Rules</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {rules.map((rule) => (
              <div key={rule.id} className="p-4 border rounded-lg">
                <h4 className="font-normal mb-2">{rule.name}</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>Rate: ₹{rule.amount} {rule.type === 'per_day' ? 'per day' : rule.type === 'flat_rate' ? 'flat' : 'progressive'}</p>
                  <p>Grace Period: {rule.gracePeriod} days</p>
                  {rule.maxAmount && <p>Max Fine: ₹{rule.maxAmount}</p>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters and Bulk Actions */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-4">
              <Select value={filterStatus} onValueChange={(value: any) => setFilterStatus(value)}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Items</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="returned">Returned</SelectItem>
                  <SelectItem value="waived">Waived</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {selectedItems.length > 0 && (
              <div className="flex gap-2 items-center">
                <span className="text-sm text-gray-600">{selectedItems.length} selected</span>
                <Select value={bulkAction} onValueChange={setBulkAction}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Bulk Action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="calculate">Recalculate</SelectItem>
                    <SelectItem value="waive">Waive Fines</SelectItem>
                  </SelectContent>
                </Select>
                <Button size="sm" onClick={handleBulkAction}>
                  Apply
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Overdue Items */}
      <Card>
        <CardHeader>
          <CardTitle>Overdue Items & Fines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredItems.map((item) => (
              <div key={item.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedItems(prev => [...prev, item.id])
                        } else {
                          setSelectedItems(prev => prev.filter(id => id !== item.id))
                        }
                      }}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-normal">{item.bookTitle}</h4>
                        <Badge className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div>
                          <p className="font-normal">Student</p>
                          <p>{item.studentName}</p>
                          <p>{item.studentId}</p>
                        </div>
                        <div>
                          <p className="font-normal">Issue Date</p>
                          <p>{item.issueDate.toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="font-normal">Due Date</p>
                          <p>{item.dueDate.toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="font-normal">Days Overdue</p>
                          <p className="text-red-600 font-medium">{item.daysOverdue} days</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-medium text-red-600 mb-2">
                      ₹{item.fineAmount.toFixed(2)}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => onCalculateFine?.(item.id)}>
                        <Calculator className="h-3 w-3 mr-1" />
                        Recalculate
                      </Button>
                      {item.status === 'overdue' && (
                        <>
                          <Button size="sm" onClick={() => onCollectFine?.(item.id, item.fineAmount)}>
                            Collect
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => onWaiveFine?.(item.id)}>
                            Waive
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-normal text-gray-900 mb-2">No items found</h3>
              <p className="text-gray-500">No overdue items match your current filter.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
