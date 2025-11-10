'use client'

import React, { useState } from 'react'
import { Utensils, Calendar, DollarSign, Users, Plus, Edit, Trash2, Download } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { cn } from '../../../lib/utils'

interface MealPlan {
  id: string
  name: string
  type: 'vegetarian' | 'non-vegetarian' | 'vegan' | 'jain'
  monthlyRate: number
  dailyRate: number
  meals: ('breakfast' | 'lunch' | 'dinner')[]
  description: string
  isActive: boolean
}

interface MessBill {
  id: string
  studentId: string
  studentName: string
  roomNumber: string
  month: string
  year: number
  mealPlanId: string
  mealPlanName: string
  daysPresent: number
  totalDays: number
  baseAmount: number
  extraCharges: number
  discount: number
  totalAmount: number
  status: 'pending' | 'paid' | 'overdue' | 'partial'
  dueDate: Date
  paidDate?: Date
  paidAmount?: number
}

interface MessBillingProps {
  mealPlans?: MealPlan[]
  bills?: MessBill[]
  onCreateBill?: (bill: Omit<MessBill, 'id'>) => void
  onUpdateBill?: (billId: string, updates: Partial<MessBill>) => void
  onGenerateBills?: (month: string, year: number) => void
  className?: string
}

export function MessBilling({ 
  mealPlans = [],
  bills = [],
  onCreateBill,
  onUpdateBill,
  onGenerateBills,
  className 
}: MessBillingProps) {
  const [activeTab, setActiveTab] = useState('bills')
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth().toString())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString())
  const [filterStatus, setFilterStatus] = useState('all')
  const [isGenerateDialogOpen, setIsGenerateDialogOpen] = useState(false)

  // Mock data if none provided
  const mockMealPlans: MealPlan[] = [
    {
      id: '1',
      name: 'Standard Vegetarian',
      type: 'vegetarian',
      monthlyRate: 4500,
      dailyRate: 150,
      meals: ['breakfast', 'lunch', 'dinner'],
      description: 'Complete vegetarian meals with variety',
      isActive: true
    },
    {
      id: '2',
      name: 'Premium Non-Vegetarian',
      type: 'non-vegetarian',
      monthlyRate: 5500,
      dailyRate: 180,
      meals: ['breakfast', 'lunch', 'dinner'],
      description: 'Non-vegetarian meals with premium options',
      isActive: true
    },
    {
      id: '3',
      name: 'Lunch Only',
      type: 'vegetarian',
      monthlyRate: 2000,
      dailyRate: 70,
      meals: ['lunch'],
      description: 'Lunch only plan for day scholars',
      isActive: true
    }
  ]

  const mockBills: MessBill[] = [
    {
      id: '1',
      studentId: 'ST001',
      studentName: 'John Doe',
      roomNumber: 'A-101',
      month: 'October',
      year: 2024,
      mealPlanId: '1',
      mealPlanName: 'Standard Vegetarian',
      daysPresent: 28,
      totalDays: 31,
      baseAmount: 4060,
      extraCharges: 200,
      discount: 0,
      totalAmount: 4260,
      status: 'pending',
      dueDate: new Date('2024-11-05')
    },
    {
      id: '2',
      studentId: 'ST002',
      studentName: 'Jane Smith',
      roomNumber: 'B-201',
      month: 'October',
      year: 2024,
      mealPlanId: '2',
      mealPlanName: 'Premium Non-Vegetarian',
      daysPresent: 31,
      totalDays: 31,
      baseAmount: 5500,
      extraCharges: 0,
      discount: 275,
      totalAmount: 5225,
      status: 'paid',
      dueDate: new Date('2024-11-05'),
      paidDate: new Date('2024-10-28'),
      paidAmount: 5225
    }
  ]

  const plansData = mealPlans.length > 0 ? mealPlans : mockMealPlans
  const billsData = bills.length > 0 ? bills : mockBills

  const filteredBills = billsData.filter(bill => {
    const matchesMonth = selectedMonth === 'all' || bill.month === getMonthName(parseInt(selectedMonth))
    const matchesYear = selectedYear === 'all' || bill.year.toString() === selectedYear
    const matchesStatus = filterStatus === 'all' || bill.status === filterStatus
    return matchesMonth && matchesYear && matchesStatus
  })

  const getMonthName = (monthIndex: number) => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June',
                   'July', 'August', 'September', 'October', 'November', 'December']
    return months[monthIndex]
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'overdue': return 'bg-red-100 text-red-800'
      case 'partial': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPlanTypeColor = (type: string) => {
    switch (type) {
      case 'vegetarian': return 'bg-green-100 text-green-800'
      case 'non-vegetarian': return 'bg-red-100 text-red-800'
      case 'vegan': return 'bg-purple-100 text-purple-800'
      case 'jain': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const statistics = {
    totalBills: billsData.length,
    paidBills: billsData.filter(b => b.status === 'paid').length,
    pendingBills: billsData.filter(b => b.status === 'pending').length,
    overdueBills: billsData.filter(b => b.status === 'overdue').length,
    totalRevenue: billsData.filter(b => b.status === 'paid').reduce((acc, bill) => acc + bill.totalAmount, 0),
    pendingAmount: billsData.filter(b => b.status !== 'paid').reduce((acc, bill) => acc + bill.totalAmount, 0)
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Mess Billing</h2>
          <p className="text-gray-600">Manage meal plans and billing for hostel mess</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isGenerateDialogOpen} onOpenChange={setIsGenerateDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Generate Bills
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Generate Monthly Bills</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-normal">Month</label>
                    <Select defaultValue={new Date().getMonth().toString()}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 12 }, (_, i) => (
                          <SelectItem key={i} value={i.toString()}>
                            {getMonthName(i)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-normal">Year</label>
                    <Select defaultValue={new Date().getFullYear().toString()}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 5 }, (_, i) => {
                          const year = new Date().getFullYear() - 2 + i
                          return (
                            <SelectItem key={year} value={year.toString()}>
                              {year}
                            </SelectItem>
                          )
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => {
                    onGenerateBills?.(getMonthName(parseInt(selectedMonth)), parseInt(selectedYear))
                    setIsGenerateDialogOpen(false)
                  }}>
                    Generate
                  </Button>
                  <Button variant="outline" onClick={() => setIsGenerateDialogOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Bills
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Bills</p>
                <p className="text-2xl font-medium">{statistics.totalBills}</p>
              </div>
              <Utensils className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Revenue</p>
                <p className="text-2xl font-medium text-green-600">₹{statistics.totalRevenue.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Pending</p>
                <p className="text-2xl font-medium text-orange-600">₹{statistics.pendingAmount.toLocaleString()}</p>
              </div>
              <Calendar className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Collection Rate</p>
                <p className="text-2xl font-medium">
                  {statistics.totalBills > 0 ? ((statistics.paidBills / statistics.totalBills) * 100).toFixed(1) : 0}%
                </p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="bills">Bills</TabsTrigger>
          <TabsTrigger value="plans">Meal Plans</TabsTrigger>
        </TabsList>

        <TabsContent value="bills" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Months</SelectItem>
                    {Array.from({ length: 12 }, (_, i) => (
                      <SelectItem key={i} value={i.toString()}>
                        {getMonthName(i)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedYear} onValueChange={setSelectedYear}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Years</SelectItem>
                    {Array.from({ length: 5 }, (_, i) => {
                      const year = new Date().getFullYear() - 2 + i
                      return (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="overdue">Overdue</SelectItem>
                    <SelectItem value="partial">Partial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Bills List */}
          <div className="space-y-4">
            {filteredBills.map((bill) => (
              <Card key={bill.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold">{bill.studentName}</h3>
                        <Badge className={getStatusColor(bill.status)}>
                          {bill.status}
                        </Badge>
                        <Badge variant="outline">{bill.roomNumber}</Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                        <div>
                          <p className="font-normal">Period</p>
                          <p>{bill.month} {bill.year}</p>
                        </div>
                        <div>
                          <p className="font-normal">Meal Plan</p>
                          <p>{bill.mealPlanName}</p>
                        </div>
                        <div>
                          <p className="font-normal">Days Present</p>
                          <p>{bill.daysPresent}/{bill.totalDays}</p>
                        </div>
                        <div>
                          <p className="font-normal">Due Date</p>
                          <p>{bill.dueDate.toLocaleDateString()}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Base Amount</p>
                          <p className="font-normal">₹{bill.baseAmount.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Extra Charges</p>
                          <p className="font-normal text-red-600">+₹{bill.extraCharges}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Discount</p>
                          <p className="font-normal text-green-600">-₹{bill.discount}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Total Amount</p>
                          <p className="font-medium text-lg">₹{bill.totalAmount.toLocaleString()}</p>
                        </div>
                        {bill.paidAmount && (
                          <div>
                            <p className="text-gray-600">Paid Amount</p>
                            <p className="font-normal text-green-600">₹{bill.paidAmount.toLocaleString()}</p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 ml-4">
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredBills.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Utensils className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-normal text-gray-900 mb-2">No bills found</h3>
                <p className="text-gray-500">No bills match your current filters.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="plans" className="space-y-4">
          {/* Meal Plans */}
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Meal Plans</h3>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Plan
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plansData.map((plan) => (
              <Card key={plan.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{plan.name}</h4>
                      <Badge className={getPlanTypeColor(plan.type)}>
                        {plan.type}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-gray-600">{plan.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Monthly Rate:</span>
                        <span className="font-normal">₹{plan.monthlyRate.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Daily Rate:</span>
                        <span className="font-normal">₹{plan.dailyRate}</span>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-normal mb-2">Includes:</p>
                      <div className="flex flex-wrap gap-1">
                        {plan.meals.map((meal) => (
                          <Badge key={meal} variant="outline" className="text-xs capitalize">
                            {meal}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
