'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable } from '@college-erp/ui'
import { DollarSign, TrendingUp, TrendingDown, PieChart, BarChart3, FileText, Plus, Download } from 'lucide-react'

interface FinanceAccount {
  id: string
  accountCode: string
  accountName: string
  accountType: string
  balance: number
  isActive: boolean
  transactions: FinanceTransaction[]
}

interface FinanceTransaction {
  id: string
  type: string
  amount: number
  description: string
  date: string
  reference: string
}

interface InventoryItem {
  id: string
  itemCode: string
  name: string
  category: string
  quantity: number
  unitPrice: number
  totalValue: number
}

export default function FinanceManagementPage() {
  const [accounts, setAccounts] = useState<FinanceAccount[]>([])
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    fetchFinanceData()
  }, [])

  const fetchFinanceData = async () => {
    try {
      const [financeRes, inventoryRes] = await Promise.all([
        fetch('/api/finance'),
        fetch('/api/finance/inventory')
      ])
      
      const financeData = await financeRes.json()
      const inventoryData = await inventoryRes.json()
      
      setAccounts(financeData)
      setInventory(inventoryData || [])
    } catch (error) {
      console.error('Error fetching finance data:', error)
    } finally {
      setLoading(false)
    }
  }

  const totalAssets = accounts
    .filter(acc => acc.accountType === 'ASSET')
    .reduce((sum, acc) => sum + acc.balance, 0)

  const totalLiabilities = accounts
    .filter(acc => acc.accountType === 'LIABILITY')
    .reduce((sum, acc) => sum + acc.balance, 0)

  const totalRevenue = accounts
    .filter(acc => acc.accountType === 'REVENUE')
    .reduce((sum, acc) => sum + acc.balance, 0)

  const totalExpenses = accounts
    .filter(acc => acc.accountType === 'EXPENSE')
    .reduce((sum, acc) => sum + acc.balance, 0)

  const financeStats = [
    {
      title: 'Total Assets',
      value: `₹${(totalAssets / 100000).toFixed(1)}L`,
      change: '+12.5%',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Total Revenue',
      value: `₹${(totalRevenue / 100000).toFixed(1)}L`,
      change: '+8.3%',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Total Expenses',
      value: `₹${(totalExpenses / 100000).toFixed(1)}L`,
      change: '+5.2%',
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'Net Profit',
      value: `₹${((totalRevenue - totalExpenses) / 100000).toFixed(1)}L`,
      change: '+15.7%',
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  const accountColumns = [
    {
      key: 'accountCode' as keyof FinanceAccount,
      title: 'Account Code',
    },
    {
      key: 'accountName' as keyof FinanceAccount,
      title: 'Account Name',
    },
    {
      key: 'accountType' as keyof FinanceAccount,
      title: 'Type',
      render: (value: string) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value === 'ASSET' ? 'bg-green-100 text-green-800' :
          value === 'LIABILITY' ? 'bg-red-100 text-red-800' :
          value === 'REVENUE' ? 'bg-blue-100 text-blue-800' :
          value === 'EXPENSE' ? 'bg-orange-100 text-orange-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'balance' as keyof FinanceAccount,
      title: 'Balance',
      render: (value: number) => `₹${value.toLocaleString()}`,
    },
    {
      key: 'transactions' as keyof FinanceAccount,
      title: 'Transactions',
      render: (value: FinanceTransaction[]) => value?.length || 0,
    },
  ]

  const inventoryColumns = [
    {
      key: 'itemCode' as keyof InventoryItem,
      title: 'Item Code',
    },
    {
      key: 'name' as keyof InventoryItem,
      title: 'Item Name',
    },
    {
      key: 'category' as keyof InventoryItem,
      title: 'Category',
    },
    {
      key: 'quantity' as keyof InventoryItem,
      title: 'Quantity',
    },
    {
      key: 'unitPrice' as keyof InventoryItem,
      title: 'Unit Price',
      render: (value: number) => `₹${value.toLocaleString()}`,
    },
    {
      key: 'totalValue' as keyof InventoryItem,
      title: 'Total Value',
      render: (value: number) => `₹${value.toLocaleString()}`,
    },
  ]

  const recentTransactions = accounts
    .flatMap(acc => acc.transactions || [])
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading finance data...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">Finance & Inventory Management</h1>
          <p className="text-muted-foreground">
            Manage accounts, transactions, budgets, and inventory
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Financial Report
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Transaction
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {financeStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <span className={`text-sm font-normal ${
                  stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-sm font-normal text-gray-500">
                  {stat.title}
                </p>
                <p className="text-2xl font-medium">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Financial Overview Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <PieChart className="w-5 h-5 mr-2" />
              Account Balance Distribution
            </CardTitle>
            <CardDescription>
              Balance distribution across account types
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {['ASSET', 'LIABILITY', 'REVENUE', 'EXPENSE'].map((type, index) => {
                const typeBalance = accounts
                  .filter(acc => acc.accountType === type)
                  .reduce((sum, acc) => sum + acc.balance, 0)
                const percentage = totalAssets > 0 ? (typeBalance / totalAssets) * 100 : 0
                
                return (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        type === 'ASSET' ? 'bg-green-500' :
                        type === 'LIABILITY' ? 'bg-red-500' :
                        type === 'REVENUE' ? 'bg-blue-500' :
                        'bg-orange-500'
                      }`}></div>
                      <span className="text-sm font-normal">{type}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">₹{(typeBalance / 100000).toFixed(1)}L</p>
                      <p className="text-xs text-gray-500">{percentage.toFixed(1)}%</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Recent Transactions
            </CardTitle>
            <CardDescription>
              Latest financial transactions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTransactions.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No recent transactions</p>
              ) : (
                recentTransactions.map((transaction, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-normal text-sm">{transaction.description}</h4>
                      <p className="text-xs text-gray-500">
                        {transaction.reference} • {new Date(transaction.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`font-medium text-sm ${
                        transaction.type === 'CREDIT' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.type === 'CREDIT' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                      </p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        transaction.type === 'CREDIT' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {transaction.type}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'accounts', label: 'Chart of Accounts' },
            { id: 'transactions', label: 'Transactions' },
            { id: 'inventory', label: 'Inventory' },
            { id: 'budgets', label: 'Budgets' },
            { id: 'reports', label: 'Reports' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-normal text-sm ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'accounts' && (
        <Card>
          <CardHeader>
            <CardTitle>Chart of Accounts</CardTitle>
            <CardDescription>
              Manage your financial account structure
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              data={accounts}
              columns={accountColumns}
              searchable={true}
              pagination={true}
              onRowClick={(account) => {
                console.log('Selected account:', account)
              }}
            />
          </CardContent>
        </Card>
      )}

      {activeTab === 'inventory' && (
        <Card>
          <CardHeader>
            <CardTitle>Inventory Management</CardTitle>
            <CardDescription>
              Track and manage institutional assets and supplies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable
              data={inventory}
              columns={inventoryColumns}
              searchable={true}
              pagination={true}
              onRowClick={(item) => {
                console.log('Selected item:', item)
              }}
            />
          </CardContent>
        </Card>
      )}

      {activeTab === 'budgets' && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Budget vs Actual</CardTitle>
              <CardDescription>
                Compare budgeted amounts with actual spending
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { category: 'Faculty Salaries', budget: 2500000, actual: 2350000 },
                  { category: 'Infrastructure', budget: 1500000, actual: 1650000 },
                  { category: 'Equipment', budget: 800000, actual: 750000 },
                  { category: 'Utilities', budget: 400000, actual: 420000 },
                ].map((item, index) => {
                  const percentage = (item.actual / item.budget) * 100
                  const isOverBudget = percentage > 100
                  
                  return (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-normal">{item.category}</span>
                        <span className={isOverBudget ? 'text-red-600' : 'text-green-600'}>
                          {percentage.toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${isOverBudget ? 'bg-red-500' : 'bg-green-500'}`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Budget: ₹{(item.budget / 100000).toFixed(1)}L</span>
                        <span>Actual: ₹{(item.actual / 100000).toFixed(1)}L</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Budget Allocation</CardTitle>
              <CardDescription>
                Annual budget distribution by category
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { category: 'Salaries & Benefits', amount: 25000000, percentage: 50 },
                  { category: 'Infrastructure', amount: 10000000, percentage: 20 },
                  { category: 'Equipment & Technology', amount: 7500000, percentage: 15 },
                  { category: 'Operations', amount: 5000000, percentage: 10 },
                  { category: 'Others', amount: 2500000, percentage: 5 },
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3 border rounded">
                    <div>
                      <span className="font-normal text-sm">{item.category}</span>
                      <p className="text-xs text-gray-500">{item.percentage}% of total budget</p>
                    </div>
                    <span className="font-medium">₹{(item.amount / 10000000).toFixed(1)}Cr</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <FileText className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <h3 className="font-normal">Balance Sheet</h3>
              <p className="text-sm text-gray-500 mt-1">Assets, liabilities, and equity</p>
              <Button className="mt-3" size="sm">Generate</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <BarChart3 className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <h3 className="font-normal">P&L Statement</h3>
              <p className="text-sm text-gray-500 mt-1">Profit and loss analysis</p>
              <Button className="mt-3" size="sm" variant="outline">Generate</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <h3 className="font-normal">Cash Flow</h3>
              <p className="text-sm text-gray-500 mt-1">Cash inflows and outflows</p>
              <Button className="mt-3" size="sm" variant="outline">Generate</Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
