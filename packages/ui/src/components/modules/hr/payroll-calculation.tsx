'use client'

import React, { useState } from 'react'
import { Calculator, DollarSign, FileText, Download, Users, TrendingUp, AlertCircle } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
import { Input } from '../../ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog'
import { Progress } from '../../ui/progress'
import { cn } from '../../../lib/utils'

interface Employee {
  id: string
  employeeId: string
  name: string
  designation: string
  department: string
  joiningDate: Date
  basicSalary: number
  grade: string
  bankAccount: string
  panNumber: string
  pfNumber?: string
  esiNumber?: string
}

interface PayrollComponent {
  id: string
  name: string
  type: 'earning' | 'deduction'
  calculationType: 'fixed' | 'percentage' | 'formula'
  value: number
  isStatutory: boolean
  isActive: boolean
}

interface PayrollRecord {
  id: string
  employeeId: string
  month: string
  year: number
  basicSalary: number
  earnings: { [key: string]: number }
  deductions: { [key: string]: number }
  grossSalary: number
  totalDeductions: number
  netSalary: number
  status: 'draft' | 'processed' | 'paid'
  processedDate?: Date
  paidDate?: Date
}

interface PayrollCalculationProps {
  employees?: Employee[]
  payrollComponents?: PayrollComponent[]
  payrollRecords?: PayrollRecord[]
  onProcessPayroll?: (month: string, year: number) => void
  onGeneratePayslip?: (recordId: string) => void
  className?: string
}

