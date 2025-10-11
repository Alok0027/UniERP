'use client'

import { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { redirect } from 'next/navigation'
import { Header, Sidebar } from '@college-erp/ui'
import { 
  Home, 
  Users, 
  UserCheck, 
  Calendar, 
  BookOpen, 
  ClipboardList, 
  DollarSign, 
  Library, 
  Building, 
  Bus, 
  UserCog, 
  PieChart, 
  GraduationCap, 
  MessageSquare, 
  BarChart3, 
  Shield, 
  Smartphone, 
  Brain, 
  Settings,
  LogOut,
  Database,
  FileText,
  Globe,
  Zap,
  Activity
} from 'lucide-react'

const adminSidebarItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: Home,
    isActive: true,
  },
  {
    title: 'User Management',
    href: '/dashboard/users',
    icon: Users,
    children: [
      { title: 'All Users', href: '/dashboard/users/all', icon: Users },
      { title: 'Students', href: '/dashboard/users/students', icon: GraduationCap },
      { title: 'Faculty', href: '/dashboard/users/faculty', icon: UserCog },
      { title: 'Staff', href: '/dashboard/users/staff', icon: UserCheck },
      { title: 'Roles & Permissions', href: '/dashboard/users/roles', icon: Shield },
    ]
  },
  {
    title: 'Academic Management',
    href: '/dashboard/academic',
    icon: BookOpen,
    children: [
      { title: 'Courses', href: '/dashboard/academic/courses', icon: BookOpen },
      { title: 'Subjects', href: '/dashboard/academic/subjects', icon: FileText },
      { title: 'Curriculum', href: '/dashboard/academic/curriculum', icon: Calendar },
      { title: 'Departments', href: '/dashboard/academic/departments', icon: Building },
    ]
  },
  {
    title: 'Admission Control',
    href: '/dashboard/admissions',
    icon: UserCog,
    children: [
      { title: 'Applications', href: '/dashboard/admissions/applications', icon: FileText },
      { title: 'Approval Workflow', href: '/dashboard/admissions/workflow', icon: Activity },
      { title: 'Merit Lists', href: '/dashboard/admissions/merit', icon: BarChart3 },
      { title: 'Seat Matrix', href: '/dashboard/admissions/seats', icon: Calendar },
    ]
  },
  {
    title: 'Attendance System',
    href: '/dashboard/attendance',
    icon: UserCheck,
    children: [
      { title: 'Real-time Tracking', href: '/dashboard/attendance/tracking', icon: Activity },
      { title: 'Reports', href: '/dashboard/attendance/reports', icon: BarChart3 },
      { title: 'Defaulters', href: '/dashboard/attendance/defaulters', icon: Users },
    ]
  },
  {
    title: 'Examination Control',
    href: '/dashboard/examinations',
    icon: ClipboardList,
    children: [
      { title: 'Exam Management', href: '/dashboard/examinations/management', icon: ClipboardList },
      { title: 'Results Processing', href: '/dashboard/examinations/results', icon: BarChart3 },
      { title: 'Grade Analytics', href: '/dashboard/examinations/analytics', icon: Activity },
    ]
  },
  {
    title: 'Financial Management',
    href: '/dashboard/finance',
    icon: DollarSign,
    children: [
      { title: 'Fee Management', href: '/dashboard/finance/fees', icon: DollarSign },
      { title: 'Budget Planning', href: '/dashboard/finance/budget', icon: PieChart },
      { title: 'Financial Reports', href: '/dashboard/finance/reports', icon: BarChart3 },
      { title: 'Audit Trail', href: '/dashboard/finance/audit', icon: Shield },
    ]
  },
  {
    title: 'Infrastructure',
    href: '/dashboard/infrastructure',
    icon: Building,
    children: [
      { title: 'Library System', href: '/dashboard/infrastructure/library', icon: Library },
      { title: 'Hostel Management', href: '/dashboard/infrastructure/hostel', icon: Building },
      { title: 'Transport', href: '/dashboard/infrastructure/transport', icon: Bus },
      { title: 'Facilities', href: '/dashboard/infrastructure/facilities', icon: Settings },
    ]
  },
  {
    title: 'HR & Payroll',
    href: '/dashboard/hr',
    icon: UserCog,
    children: [
      { title: 'Employee Management', href: '/dashboard/hr/employees', icon: Users },
      { title: 'Payroll Processing', href: '/dashboard/hr/payroll', icon: DollarSign },
      { title: 'Performance', href: '/dashboard/hr/performance', icon: BarChart3 },
      { title: 'Recruitment', href: '/dashboard/hr/recruitment', icon: UserCog },
    ]
  },
  {
    title: 'Communication Hub',
    href: '/dashboard/communication',
    icon: MessageSquare,
    children: [
      { title: 'Announcements', href: '/dashboard/communication/announcements', icon: MessageSquare },
      { title: 'Notifications', href: '/dashboard/communication/notifications', icon: Activity },
      { title: 'Email Campaigns', href: '/dashboard/communication/email', icon: Globe },
      { title: 'SMS Gateway', href: '/dashboard/communication/sms', icon: Smartphone },
    ]
  },
  {
    title: 'Analytics & Reports',
    href: '/dashboard/analytics',
    icon: BarChart3,
    children: [
      { title: 'Dashboard Analytics', href: '/dashboard/analytics/dashboard', icon: Activity },
      { title: 'Custom Reports', href: '/dashboard/analytics/reports', icon: FileText },
      { title: 'Data Export', href: '/dashboard/analytics/export', icon: Database },
      { title: 'Insights', href: '/dashboard/analytics/insights', icon: Brain },
    ]
  },
  {
    title: 'System Administration',
    href: '/dashboard/system',
    icon: Settings,
    children: [
      { title: 'System Settings', href: '/dashboard/system/settings', icon: Settings },
      { title: 'Database Management', href: '/dashboard/system/database', icon: Database },
      { title: 'Backup & Recovery', href: '/dashboard/system/backup', icon: Shield },
      { title: 'Logs & Monitoring', href: '/dashboard/system/logs', icon: Activity },
    ]
  },
  {
    title: 'Security & Compliance',
    href: '/dashboard/security',
    icon: Shield,
    children: [
      { title: 'Access Control', href: '/dashboard/security/access', icon: Shield },
      { title: 'Audit Logs', href: '/dashboard/security/audit', icon: FileText },
      { title: 'Compliance Reports', href: '/dashboard/security/compliance', icon: BarChart3 },
      { title: 'Data Privacy', href: '/dashboard/security/privacy', icon: Users },
    ]
  },
  {
    title: 'AI & Automation',
    href: '/dashboard/ai',
    icon: Brain,
    children: [
      { title: 'AI Dashboard', href: '/dashboard/ai/dashboard', icon: Brain },
      { title: 'Predictive Analytics', href: '/dashboard/ai/predictions', icon: Activity },
      { title: 'Automation Rules', href: '/dashboard/ai/automation', icon: Zap },
      { title: 'ML Models', href: '/dashboard/ai/models', icon: Database },
    ]
  },
  {
    title: 'Mobile & Digital',
    href: '/dashboard/digital',
    icon: Smartphone,
    children: [
      { title: 'Mobile App Control', href: '/dashboard/digital/mobile', icon: Smartphone },
      { title: 'Digital Services', href: '/dashboard/digital/services', icon: Globe },
      { title: 'API Management', href: '/dashboard/digital/api', icon: Database },
    ]
  },
]

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, status } = useSession()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  if (!session || !['ADMIN', 'SUPER_ADMIN', 'PRINCIPAL'].includes(session.user?.role)) {
    redirect('/auth/signin')
  }

  return (
    <div className="flex h-screen bg-background">
      {sidebarOpen && (
        <Sidebar 
          items={adminSidebarItems}
          className="w-64 border-r bg-purple-50"
        />
      )}
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Admin Portal"
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          className="bg-purple-600 text-white border-purple-700"
        >
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-medium">
                {session.user?.name}
              </p>
              <p className="text-xs text-purple-100">
                {session.user?.role} • System Administrator
              </p>
            </div>
            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
              {session.user?.name?.charAt(0)}
            </div>
            <button
              onClick={() => signOut({ callbackUrl: '/auth/signin' })}
              className="p-2 hover:bg-purple-700 rounded-lg transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </Header>
        
        <main className="flex-1 overflow-auto p-6 bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  )
}
