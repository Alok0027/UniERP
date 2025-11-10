'use client'

import { useState, useEffect } from 'react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable } from '@college-erp/ui'
import { PayrollCalculation, PerformanceAppraisal, LeaveManagement, BiometricIntegration } from '@college-erp/ui'
import { DollarSign, Award, Calendar, Fingerprint, Users, FileText, UserPlus, TrendingUp } from 'lucide-react'

interface Employee {
  id: string
  employeeId: string
  user: {
    firstName: string
    lastName: string
    email: string
    phone: string
  }
  department: string
  designation: string
  dateOfJoining: string
  salary: number
  isActive: boolean
  payrollRecords: PayrollRecord[]
  leaveRecords: LeaveRecord[]
  performanceReviews: PerformanceReview[]
}

interface PayrollRecord {
  id: string
  month: number
  year: number
  netSalary: number
  status: string
}

interface LeaveRecord {
  id: string
  leaveType: string
  startDate: string
  endDate: string
  days: number
  status: string
}

interface PerformanceReview {
  id: string
  reviewPeriod: string
  rating: number
  reviewDate: string
}

export default function HRManagementPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('employees')
  const [selectedDepartment, setSelectedDepartment] = useState('ALL')

  useEffect(() => {
    fetchEmployees()
  }, [selectedDepartment])

  const fetchEmployees = async () => {
    try {
      const params = new URLSearchParams()
      if (selectedDepartment !== 'ALL') params.append('department', selectedDepartment)
      
      const response = await fetch(`/api/hr?${params}`)
      const data = await response.json()
      setEmployees(data)
    } catch (error) {
      console.error('Error fetching employees:', error)
    } finally {
      setLoading(false)
    }
  }

  const hrStats = [
    {
      title: 'Total Employees',
      value: employees.length.toString(),
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Active Employees',
      value: employees.filter(e => e.isActive).length.toString(),
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Monthly Payroll',
      value: `₹${(employees.reduce((sum, emp) => sum + emp.salary, 0) / 100000).toFixed(1)}L`,
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Pending Leaves',
      value: employees.reduce((sum, emp) => sum + emp.leaveRecords.filter(l => l.status === 'PENDING').length, 0).toString(),
      icon: Calendar,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  const employeeColumns = [
    {
      key: 'employeeId' as keyof Employee,
      title: 'Employee ID',
    },
    {
      key: 'user' as keyof Employee,
      title: 'Name',
      render: (value: any) => `${value.firstName} ${value.lastName}`,
    },
    {
      key: 'user' as keyof Employee,
      title: 'Email',
      render: (value: any) => value.email,
    },
    {
      key: 'department' as keyof Employee,
      title: 'Department',
    },
    {
      key: 'designation' as keyof Employee,
      title: 'Designation',
    },
    {
      key: 'dateOfJoining' as keyof Employee,
      title: 'Joining Date',
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
    {
      key: 'salary' as keyof Employee,
      title: 'Salary',
      render: (value: number) => `₹${value.toLocaleString()}`,
    },
    {
      key: 'isActive' as keyof Employee,
      title: 'Status',
      render: (value: boolean) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {value ? 'Active' : 'Inactive'}
        </span>
      ),
    },
  ]

  const pendingLeaves = employees
    .flatMap(emp => emp.leaveRecords.filter(leave => leave.status === 'PENDING'))
    .slice(0, 5)

  const recentHires = employees
    .filter(emp => new Date(emp.dateOfJoining) > new Date(Date.now() - 90*24*60*60*1000))
    .slice(0, 5)

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading HR data...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-medium">HR & Payroll Management</h1>
          <p className="text-muted-foreground">
            Manage employees, payroll, leaves, and performance
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Payroll Report
          </Button>
          <Button>
            <UserPlus className="w-4 h-4 mr-2" />
            Add Employee
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {hrStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-normal text-gray-500">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-medium">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Pending Leave Requests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Pending Leave Requests
            </CardTitle>
            <CardDescription>
              Leave applications awaiting approval
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingLeaves.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No pending leave requests</p>
              ) : (
                pendingLeaves.map((leave, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-normal text-sm">Employee #{leave.id}</h4>
                      <p className="text-xs text-gray-500">
                        {leave.leaveType} • {leave.days} days
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline">Approve</Button>
                      <Button size="sm" variant="outline">Reject</Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Hires */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <UserPlus className="w-5 h-5 mr-2" />
              Recent Hires
            </CardTitle>
            <CardDescription>
              New employees in the last 90 days
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentHires.length === 0 ? (
                <p className="text-center text-gray-500 py-4">No recent hires</p>
              ) : (
                recentHires.map((employee, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-normal text-sm">
                        {employee.user.firstName} {employee.user.lastName}
                      </h4>
                      <p className="text-xs text-gray-500">{employee.designation}</p>
                      <p className="text-xs text-gray-400">
                        Joined: {new Date(employee.dateOfJoining).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Payroll Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <DollarSign className="w-5 h-5 mr-2" />
              Payroll Summary
            </CardTitle>
            <CardDescription>
              Current month payroll overview
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-normal">Total Gross Salary</span>
                <span className="font-medium">₹{(employees.reduce((sum, emp) => sum + emp.salary, 0)).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-normal">Total Deductions</span>
                <span className="font-medium text-red-600">₹{(employees.reduce((sum, emp) => sum + emp.salary * 0.12, 0)).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-normal">Net Payroll</span>
                <span className="font-medium text-green-600">₹{(employees.reduce((sum, emp) => sum + emp.salary * 0.88, 0)).toLocaleString()}</span>
              </div>
              <Button className="w-full" size="sm">
                Process Payroll
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'employees', label: 'Employees' },
            { id: 'payroll', label: 'Payroll' },
            { id: 'leaves', label: 'Leave Management' },
            { id: 'performance', label: 'Performance' },
            { id: 'recruitment', label: 'Recruitment' },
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
      {activeTab === 'employees' && (
        <Card>
          <CardHeader>
            <CardTitle>Employee Management</CardTitle>
            <CardDescription>
              Manage employee records and information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <select 
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-3 py-2 border border-input rounded-md text-sm"
              >
                <option value="ALL">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Administration">Administration</option>
              </select>
            </div>
            <DataTable
              data={employees}
              columns={employeeColumns}
              searchable={true}
              pagination={true}
              onRowClick={(employee) => {
                console.log('Selected employee:', employee)
              }}
            />
          </CardContent>
        </Card>
      )}

      {activeTab === 'payroll' && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Payroll Processing</CardTitle>
              <CardDescription>
                Monthly payroll management
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-normal">February 2024 Payroll</h4>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Processed</span>
                  </div>
                  <p className="text-sm text-gray-500">Total: ₹45,67,890</p>
                  <p className="text-xs text-gray-400">Processed on: 28 Feb 2024</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-normal">March 2024 Payroll</h4>
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Pending</span>
                  </div>
                  <p className="text-sm text-gray-500">Total: ₹46,12,340</p>
                  <Button className="mt-2" size="sm">Process Now</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Salary Components</CardTitle>
              <CardDescription>
                Standard salary structure breakdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between p-2 border-b">
                  <span className="text-sm">Basic Salary</span>
                  <span className="text-sm font-normal">60%</span>
                </div>
                <div className="flex justify-between p-2 border-b">
                  <span className="text-sm">HRA</span>
                  <span className="text-sm font-normal">20%</span>
                </div>
                <div className="flex justify-between p-2 border-b">
                  <span className="text-sm">Special Allowance</span>
                  <span className="text-sm font-normal">15%</span>
                </div>
                <div className="flex justify-between p-2 border-b">
                  <span className="text-sm">Other Allowances</span>
                  <span className="text-sm font-normal">5%</span>
                </div>
                <div className="flex justify-between p-2 border-t font-normal">
                  <span className="text-sm">Total Gross</span>
                  <span className="text-sm">100%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'performance' && (
        <Card>
          <CardHeader>
            <CardTitle>Performance Management</CardTitle>
            <CardDescription>
              Employee performance reviews and ratings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {employees.slice(0, 6).map((employee, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-normal text-sm">
                          {employee.user.firstName} {employee.user.lastName}
                        </h4>
                        <p className="text-xs text-gray-500">{employee.designation}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Performance Rating</span>
                        <span className="font-normal">
                          {employee.performanceReviews[0]?.rating || 'N/A'}/5
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${((employee.performanceReviews[0]?.rating || 0) / 5) * 100}%` }}
                        ></div>
                      </div>
                      <Button size="sm" variant="outline" className="w-full">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        Review
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