export function PayrollCalculation({ 
  employees = [],
  payrollComponents = [],
  payrollRecords = [],
  onProcessPayroll,
  onGeneratePayslip,
  className 
}: PayrollCalculationProps) {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth().toString())
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString())
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)

  // Mock data if none provided
  const mockEmployees: Employee[] = [
    {
      id: '1',
      employeeId: 'EMP001',
      name: 'Dr. Rajesh Kumar',
      designation: 'Professor',
      department: 'Computer Science',
      joiningDate: new Date('2020-01-15'),
      basicSalary: 75000,
      grade: 'A',
      bankAccount: '1234567890',
      panNumber: 'ABCDE1234F',
      pfNumber: 'PF123456',
      esiNumber: 'ESI789012'
    },
    {
      id: '2',
      employeeId: 'EMP002',
      name: 'Ms. Priya Sharma',
      designation: 'Assistant Professor',
      department: 'Mathematics',
      joiningDate: new Date('2021-06-01'),
      basicSalary: 55000,
      grade: 'B',
      bankAccount: '0987654321',
      panNumber: 'FGHIJ5678K'
    }
  ]

  const mockPayrollComponents: PayrollComponent[] = [
    { id: '1', name: 'Basic Salary', type: 'earning', calculationType: 'fixed', value: 0, isStatutory: false, isActive: true },
    { id: '2', name: 'HRA', type: 'earning', calculationType: 'percentage', value: 40, isStatutory: false, isActive: true },
    { id: '3', name: 'DA', type: 'earning', calculationType: 'percentage', value: 15, isStatutory: false, isActive: true },
    { id: '4', name: 'Medical Allowance', type: 'earning', calculationType: 'fixed', value: 2000, isStatutory: false, isActive: true },
    { id: '5', name: 'PF Contribution', type: 'deduction', calculationType: 'percentage', value: 12, isStatutory: true, isActive: true },
    { id: '6', name: 'ESI Contribution', type: 'deduction', calculationType: 'percentage', value: 0.75, isStatutory: true, isActive: true },
    { id: '7', name: 'Professional Tax', type: 'deduction', calculationType: 'fixed', value: 200, isStatutory: true, isActive: true },
    { id: '8', name: 'Income Tax', type: 'deduction', calculationType: 'formula', value: 0, isStatutory: true, isActive: true }
  ]

  const mockPayrollRecords: PayrollRecord[] = [
    {
      id: '1',
      employeeId: '1',
      month: 'October',
      year: 2024,
      basicSalary: 75000,
      earnings: {
        'Basic Salary': 75000,
        'HRA': 30000,
        'DA': 11250,
        'Medical Allowance': 2000
      },
      deductions: {
        'PF Contribution': 9000,
        'ESI Contribution': 562.5,
        'Professional Tax': 200,
        'Income Tax': 8500
      },
      grossSalary: 118250,
      totalDeductions: 18262.5,
      netSalary: 99987.5,
      status: 'processed',
      processedDate: new Date('2024-10-25')
    }
  ]

  const employeeData = employees.length > 0 ? employees : mockEmployees
  const componentData = payrollComponents.length > 0 ? payrollComponents : mockPayrollComponents
  const recordData = payrollRecords.length > 0 ? payrollRecords : mockPayrollRecords

  const calculatePayroll = (employee: Employee): PayrollRecord => {
    const earnings: { [key: string]: number } = {}
    const deductions: { [key: string]: number } = {}

    // Calculate earnings
    componentData.filter(c => c.type === 'earning' && c.isActive).forEach(component => {
      if (component.name === 'Basic Salary') {
        earnings[component.name] = employee.basicSalary
      } else if (component.calculationType === 'percentage') {
        earnings[component.name] = (employee.basicSalary * component.value) / 100
      } else if (component.calculationType === 'fixed') {
        earnings[component.name] = component.value
      }
    })

    const grossSalary = Object.values(earnings).reduce((sum, value) => sum + value, 0)

    // Calculate deductions
    componentData.filter(c => c.type === 'deduction' && c.isActive).forEach(component => {
      if (component.calculationType === 'percentage') {
        if (component.name === 'PF Contribution') {
          deductions[component.name] = (employee.basicSalary * component.value) / 100
        } else {
          deductions[component.name] = (grossSalary * component.value) / 100
        }
      } else if (component.calculationType === 'fixed') {
        deductions[component.name] = component.value
      } else if (component.calculationType === 'formula' && component.name === 'Income Tax') {
        // Simplified tax calculation
        const taxableIncome = grossSalary * 12 // Annual
        let tax = 0
        if (taxableIncome > 500000) {
          tax = (taxableIncome - 500000) * 0.2
        } else if (taxableIncome > 250000) {
          tax = (taxableIncome - 250000) * 0.05
        }
        deductions[component.name] = tax / 12 // Monthly
      }
    })

    const totalDeductions = Object.values(deductions).reduce((sum, value) => sum + value, 0)
    const netSalary = grossSalary - totalDeductions

    return {
      id: Date.now().toString(),
      employeeId: employee.id,
      month: getMonthName(parseInt(selectedMonth)),
      year: parseInt(selectedYear),
      basicSalary: employee.basicSalary,
      earnings,
      deductions,
      grossSalary,
      totalDeductions,
      netSalary,
      status: 'draft'
    }
  }

  const handleProcessPayroll = async () => {
    setIsProcessing(true)
    setProcessingProgress(0)

    // Simulate processing
    const interval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsProcessing(false)
          onProcessPayroll?.(getMonthName(parseInt(selectedMonth)), parseInt(selectedYear))
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const getMonthName = (monthIndex: number) => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June',
                   'July', 'August', 'September', 'October', 'November', 'December']
    return months[monthIndex]
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-800'
      case 'processed': return 'bg-blue-100 text-blue-800'
      case 'paid': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const statistics = {
    totalEmployees: employeeData.length,
    processedRecords: recordData.filter(r => r.status === 'processed' || r.status === 'paid').length,
    totalPayroll: recordData.reduce((acc, r) => acc + r.netSalary, 0),
    avgSalary: recordData.length > 0 ? recordData.reduce((acc, r) => acc + r.netSalary, 0) / recordData.length : 0
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium">Payroll Calculation</h2>
          <p className="text-gray-600">Process salaries and generate payslips</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Salary Structure
          </Button>
          <Button onClick={handleProcessPayroll} disabled={isProcessing}>
            <Calculator className="h-4 w-4 mr-2" />
            {isProcessing ? 'Processing...' : 'Process Payroll'}
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Employees</p>
                <p className="text-2xl font-medium">{statistics.totalEmployees}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Processed</p>
                <p className="text-2xl font-medium text-green-600">{statistics.processedRecords}</p>
              </div>
              <Calculator className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Total Payroll</p>
                <p className="text-2xl font-medium">₹{statistics.totalPayroll.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-normal text-gray-600">Avg Salary</p>
                <p className="text-2xl font-medium">₹{statistics.avgSalary.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Processing Status */}
      {isProcessing && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-normal">Processing Payroll...</span>
                <span className="text-sm text-gray-500">{processingProgress}%</span>
              </div>
              <Progress value={processingProgress} className="w-full" />
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calculator className="h-4 w-4" />
                Calculating salaries, deductions, and generating payslips...
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Period Selection */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4 items-center">
            <div>
              <label className="text-sm font-normal">Month</label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-40">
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
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-32">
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
        </CardContent>
      </Card>

      {/* Employee Payroll Records */}
      <div className="space-y-4">
        {employeeData.map((employee) => {
          const record = recordData.find(r => r.employeeId === employee.id && 
                                           r.month === getMonthName(parseInt(selectedMonth)) && 
                                           r.year === parseInt(selectedYear))
          const calculatedRecord = record || calculatePayroll(employee)

          return (
            <Card key={employee.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div>
                        <h3 className="font-semibold">{employee.name}</h3>
                        <p className="text-sm text-gray-600">{employee.employeeId} • {employee.designation}</p>
                        <p className="text-sm text-gray-600">{employee.department}</p>
                      </div>
                      <Badge className={getStatusColor(calculatedRecord.status)}>
                        {calculatedRecord.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Basic Salary</p>
                        <p className="font-normal">₹{employee.basicSalary.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Gross Salary</p>
                        <p className="font-normal">₹{calculatedRecord.grossSalary.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Total Deductions</p>
                        <p className="font-normal text-red-600">₹{calculatedRecord.totalDeductions.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Net Salary</p>
                        <p className="font-medium text-green-600">₹{calculatedRecord.netSalary.toLocaleString()}</p>
                      </div>
                    </div>

                    {/* Detailed Breakdown */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-normal text-sm mb-2 text-green-700">Earnings</h4>
                        <div className="space-y-1 text-sm">
                          {Object.entries(calculatedRecord.earnings).map(([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <span className="text-gray-600">{key}:</span>
                              <span>₹{value.toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-normal text-sm mb-2 text-red-700">Deductions</h4>
                        <div className="space-y-1 text-sm">
                          {Object.entries(calculatedRecord.deductions).map(([key, value]) => (
                            <div key={key} className="flex justify-between">
                              <span className="text-gray-600">{key}:</span>
                              <span>₹{value.toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <Button size="sm" variant="outline" onClick={() => onGeneratePayslip?.(calculatedRecord.id)}>
                      <Download className="h-3 w-3 mr-1" />
                      Payslip
                    </Button>
                    <Button size="sm" onClick={() => setSelectedEmployee(employee)}>
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Payroll Components */}
      <Card>
        <CardHeader>
          <CardTitle>Salary Components</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-normal mb-3 text-green-700">Earnings</h4>
              <div className="space-y-2">
                {componentData.filter(c => c.type === 'earning' && c.isActive).map((component) => (
                  <div key={component.id} className="flex justify-between items-center p-2 bg-green-50 rounded">
                    <span className="text-sm">{component.name}</span>
                    <div className="flex items-center gap-2">
                      {component.isStatutory && <Badge variant="outline" className="text-xs">Statutory</Badge>}
                      <span className="text-sm font-normal">
                        {component.calculationType === 'percentage' ? `${component.value}%` : 
                         component.calculationType === 'fixed' ? `₹${component.value}` : 'Formula'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-normal mb-3 text-red-700">Deductions</h4>
              <div className="space-y-2">
                {componentData.filter(c => c.type === 'deduction' && c.isActive).map((component) => (
                  <div key={component.id} className="flex justify-between items-center p-2 bg-red-50 rounded">
                    <span className="text-sm">{component.name}</span>
                    <div className="flex items-center gap-2">
                      {component.isStatutory && <Badge variant="outline" className="text-xs">Statutory</Badge>}
                      <span className="text-sm font-normal">
                        {component.calculationType === 'percentage' ? `${component.value}%` : 
                         component.calculationType === 'fixed' ? `₹${component.value}` : 'Formula'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
