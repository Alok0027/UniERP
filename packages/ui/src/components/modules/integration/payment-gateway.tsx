'use client'

import { useState } from 'react'
import { 
  CreditCard, 
  DollarSign, 
  CheckCircle, 
  XCircle, 
  Clock, 
  RefreshCw,
  Download,
  Eye,
  Filter,
  Search,
  Settings,
  AlertTriangle,
  TrendingUp,
  Wallet,
  Building,
  Smartphone,
  Globe,
  Shield,
  Receipt
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Badge } from '../../ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/table'
import { Switch } from '../../ui/switch'
import { Progress } from '../../ui/progress'

interface PaymentGateway {
  id: string
  name: string
  provider: 'razorpay' | 'payu' | 'ccavenue' | 'instamojo' | 'phonepe' | 'googlepay'
  status: 'active' | 'inactive' | 'maintenance'
  transactionFee: number
  settlementTime: string
  supportedMethods: string[]
  monthlyVolume: number
  successRate: number
  apiKey?: string
  isLive: boolean
}

interface Transaction {
  id: string
  orderId: string
  studentId: string
  studentName: string
  amount: number
  fee: number
  gateway: string
  method: string
  status: 'success' | 'failed' | 'pending' | 'refunded'
  timestamp: string
  description: string
  receiptUrl?: string
  refundId?: string
}

interface PaymentMethod {
  id: string
  name: string
  icon: any
  enabled: boolean
  processingFee: number
  description: string
}

