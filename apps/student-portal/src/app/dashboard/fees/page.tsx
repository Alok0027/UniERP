'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@college-erp/ui'
import { DollarSign, AlertCircle, CheckCircle, Calendar, Download, CreditCard, Smartphone, Clock, Receipt } from 'lucide-react'
import Script from 'next/script'

interface FeeRecord {
  id: string
  semester: number
  academicYear: string
  totalAmount: number
  paidAmount: number
  dueAmount: number
  dueDate: string
  status: string
  paymentMethod?: string
  transactionId?: string
  paidAt?: string
}

export default function StudentFeesPage() {
  const [feeRecords, setFeeRecords] = useState<FeeRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeeRecords()
  }, [])

  const fetchFeeRecords = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockData: FeeRecord[] = [
        {
          id: '1',
          semester: 6,
          academicYear: '2023-24',
          totalAmount: 125000,
          paidAmount: 125000,
          dueAmount: 0,
          dueDate: '2024-01-15',
          status: 'PAID',
          paymentMethod: 'UPI',
          transactionId: 'TXN123456789',
          paidAt: '2024-01-10'
        },
        {
          id: '2',
          semester: 7,
          academicYear: '2023-24',
          totalAmount: 125000,
          paidAmount: 75000,
          dueAmount: 50000,
          dueDate: '2024-03-15',
          status: 'PENDING'
        },
        {
          id: '3',
          semester: 8,
          academicYear: '2023-24',
          totalAmount: 125000,
          paidAmount: 0,
          dueAmount: 125000,
          dueDate: '2024-07-15',
          status: 'PENDING'
        }
      ]
      setFeeRecords(mockData)
    } catch (error) {
      console.error('Error fetching fee records:', error)
    } finally {
      setLoading(false)
    }
  }

  const totalDue = feeRecords.reduce((sum, record) => sum + record.dueAmount, 0)
  const totalPaid = feeRecords.reduce((sum, record) => sum + record.paidAmount, 0)
  const overdueFees = feeRecords.filter(record => 
    record.status === 'PENDING' && new Date(record.dueDate) < new Date()
  )

  const feeBreakdown = {
    tuitionFee: 85000,
    examFee: 15000,
    libraryFee: 8000,
    labFee: 12000,
    sportsFee: 3000,
    developmentFee: 2000
  }

  const paymentHistory = [
    {
      date: '2024-01-10',
      amount: 125000,
      method: 'UPI',
      transactionId: 'TXN123456789',
      semester: 'Semester 6',
      status: 'Success'
    },
    {
      date: '2023-08-15',
      amount: 125000,
      method: 'Net Banking',
      transactionId: 'TXN987654321',
      semester: 'Semester 5',
      status: 'Success'
    },
    {
      date: '2023-01-20',
      amount: 62500,
      method: 'Card',
      transactionId: 'TXN456789123',
      semester: 'Semester 4 (Partial)',
      status: 'Success'
    }
  ]

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading fee information...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">Fee Management</h1>
          <p className="text-muted-foreground">
            View and manage your fee payments and dues
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download Receipt
          </Button>
          <Button>
            <CreditCard className="w-4 h-4 mr-2" />
            Pay Now
          </Button>
        </div>
      </div>

      {/* Fee Summary */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Total Paid</p>
                <p className="text-2xl font-medium">₹{totalPaid.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={totalDue > 0 ? 'border-red-200 bg-red-50' : ''}>
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertCircle className={`h-8 w-8 ${totalDue > 0 ? 'text-red-600' : 'text-green-600'}`} />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Total Due</p>
                <p className="text-2xl font-medium">₹{totalDue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={overdueFees.length > 0 ? 'border-orange-200 bg-orange-50' : ''}>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className={`h-8 w-8 ${overdueFees.length > 0 ? 'text-orange-600' : 'text-green-600'}`} />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Overdue</p>
                <p className="text-2xl font-medium">{overdueFees.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-normal text-gray-500">Paid Records</p>
                <p className="text-2xl font-medium">{feeRecords.filter(r => r.status === 'PAID').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Overdue Alert */}
      {overdueFees.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-600 mr-3" />
              <div>
                <h3 className="font-normal text-red-800">Overdue Payment Alert</h3>
                <p className="text-sm text-red-700">
                  You have {overdueFees.length} overdue payment(s). Please pay immediately to avoid late fees and academic holds.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Current Semester Fee Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Current Semester Fee Structure</CardTitle>
            <CardDescription>
              Detailed breakdown of fees for Semester 7 (2023-24)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(feeBreakdown).map(([key, amount]) => (
                <div key={key} className="flex justify-between items-center p-3 border rounded-lg">
                  <span className="font-normal text-sm capitalize">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                  </span>
                  <span className="font-medium">₹{amount.toLocaleString()}</span>
                </div>
              ))}
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border-2">
                <span className="font-medium">Total Amount</span>
                <span className="font-medium text-lg">
                  ₹{Object.values(feeBreakdown).reduce((sum, amount) => sum + amount, 0).toLocaleString()}
                </span>
              </div>
            </div>
            <Button className="w-full mt-4">
              <CreditCard className="w-4 h-4 mr-2" />
              Pay Current Semester Fee
            </Button>
          </CardContent>
        </Card>

        {/* Fee Records */}
        <Card>
          <CardHeader>
            <CardTitle>Fee Records</CardTitle>
            <CardDescription>
              Your semester-wise fee payment status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {feeRecords.map((record) => (
                <div key={record.id} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-normal">Semester {record.semester}</h4>
                      <p className="text-sm text-gray-500">{record.academicYear}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      record.status === 'PAID' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {record.status}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Amount:</span>
                      <span className="font-normal">₹{record.totalAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Paid Amount:</span>
                      <span className="font-normal text-green-600">₹{record.paidAmount.toLocaleString()}</span>
                    </div>
                    {record.dueAmount > 0 && (
                      <div className="flex justify-between">
                        <span>Due Amount:</span>
                        <span className="font-normal text-red-600">₹{record.dueAmount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Due Date:</span>
                      <span className={`font-normal ${
                        new Date(record.dueDate) < new Date() && record.status !== 'PAID' ? 'text-red-600' : ''
                      }`}>
                        {new Date(record.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {record.status === 'PAID' && (
                    <div className="mt-3 pt-3 border-t text-xs text-gray-500">
                      <div className="flex justify-between">
                        <span>Payment Method: {record.paymentMethod}</span>
                        <span>Paid on: {record.paidAt ? new Date(record.paidAt).toLocaleDateString() : ''}</span>
                      </div>
                      {record.transactionId && (
                        <p className="mt-1">Transaction ID: {record.transactionId}</p>
                      )}
                    </div>
                  )}

                  {record.dueAmount > 0 && (
                    <Button className="w-full mt-3" size="sm">
                      Pay ₹{record.dueAmount.toLocaleString()}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Receipt className="w-5 h-5 mr-2" />
            Payment History
          </CardTitle>
          <CardDescription>
            Your recent fee payment transactions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {paymentHistory.map((payment, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-normal text-sm">{payment.semester}</h4>
                    <p className="text-xs text-gray-500">
                      {payment.method} • {payment.transactionId}
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(payment.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">₹{payment.amount.toLocaleString()}</p>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                    {payment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <CreditCard className="w-8 h-8 mx-auto mb-2 text-blue-600" />
            <h3 className="font-normal">Make Payment</h3>
            <p className="text-sm text-gray-500 mt-1">Pay your pending fees online</p>
            <Button className="mt-3" size="sm">Pay Now</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Download className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <h3 className="font-normal">Download Receipt</h3>
            <p className="text-sm text-gray-500 mt-1">Get payment receipts and invoices</p>
            <Button className="mt-3" size="sm" variant="outline">Download</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Receipt className="w-8 h-8 mx-auto mb-2 text-purple-600" />
            <h3 className="font-normal">Fee Structure</h3>
            <p className="text-sm text-gray-500 mt-1">View detailed fee breakdown</p>
            <Button className="mt-3" size="sm" variant="outline">View Details</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
