'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { CreditCard, Calendar, DollarSign, CheckCircle, Clock, AlertTriangle, Receipt, Download, Eye } from 'lucide-react'

interface FeeRecord {
  id: string
  feeType: string
  description: string
  amount: number
  dueDate: string
  status: 'paid' | 'pending' | 'overdue' | 'partial'
  paidAmount: number
  paidDate?: string
  semester: string
  academicYear: string
  transactionId?: string
  paymentMethod?: string
  lateFee?: number
}

interface PaymentHistory {
  id: string
  date: string
  amount: number
  feeType: string
  transactionId: string
  paymentMethod: string
  status: 'success' | 'failed' | 'pending'
}

export default function FeesPage() {
  const [feeRecords, setFeeRecords] = useState<FeeRecord[]>([])
  const [paymentHistory, setPaymentHistory] = useState<PaymentHistory[]>([])
  const [selectedFee, setSelectedFee] = useState<FeeRecord | null>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedSemester, setSelectedSemester] = useState('current')
  const [loading, setLoading] = useState(true)

  // Mock data
  useEffect(() => {
    const mockFeeRecords: FeeRecord[] = [
      {
        id: '1',
        feeType: 'Tuition Fee',
        description: 'Semester 6 Tuition Fee',
        amount: 45000,
        dueDate: '2024-03-15',
        status: 'pending',
        paidAmount: 0,
        semester: '6th',
        academicYear: '2023-24'
      },
      {
        id: '2',
        feeType: 'Library Fee',
        description: 'Annual Library Fee',
        amount: 2000,
        dueDate: '2024-03-10',
        status: 'paid',
        paidAmount: 2000,
        paidDate: '2024-02-28',
        semester: '6th',
        academicYear: '2023-24',
        transactionId: 'TXN123456789',
        paymentMethod: 'Credit Card'
      },
      {
        id: '3',
        feeType: 'Lab Fee',
        description: 'Computer Lab Fee - Semester 6',
        amount: 8000,
        dueDate: '2024-03-20',
        status: 'partial',
        paidAmount: 5000,
        paidDate: '2024-03-01',
        semester: '6th',
        academicYear: '2023-24',
        transactionId: 'TXN123456790',
        paymentMethod: 'UPI'
      },
      {
        id: '4',
        feeType: 'Examination Fee',
        description: 'Mid-term Examination Fee',
        amount: 1500,
        dueDate: '2024-02-25',
        status: 'overdue',
        paidAmount: 0,
        semester: '6th',
        academicYear: '2023-24',
        lateFee: 150
      },
      {
        id: '5',
        feeType: 'Hostel Fee',
        description: 'Hostel Fee - Semester 6',
        amount: 25000,
        dueDate: '2024-03-25',
        status: 'paid',
        paidAmount: 25000,
        paidDate: '2024-03-05',
        semester: '6th',
        academicYear: '2023-24',
        transactionId: 'TXN123456791',
        paymentMethod: 'Net Banking'
      }
    ]

    const mockPaymentHistory: PaymentHistory[] = [
      {
        id: '1',
        date: '2024-03-05',
        amount: 25000,
        feeType: 'Hostel Fee',
        transactionId: 'TXN123456791',
        paymentMethod: 'Net Banking',
        status: 'success'
      },
      {
        id: '2',
        date: '2024-03-01',
        amount: 5000,
        feeType: 'Lab Fee',
        transactionId: 'TXN123456790',
        paymentMethod: 'UPI',
        status: 'success'
      },
      {
        id: '3',
        date: '2024-02-28',
        amount: 2000,
        feeType: 'Library Fee',
        transactionId: 'TXN123456789',
        paymentMethod: 'Credit Card',
        status: 'success'
      }
    ]

    setTimeout(() => {
      setFeeRecords(mockFeeRecords)
      setPaymentHistory(mockPaymentHistory)
      setLoading(false)
    }, 1000)
  }, [])

  const handlePayment = (feeId: string, amount: number, paymentMethod: string) => {
    const updatedRecords = feeRecords.map(fee => {
      if (fee.id === feeId) {
        const newPaidAmount = fee.paidAmount + amount
        const isFullyPaid = newPaidAmount >= fee.amount
        return {
          ...fee,
          paidAmount: newPaidAmount,
          status: isFullyPaid ? 'paid' as const : 'partial' as const,
          paidDate: isFullyPaid ? new Date().toISOString().split('T')[0] : fee.paidDate,
          transactionId: `TXN${Date.now()}`,
          paymentMethod
        }
      }
      return fee
    })

    const newPayment: PaymentHistory = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      amount,
      feeType: selectedFee?.feeType || '',
      transactionId: `TXN${Date.now()}`,
      paymentMethod,
      status: 'success'
    }

    setFeeRecords(updatedRecords)
    setPaymentHistory([newPayment, ...paymentHistory])
    setShowPaymentModal(false)
    setSelectedFee(null)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'text-green-600 bg-green-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'overdue': return 'text-red-600 bg-red-100'
      case 'partial': return 'text-blue-600 bg-blue-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return CheckCircle
      case 'pending': return Clock
      case 'overdue': return AlertTriangle
      case 'partial': return Clock
      default: return Clock
    }
  }

  const calculateTotalDue = () => {
    return feeRecords.reduce((sum, fee) => {
      if (fee.status === 'pending' || fee.status === 'overdue' || fee.status === 'partial') {
        return sum + (fee.amount - fee.paidAmount) + (fee.lateFee || 0)
      }
      return sum
    }, 0)
  }

  const calculateTotalPaid = () => {
    return feeRecords.reduce((sum, fee) => sum + fee.paidAmount, 0)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium text-gray-900 flex items-center">
              <CreditCard className="h-6 w-6 mr-2 text-blue-600" />
              Fee Management
            </h1>
            <p className="text-gray-600 mt-1">View and pay your child's academic fees</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="current">Current Semester (6th)</option>
            <option value="5th">5th Semester</option>
            <option value="4th">4th Semester</option>
            <option value="all">All Semesters</option>
          </select>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Fee Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Due</p>
                  <p className="text-3xl font-medium text-red-600">₹{calculateTotalDue().toLocaleString()}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Paid</p>
                  <p className="text-3xl font-medium text-green-600">₹{calculateTotalPaid().toLocaleString()}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Fees</p>
                  <p className="text-3xl font-medium text-yellow-600">{feeRecords.filter(f => f.status === 'pending').length}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Overdue</p>
                  <p className="text-3xl font-medium text-orange-600">{feeRecords.filter(f => f.status === 'overdue').length}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Fee Records */}
        <Card className="border-gray-200 mb-8">
          <CardHeader>
            <CardTitle className="text-gray-900">Fee Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {feeRecords.map((fee) => {
                const StatusIcon = getStatusIcon(fee.status)
                const isOverdue = new Date(fee.dueDate) < new Date() && fee.status !== 'paid'
                const remainingAmount = fee.amount - fee.paidAmount + (fee.lateFee || 0)

                return (
                  <div key={fee.id} className="border border-gray-200 rounded-lg p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <StatusIcon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">{fee.feeType}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-normal ${getStatusColor(fee.status)}`}>
                              {fee.status.charAt(0).toUpperCase() + fee.status.slice(1)}
                            </span>
                            {isOverdue && (
                              <span className="px-2 py-1 rounded-full text-xs font-normal text-red-600 bg-red-100">
                                Overdue
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 mb-3">{fee.description}</p>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Amount:</span>
                              <div className="font-normal text-gray-900">₹{fee.amount.toLocaleString()}</div>
                            </div>
                            <div>
                              <span className="text-gray-600">Paid:</span>
                              <div className="font-normal text-green-600">₹{fee.paidAmount.toLocaleString()}</div>
                            </div>
                            <div>
                              <span className="text-gray-600">Due Date:</span>
                              <div className={`font-normal ${isOverdue ? 'text-red-600' : 'text-gray-900'}`}>
                                {new Date(fee.dueDate).toLocaleDateString()}
                              </div>
                            </div>
                            {fee.lateFee && (
                              <div>
                                <span className="text-gray-600">Late Fee:</span>
                                <div className="font-normal text-red-600">₹{fee.lateFee}</div>
                              </div>
                            )}
                          </div>
                          {fee.status === 'partial' && (
                            <div className="mt-3">
                              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                                <span>Payment Progress</span>
                                <span>{Math.round((fee.paidAmount / fee.amount) * 100)}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                  style={{ width: `${(fee.paidAmount / fee.amount) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        {fee.status !== 'paid' && (
                          <div className="mb-2">
                            <div className="text-sm text-gray-600">Remaining</div>
                            <div className="text-xl font-medium text-red-600">₹{remainingAmount.toLocaleString()}</div>
                          </div>
                        )}
                        <div className="space-y-2">
                          {fee.status !== 'paid' && (
                            <Button
                              onClick={() => {
                                setSelectedFee(fee)
                                setShowPaymentModal(true)
                              }}
                              className="bg-blue-600 hover:bg-blue-700 text-white"
                            >
                              <CreditCard className="h-4 w-4 mr-2" />
                              Pay Now
                            </Button>
                          )}
                          {fee.transactionId && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-gray-300 text-gray-700 hover:bg-gray-50"
                            >
                              <Receipt className="h-4 w-4 mr-2" />
                              Receipt
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Payment History */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="text-gray-900">Payment History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Date</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Fee Type</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Amount</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Payment Method</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Transaction ID</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Status</th>
                    <th className="text-left py-3 px-4 font-normal text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentHistory.map((payment) => (
                    <tr key={payment.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div className="text-gray-900">{new Date(payment.date).toLocaleDateString()}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900">{payment.feeType}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-normal text-gray-900">₹{payment.amount.toLocaleString()}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-900">{payment.paymentMethod}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-gray-600 font-mono text-sm">{payment.transactionId}</div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-normal ${getStatusColor(payment.status)}`}>
                          {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-gray-300 text-gray-700 hover:bg-gray-50"
                        >
                          <Download className="h-3 w-3 mr-1" />
                          Receipt
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedFee && (
        <PaymentModal
          fee={selectedFee}
          onClose={() => {
            setShowPaymentModal(false)
            setSelectedFee(null)
          }}
          onPayment={handlePayment}
        />
      )}
    </div>
  )
}

// Payment Modal Component
function PaymentModal({ 
  fee, 
  onClose, 
  onPayment 
}: { 
  fee: FeeRecord
  onClose: () => void
  onPayment: (feeId: string, amount: number, paymentMethod: string) => void
}) {
  const [paymentAmount, setPaymentAmount] = useState(fee.amount - fee.paidAmount + (fee.lateFee || 0))
  const [paymentMethod, setPaymentMethod] = useState('credit-card')
  const [processing, setProcessing] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setProcessing(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    onPayment(fee.id, paymentAmount, paymentMethod)
    setProcessing(false)
  }

  const remainingAmount = fee.amount - fee.paidAmount + (fee.lateFee || 0)

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
        <h2 className="text-xl font-medium text-gray-900 mb-4">Make Payment</h2>
        
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-normal text-gray-900 mb-2">{fee.feeType}</h3>
          <p className="text-sm text-gray-600 mb-3">{fee.description}</p>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Amount:</span>
              <span className="font-normal">₹{fee.amount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Already Paid:</span>
              <span className="font-normal text-green-600">₹{fee.paidAmount.toLocaleString()}</span>
            </div>
            {fee.lateFee && (
              <div className="flex justify-between">
                <span className="text-gray-600">Late Fee:</span>
                <span className="font-normal text-red-600">₹{fee.lateFee}</span>
              </div>
            )}
            <div className="flex justify-between border-t pt-1">
              <span className="text-gray-900 font-normal">Amount Due:</span>
              <span className="font-medium text-red-600">₹{remainingAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Payment Amount</label>
            <input
              type="number"
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(parseInt(e.target.value) || 0)}
              max={remainingAmount}
              min={1}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
            <div className="flex space-x-2 mt-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setPaymentAmount(Math.min(5000, remainingAmount))}
                className="text-xs"
              >
                ₹5,000
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setPaymentAmount(Math.min(10000, remainingAmount))}
                className="text-xs"
              >
                ₹10,000
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setPaymentAmount(remainingAmount)}
                className="text-xs"
              >
                Full Amount
              </Button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-normal text-gray-700 mb-1">Payment Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="credit-card">Credit Card</option>
              <option value="debit-card">Debit Card</option>
              <option value="net-banking">Net Banking</option>
              <option value="upi">UPI</option>
              <option value="wallet">Digital Wallet</option>
            </select>
          </div>

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
              disabled={processing}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              disabled={processing || paymentAmount <= 0 || paymentAmount > remainingAmount}
            >
              {processing ? 'Processing...' : `Pay ₹${paymentAmount.toLocaleString()}`}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