export function PaymentGatewayIntegration() {
  const [selectedGateway, setSelectedGateway] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const paymentGateways: PaymentGateway[] = [
    {
      id: '1',
      name: 'Razorpay',
      provider: 'razorpay',
      status: 'active',
      transactionFee: 2.0,
      settlementTime: 'T+2 days',
      supportedMethods: ['Credit Card', 'Debit Card', 'Net Banking', 'UPI', 'Wallet'],
      monthlyVolume: 2500000,
      successRate: 98.5,
      apiKey: 'rzp_live_***********',
      isLive: true
    },
    {
      id: '2',
      name: 'PayU',
      provider: 'payu',
      status: 'active',
      transactionFee: 2.3,
      settlementTime: 'T+3 days',
      supportedMethods: ['Credit Card', 'Debit Card', 'Net Banking', 'EMI'],
      monthlyVolume: 1800000,
      successRate: 96.8,
      apiKey: 'payu_live_***********',
      isLive: true
    },
    {
      id: '3',
      name: 'PhonePe',
      provider: 'phonepe',
      status: 'inactive',
      transactionFee: 1.8,
      settlementTime: 'T+1 day',
      supportedMethods: ['UPI', 'Wallet', 'Card'],
      monthlyVolume: 0,
      successRate: 0,
      isLive: false
    }
  ]

  const transactions: Transaction[] = [
    {
      id: 'TXN001',
      orderId: 'ORD2024001',
      studentId: 'STU001',
      studentName: 'Rahul Sharma',
      amount: 50000,
      fee: 1000,
      gateway: 'Razorpay',
      method: 'UPI',
      status: 'success',
      timestamp: '2024-01-20T10:30:00Z',
      description: 'Semester Fee Payment - Spring 2024',
      receiptUrl: '/receipts/TXN001.pdf'
    },
    {
      id: 'TXN002',
      orderId: 'ORD2024002',
      studentId: 'STU002',
      studentName: 'Priya Patel',
      amount: 25000,
      fee: 500,
      gateway: 'PayU',
      method: 'Credit Card',
      status: 'failed',
      timestamp: '2024-01-20T11:15:00Z',
      description: 'Hostel Fee Payment'
    },
    {
      id: 'TXN003',
      orderId: 'ORD2024003',
      studentId: 'STU003',
      studentName: 'Amit Kumar',
      amount: 15000,
      fee: 300,
      gateway: 'Razorpay',
      method: 'Net Banking',
      status: 'pending',
      timestamp: '2024-01-20T12:00:00Z',
      description: 'Library Fine Payment'
    }
  ]

  const paymentMethods: PaymentMethod[] = [
    {
      id: '1',
      name: 'Credit/Debit Cards',
      icon: CreditCard,
      enabled: true,
      processingFee: 2.0,
      description: 'Visa, Mastercard, RuPay cards'
    },
    {
      id: '2',
      name: 'UPI',
      icon: Smartphone,
      enabled: true,
      processingFee: 0.0,
      description: 'PhonePe, GPay, Paytm, BHIM'
    },
    {
      id: '3',
      name: 'Net Banking',
      icon: Building,
      enabled: true,
      processingFee: 1.5,
      description: 'All major banks supported'
    },
    {
      id: '4',
      name: 'Wallets',
      icon: Wallet,
      enabled: false,
      processingFee: 1.8,
      description: 'Paytm, Mobikwik, Amazon Pay'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800'
      case 'failed': return 'bg-red-100 text-red-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'refunded': return 'bg-blue-100 text-blue-800'
      case 'active': return 'bg-green-100 text-green-800'
      case 'inactive': return 'bg-gray-100 text-gray-800'
      case 'maintenance': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getGatewayIcon = (provider: string) => {
    switch (provider) {
      case 'razorpay': return <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-medium">RZ</div>
      case 'payu': return <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center text-white text-xs font-medium">PU</div>
      case 'phonepe': return <div className="w-8 h-8 bg-purple-600 rounded flex items-center justify-center text-white text-xs font-medium">PP</div>
      default: return <CreditCard className="w-8 h-8 text-gray-400" />
    }
  }

  const filteredTransactions = transactions.filter(txn => {
    const matchesSearch = txn.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         txn.orderId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGateway = selectedGateway === 'all' || txn.gateway === selectedGateway
    const matchesStatus = filterStatus === 'all' || txn.status === filterStatus
    return matchesSearch && matchesGateway && matchesStatus
  })

  const totalVolume = transactions.reduce((sum, txn) => sum + txn.amount, 0)
  const successfulTransactions = transactions.filter(txn => txn.status === 'success').length
  const successRate = (successfulTransactions / transactions.length) * 100

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-medium tracking-tight">Payment Gateway Integration</h2>
          <p className="text-muted-foreground">
            Manage payment gateways, transactions, and financial integrations
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Gateway Settings
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Total Volume</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">₹{(totalVolume / 100000).toFixed(1)}L</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">{successRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              +2.1% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Active Gateways</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">
              {paymentGateways.filter(g => g.status === 'active').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Out of {paymentGateways.length} configured
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Pending Settlements</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">₹2.3L</div>
            <p className="text-xs text-muted-foreground">
              Expected in 2 days
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="gateways" className="space-y-4">
        <TabsList>
          <TabsTrigger value="gateways">Payment Gateways</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="methods">Payment Methods</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="gateways" className="space-y-4">
          {/* Payment Gateways */}
          <div className="grid gap-4">
            {paymentGateways.map((gateway) => (
              <Card key={gateway.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {getGatewayIcon(gateway.provider)}
                      <div>
                        <CardTitle>{gateway.name}</CardTitle>
                        <CardDescription>
                          {gateway.transactionFee}% fee • {gateway.settlementTime}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(gateway.status)}>
                        {gateway.status}
                      </Badge>
                      <Switch checked={gateway.status === 'active'} />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <span className="text-sm font-normal">Monthly Volume:</span>
                      <p className="text-lg font-medium">₹{(gateway.monthlyVolume / 100000).toFixed(1)}L</p>
                    </div>
                    <div>
                      <span className="text-sm font-normal">Success Rate:</span>
                      <p className="text-lg font-medium">{gateway.successRate}%</p>
                    </div>
                    <div>
                      <span className="text-sm font-normal">Environment:</span>
                      <p className="text-sm">{gateway.isLive ? 'Live' : 'Test'}</p>
                    </div>
                    <div>
                      <span className="text-sm font-normal">API Key:</span>
                      <p className="text-sm font-mono">{gateway.apiKey || 'Not configured'}</p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <span className="text-sm font-normal">Supported Methods:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {gateway.supportedMethods.map((method) => (
                        <Badge key={method} variant="outline" className="text-xs">
                          {method}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Settings className="mr-1 h-4 w-4" />
                      Configure
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="mr-1 h-4 w-4" />
                      View Logs
                    </Button>
                    <Button size="sm" variant="outline">
                      <RefreshCw className="mr-1 h-4 w-4" />
                      Test Connection
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Filter Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search by student name or order ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={selectedGateway} onValueChange={setSelectedGateway}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="All Gateways" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Gateways</SelectItem>
                    <SelectItem value="Razorpay">Razorpay</SelectItem>
                    <SelectItem value="PayU">PayU</SelectItem>
                    <SelectItem value="PhonePe">PhonePe</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="refunded">Refunded</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Transactions Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions ({filteredTransactions.length} records)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Transaction</TableHead>
                      <TableHead>Student</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Gateway</TableHead>
                      <TableHead>Method</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell>
                          <div>
                            <div className="font-normal">{transaction.id}</div>
                            <div className="text-sm text-muted-foreground">{transaction.orderId}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-normal">{transaction.studentName}</div>
                            <div className="text-sm text-muted-foreground">{transaction.studentId}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-normal">₹{transaction.amount.toLocaleString()}</div>
                            <div className="text-sm text-muted-foreground">Fee: ₹{transaction.fee}</div>
                          </div>
                        </TableCell>
                        <TableCell>{transaction.gateway}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{transaction.method}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(transaction.status)}>
                            {transaction.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">
                          {new Date(transaction.timestamp).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button size="sm" variant="ghost">
                              <Eye className="h-4 w-4" />
                            </Button>
                            {transaction.receiptUrl && (
                              <Button size="sm" variant="ghost">
                                <Receipt className="h-4 w-4" />
                              </Button>
                            )}
                            {transaction.status === 'success' && (
                              <Button size="sm" variant="ghost">
                                <RefreshCw className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="methods" className="space-y-4">
          {/* Payment Methods */}
          <div className="grid gap-4 md:grid-cols-2">
            {paymentMethods.map((method) => {
              const IconComponent = method.icon
              return (
                <Card key={method.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <IconComponent className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{method.name}</CardTitle>
                          <CardDescription>{method.description}</CardDescription>
                        </div>
                      </div>
                      <Switch checked={method.enabled} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-sm text-muted-foreground">Processing Fee:</span>
                        <p className="font-normal">{method.processingFee}%</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Configure
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          {/* Analytics Dashboard */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Gateway Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentGateways.filter(g => g.status === 'active').map((gateway) => (
                    <div key={gateway.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{gateway.name}</span>
                        <span>{gateway.successRate}%</span>
                      </div>
                      <Progress value={gateway.successRate} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Transaction Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm">Total Transactions</span>
                    <span className="font-normal">{transactions.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Successful</span>
                    <span className="font-normal text-green-600">
                      {transactions.filter(t => t.status === 'success').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Failed</span>
                    <span className="font-normal text-red-600">
                      {transactions.filter(t => t.status === 'failed').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Pending</span>
                    <span className="font-normal text-yellow-600">
                      {transactions.filter(t => t.status === 'pending').length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
