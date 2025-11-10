'use client'

import { useState, useEffect } from 'react'
import { CreditCard, Download, Calendar, AlertCircle, CheckCircle, Clock, Receipt } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import Link from 'next/link'

export default function StudentFeesPage() {
  const [user, setUser] = useState<any>(null)
  const [selectedYear, setSelectedYear] = useState('2025')

  useEffect(() => {
    const auth = localStorage.getItem('auth')
    if (auth) {
      const authData = JSON.parse(auth)
      if (authData.isAuthenticated && authData.user.portalType === 'student') {
        setUser(authData.user)
      } else {
        window.location.href = '/student-portal/auth/signin'
      }
    } else {
      window.location.href = '/student-portal/auth/signin'
    }
  }, [])

  const feeStructure = {
    '2025': {
      tuitionFee: 85000,
      developmentFee: 15000,
      libraryFee: 5000,
      labFee: 12000,
      examFee: 3000,
      hostelFee: 45000,
      messFee: 35000,
      total: 200000
    }
  }

  const paymentHistory = [
    {
      id: 'TXN001',
      date: '2025-08-15',
      description: 'Semester 1 Tuition Fee',
      amount: 50000,
      status: 'Paid',
      method: 'UPI',
      receipt: 'RCP-2025-001'
    },
    {
      id: 'TXN002',
      date: '2025-07-10',
      description: 'Hostel Fee - Semester 1',
      amount: 22500,
      status: 'Paid',
      method: 'Net Banking',
      receipt: 'RCP-2025-002'
    },
    {
      id: 'TXN003',
      date: '2025-06-20',
      description: 'Development Fee',
      amount: 15000,
      status: 'Paid',
      method: 'Debit Card',
      receipt: 'RCP-2025-003'
    },
    {
      id: 'TXN004',
      date: '2025-12-15',
      description: 'Semester 2 Tuition Fee',
      amount: 50000,
      status: 'Pending',
      method: '-',
      receipt: '-'
    }
  ]

  const pendingPayments = [
    {
      description: 'Semester 2 Tuition Fee',
      amount: 50000,
      dueDate: '2025-12-15',
      status: 'Due Soon',
      priority: 'high'
    },
    {
      description: 'Hostel Fee - Semester 2',
      amount: 22500,
      dueDate: '2025-12-20',
      status: 'Upcoming',
      priority: 'medium'
    },
    {
      description: 'Library Fine',
      amount: 150,
      dueDate: '2025-11-25',
      status: 'Overdue',
      priority: 'high'
    }
  ]

  const getStatusColor = (status: string) => {
    const colors = {
      'Paid': 'bg-green-100 text-green-800',
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Overdue': 'bg-red-100 text-red-800',
      'Due Soon': 'bg-orange-100 text-orange-800',
      'Upcoming': 'bg-blue-100 text-blue-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Paid':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'Overdue':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-yellow-600" />
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const currentFees = feeStructure[selectedYear as keyof typeof feeStructure]
  const totalPaid = paymentHistory.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0)
  const totalPending = pendingPayments.reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/student-portal/dashboard" className="flex items-center">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center mr-3">
                  <CreditCard className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-medium text-gray-900">Fee Management</h1>
                  <p className="text-sm text-gray-600">Payment History & Pending Dues</p>
                </div>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <select 
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="2025">Academic Year 2025</option>
                <option value="2024">Academic Year 2024</option>
              </select>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download Statement
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Fee Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-green-600 to-green-700 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Total Annual Fee</p>
                  <p className="text-2xl font-medium">₹{currentFees.total.toLocaleString()}</p>
                </div>
                <Receipt className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Amount Paid</p>
                  <p className="text-2xl font-medium text-green-600">₹{totalPaid.toLocaleString()}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Pending Amount</p>
                  <p className="text-2xl font-medium text-red-600">₹{totalPending.toLocaleString()}</p>
                </div>
                <AlertCircle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Payment Progress</p>
                  <p className="text-2xl font-medium text-blue-600">{Math.round((totalPaid / currentFees.total) * 100)}%</p>
                </div>
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Pending Payments */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Pending Payments</span>
                  <span className="text-sm text-red-600 font-normal">3 items due</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingPayments.map((payment, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          {getStatusIcon(payment.status)}
                          <h4 className="ml-2 font-normal text-gray-900">{payment.description}</h4>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(payment.status)}`}>
                          {payment.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-lg font-medium text-gray-900">₹{payment.amount.toLocaleString()}</p>
                          <p className="text-sm text-gray-500">Due: {payment.dueDate}</p>
                        </div>
                        <Button 
                          size="sm" 
                          className={payment.priority === 'high' ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}
                        >
                          Pay Now
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Payment History */}
            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-2 text-sm font-normal text-gray-600">Date</th>
                        <th className="text-left py-3 px-2 text-sm font-normal text-gray-600">Description</th>
                        <th className="text-right py-3 px-2 text-sm font-normal text-gray-600">Amount</th>
                        <th className="text-center py-3 px-2 text-sm font-normal text-gray-600">Status</th>
                        <th className="text-center py-3 px-2 text-sm font-normal text-gray-600">Receipt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {paymentHistory.map((payment, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="py-4 px-2 text-sm text-gray-600">{payment.date}</td>
                          <td className="py-4 px-2">
                            <div>
                              <p className="font-normal text-gray-900">{payment.description}</p>
                              <p className="text-sm text-gray-500">{payment.method}</p>
                            </div>
                          </td>
                          <td className="text-right py-4 px-2 font-medium text-gray-900">₹{payment.amount.toLocaleString()}</td>
                          <td className="text-center py-4 px-2">
                            <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(payment.status)}`}>
                              {payment.status}
                            </span>
                          </td>
                          <td className="text-center py-4 px-2">
                            {payment.receipt !== '-' ? (
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Fee Structure & Quick Actions */}
          <div className="space-y-6">
            {/* Fee Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Fee Structure {selectedYear}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Tuition Fee</span>
                    <span className="font-normal">₹{currentFees.tuitionFee.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Development Fee</span>
                    <span className="font-normal">₹{currentFees.developmentFee.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Library Fee</span>
                    <span className="font-normal">₹{currentFees.libraryFee.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Lab Fee</span>
                    <span className="font-normal">₹{currentFees.labFee.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Exam Fee</span>
                    <span className="font-normal">₹{currentFees.examFee.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Hostel Fee</span>
                    <span className="font-normal">₹{currentFees.hostelFee.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Mess Fee</span>
                    <span className="font-normal">₹{currentFees.messFee.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-3 flex items-center justify-between">
                    <span className="font-medium text-gray-900">Total</span>
                    <span className="font-medium text-gray-900">₹{currentFees.total.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Methods */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Options</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <button className="w-full flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                      <CreditCard className="h-4 w-4 text-blue-600" />
                    </div>
                    <span className="text-sm font-normal text-gray-700">Credit/Debit Card</span>
                  </button>
                  <button className="w-full flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                      <Receipt className="h-4 w-4 text-green-600" />
                    </div>
                    <span className="text-sm font-normal text-gray-700">UPI Payment</span>
                  </button>
                  <button className="w-full flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                      <Calendar className="h-4 w-4 text-purple-600" />
                    </div>
                    <span className="text-sm font-normal text-gray-700">Net Banking</span>
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download Fee Receipt
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    Set Payment Reminder
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Receipt className="h-4 w-4 mr-2" />
                    Request Fee Certificate
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
