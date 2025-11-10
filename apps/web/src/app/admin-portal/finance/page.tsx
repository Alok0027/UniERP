'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { DollarSign, TrendingUp, TrendingDown, Package, Plus, Search, Eye, Download, Upload, Calculator, ArrowLeft } from 'lucide-react'

interface Transaction {
  id: string
  type: 'income' | 'expense'
  category: string
  description: string
  amount: number
  date: string
  paymentMethod: string
  reference: string
  status: 'completed' | 'pending' | 'failed'
  approvedBy?: string
}

interface InventoryItem {
  id: string
  name: string
  category: string
  quantity: number
  minStockLevel: number
  unitPrice: number
  supplier: string
  lastPurchaseDate: string
  location: string
  status: 'in_stock' | 'low_stock' | 'out_of_stock'
}

interface Budget {
  id: string
  department: string
  category: string
  allocatedAmount: number
  spentAmount: number
  remainingAmount: number
  fiscalYear: string
  status: 'active' | 'exceeded' | 'completed'
}

export default function FinanceManagementPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [budgets, setBudgets] = useState<Budget[]>([])
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'inventory' | 'budgets'>('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPeriod, setSelectedPeriod] = useState('current_month')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const mockTransactions: Transaction[] = [
      {
        id: '1',
        type: 'income',
        category: 'Student Fees',
        description: 'Tuition Fee Payment - Semester 6',
        amount: 450000,
        date: '2024-03-01',
        paymentMethod: 'Bank Transfer',
        reference: 'TXN001234',
        status: 'completed',
        approvedBy: 'Finance Head'
      },
      {
        id: '2',
        type: 'expense',
        category: 'Infrastructure',
        description: 'Computer Lab Equipment Purchase',
        amount: 250000,
        date: '2024-02-28',
        paymentMethod: 'Cheque',
        reference: 'PO-2024-001',
        status: 'completed',
        approvedBy: 'Principal'
      },
      {
        id: '3',
        type: 'income',
        category: 'Donations',
        description: 'Alumni Donation for Infrastructure',
        amount: 100000,
        date: '2024-02-25',
        paymentMethod: 'Online Transfer',
        reference: 'DON-001',
        status: 'completed'
      },
      {
        id: '4',
        type: 'expense',
        category: 'Utilities',
        description: 'Electricity Bill - February 2024',
        amount: 45000,
        date: '2024-02-20',
        paymentMethod: 'Online Payment',
        reference: 'ELEC-FEB-24',
        status: 'pending'
      }
    ]

    const mockInventory: InventoryItem[] = [
      {
        id: '1',
        name: 'Dell Desktop Computers',
        category: 'IT Equipment',
        quantity: 25,
        minStockLevel: 5,
        unitPrice: 45000,
        supplier: 'Dell Technologies',
        lastPurchaseDate: '2024-01-15',
        location: 'Computer Lab 1',
        status: 'in_stock'
      },
      {
        id: '2',
        name: 'Whiteboard Markers',
        category: 'Stationery',
        quantity: 3,
        minStockLevel: 10,
        unitPrice: 150,
        supplier: 'Office Supplies Co.',
        lastPurchaseDate: '2024-02-01',
        location: 'Store Room A',
        status: 'low_stock'
      },
      {
        id: '3',
        name: 'Projectors',
        category: 'Audio Visual',
        quantity: 0,
        minStockLevel: 2,
        unitPrice: 35000,
        supplier: 'AV Solutions Ltd',
        lastPurchaseDate: '2023-12-10',
        location: 'AV Store',
        status: 'out_of_stock'
      },
      {
        id: '4',
        name: 'Laboratory Chemicals',
        category: 'Lab Supplies',
        quantity: 15,
        minStockLevel: 5,
        unitPrice: 2500,
        supplier: 'ChemLab Supplies',
        lastPurchaseDate: '2024-02-15',
        location: 'Chemistry Lab Store',
        status: 'in_stock'
      }
    ]

    const mockBudgets: Budget[] = [
      {
        id: '1',
        department: 'Computer Science',
        category: 'Equipment',
        allocatedAmount: 500000,
        spentAmount: 350000,
        remainingAmount: 150000,
        fiscalYear: '2024-25',
        status: 'active'
      },
      {
        id: '2',
        department: 'Infrastructure',
        category: 'Maintenance',
        allocatedAmount: 200000,
        spentAmount: 180000,
        remainingAmount: 20000,
        fiscalYear: '2024-25',
        status: 'active'
      },
      {
        id: '3',
        department: 'Library',
        category: 'Books & Resources',
        allocatedAmount: 150000,
        spentAmount: 165000,
        remainingAmount: -15000,
        fiscalYear: '2024-25',
        status: 'exceeded'
      }
    ]

    setTimeout(() => {
      setTransactions(mockTransactions)
      setInventory(mockInventory)
      setBudgets(mockBudgets)
      setLoading(false)
    }, 1000)
  }, [])

  const totalIncome = transactions
    .filter(t => t.type === 'income' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter(t => t.type === 'expense' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0)

  const netProfit = totalIncome - totalExpenses

  const lowStockItems = inventory.filter(item => item.status === 'low_stock' || item.status === 'out_of_stock')

  const totalBudgetAllocated = budgets.reduce((sum, b) => sum + b.allocatedAmount, 0)
  const totalBudgetSpent = budgets.reduce((sum, b) => sum + b.spentAmount, 0)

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
          <div className="flex items-center">
            <Link href="/admin-portal/dashboard">
              <Button variant="ghost" size="sm" className="mr-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-medium text-gray-900 flex items-center">
                <DollarSign className="h-6 w-6 mr-2 text-blue-600" />
                Finance & Inventory Management
              </h1>
              <p className="text-gray-600 mt-1">Comprehensive financial and inventory tracking</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Transaction
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex space-x-4">
          {[
            { id: 'overview', label: 'Financial Overview' },
            { id: 'transactions', label: 'Transactions' },
            { id: 'inventory', label: 'Inventory' },
            { id: 'budgets', label: 'Budget Management' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg font-normal transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6">
        {activeTab === 'overview' && (
          <>
            {/* Financial Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Income</p>
                      <p className="text-2xl font-medium text-green-600">₹{(totalIncome / 100000).toFixed(1)}L</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Expenses</p>
                      <p className="text-2xl font-medium text-red-600">₹{(totalExpenses / 100000).toFixed(1)}L</p>
                    </div>
                    <TrendingDown className="h-8 w-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Net Profit</p>
                      <p className={`text-2xl font-medium ${netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ₹{(Math.abs(netProfit) / 100000).toFixed(1)}L
                      </p>
                    </div>
                    <Calculator className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Low Stock Items</p>
                      <p className="text-2xl font-medium text-orange-600">{lowStockItems.length}</p>
                    </div>
                    <Package className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Transactions */}
            <Card className="border-gray-200 mb-8">
              <CardHeader>
                <CardTitle className="text-gray-900">Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.slice(0, 5).map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          {transaction.type === 'income' ? 
                            <TrendingUp className="h-5 w-5 text-green-600" /> :
                            <TrendingDown className="h-5 w-5 text-red-600" />
                          }
                        </div>
                        <div>
                          <div className="font-normal text-gray-900">{transaction.description}</div>
                          <div className="text-sm text-gray-600">{transaction.category} • {new Date(transaction.date).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-medium ${
                          transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                        </div>
                        <div className={`text-sm px-2 py-1 rounded-full ${
                          transaction.status === 'completed' ? 'text-green-600 bg-green-100' :
                          transaction.status === 'pending' ? 'text-yellow-600 bg-yellow-100' :
                          'text-red-600 bg-red-100'
                        }`}>
                          {transaction.status.toUpperCase()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Budget Overview */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Budget Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {budgets.map((budget) => (
                    <div key={budget.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="font-normal text-gray-900">{budget.department}</div>
                          <div className="text-sm text-gray-600">{budget.category}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-medium text-gray-900">₹{budget.spentAmount.toLocaleString()}</div>
                          <div className="text-sm text-gray-600">of ₹{budget.allocatedAmount.toLocaleString()}</div>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            budget.status === 'exceeded' ? 'bg-red-500' :
                            (budget.spentAmount / budget.allocatedAmount) > 0.8 ? 'bg-yellow-500' :
                            'bg-green-500'
                          }`}
                          style={{ width: `${Math.min((budget.spentAmount / budget.allocatedAmount) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === 'transactions' && (
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">All Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Date</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Description</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Category</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Amount</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((transaction) => (
                      <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{new Date(transaction.date).toLocaleDateString()}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-normal text-gray-900">{transaction.description}</div>
                          <div className="text-sm text-gray-600">{transaction.reference}</div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="px-2 py-1 rounded-full text-xs font-normal bg-gray-100 text-gray-800">
                            {transaction.category}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className={`font-medium ${
                            transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-normal ${
                            transaction.status === 'completed' ? 'text-green-600 bg-green-100' :
                            transaction.status === 'pending' ? 'text-yellow-600 bg-yellow-100' :
                            'text-red-600 bg-red-100'
                          }`}>
                            {transaction.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-gray-300 text-gray-700 hover:bg-gray-50"
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'inventory' && (
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Inventory Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Item</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Category</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Stock Level</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Unit Price</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Supplier</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-normal text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventory.map((item) => (
                      <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="font-normal text-gray-900">{item.name}</div>
                          <div className="text-sm text-gray-600">{item.location}</div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="px-2 py-1 rounded-full text-xs font-normal bg-blue-100 text-blue-800">
                            {item.category}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{item.quantity} units</div>
                          <div className="text-sm text-gray-600">Min: {item.minStockLevel}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-gray-900">₹{item.unitPrice.toLocaleString()}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-gray-900">{item.supplier}</div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-normal ${
                            item.status === 'in_stock' ? 'text-green-600 bg-green-100' :
                            item.status === 'low_stock' ? 'text-yellow-600 bg-yellow-100' :
                            'text-red-600 bg-red-100'
                          }`}>
                            {item.status.replace('_', ' ').toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-gray-300 text-gray-700 hover:bg-gray-50"
                            >
                              Edit
                            </Button>
                            {item.status !== 'in_stock' && (
                              <Button
                                size="sm"
                                className="bg-blue-600 hover:bg-blue-700 text-white"
                              >
                                Reorder
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'budgets' && (
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900">Budget Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {budgets.map((budget) => (
                  <Card key={budget.id} className="border-gray-200">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{budget.department}</h3>
                          <p className="text-sm text-gray-600">{budget.category} • FY {budget.fiscalYear}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-normal ${
                          budget.status === 'active' ? 'text-green-600 bg-green-100' :
                          budget.status === 'exceeded' ? 'text-red-600 bg-red-100' :
                          'text-gray-600 bg-gray-100'
                        }`}>
                          {budget.status.toUpperCase()}
                        </span>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Allocated:</span>
                          <span className="font-normal">₹{budget.allocatedAmount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Spent:</span>
                          <span className="font-normal">₹{budget.spentAmount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Remaining:</span>
                          <span className={`font-normal ${budget.remainingAmount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            ₹{budget.remainingAmount.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="flex justify-between text-xs text-gray-600 mb-1">
                          <span>Budget Utilization</span>
                          <span>{Math.round((budget.spentAmount / budget.allocatedAmount) * 100)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              budget.status === 'exceeded' ? 'bg-red-500' :
                              (budget.spentAmount / budget.allocatedAmount) > 0.8 ? 'bg-yellow-500' :
                              'bg-green-500'
                            }`}
                            style={{ width: `${Math.min((budget.spentAmount / budget.allocatedAmount) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
