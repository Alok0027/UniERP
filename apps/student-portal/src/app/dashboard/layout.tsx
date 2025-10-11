'use client'

import { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { redirect } from 'next/navigation'
import { Header, Sidebar } from '@college-erp/ui'
import { 
  Home, 
  User, 
  Calendar, 
  BookOpen, 
  ClipboardList, 
  DollarSign, 
  Library, 
  Building, 
  Bus, 
  MessageSquare, 
  FileText,
  Settings,
  LogOut,
  Bell,
  Mail,
  CreditCard,
  Award,
  Clock,
  Download
} from 'lucide-react'

const studentSidebarItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: Home,
    isActive: true,
  },
  {
    title: 'My Profile',
    href: '/dashboard/profile',
    icon: User,
  },
  {
    title: 'Academic Records',
    href: '/dashboard/academics',
    icon: BookOpen,
    children: [
      { title: 'Course Registration', href: '/dashboard/academics/courses', icon: BookOpen },
      { title: 'Grades & Results', href: '/dashboard/academics/results', icon: Award },
      { title: 'Transcripts', href: '/dashboard/academics/transcripts', icon: FileText },
    ]
  },
  {
    title: 'Attendance',
    href: '/dashboard/attendance',
    icon: Calendar,
  },
  {
    title: 'Timetable',
    href: '/dashboard/timetable',
    icon: Clock,
  },
  {
    title: 'Examinations',
    href: '/dashboard/examinations',
    icon: ClipboardList,
    children: [
      { title: 'Exam Schedule', href: '/dashboard/examinations/schedule', icon: Calendar },
      { title: 'Hall Tickets', href: '/dashboard/examinations/hall-tickets', icon: FileText },
      { title: 'Results', href: '/dashboard/examinations/results', icon: Award },
    ]
  },
  {
    title: 'Fee Management',
    href: '/dashboard/fees',
    icon: DollarSign,
    children: [
      { title: 'Fee Structure', href: '/dashboard/fees/structure', icon: FileText },
      { title: 'Payment History', href: '/dashboard/fees/payments', icon: CreditCard },
      { title: 'Receipts', href: '/dashboard/fees/receipts', icon: Download },
    ]
  },
  {
    title: 'Library',
    href: '/dashboard/library',
    icon: Library,
    children: [
      { title: 'Search Books', href: '/dashboard/library/search', icon: BookOpen },
      { title: 'My Books', href: '/dashboard/library/my-books', icon: Library },
      { title: 'Reservations', href: '/dashboard/library/reservations', icon: Calendar },
    ]
  },
  {
    title: 'Hostel',
    href: '/dashboard/hostel',
    icon: Building,
  },
  {
    title: 'Transport',
    href: '/dashboard/transport',
    icon: Bus,
  },
  {
    title: 'Messages',
    href: '/dashboard/messages',
    icon: MessageSquare,
  },
  {
    title: 'Notifications',
    href: '/dashboard/notifications',
    icon: Bell,
  },
  {
    title: 'Documents',
    href: '/dashboard/documents',
    icon: FileText,
  },
  {
    title: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
  },
]

export default function StudentDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, status } = useSession()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    )
  }

  if (!session || session.user?.role !== 'STUDENT') {
    redirect('/auth/signin')
  }

  const student = session.user.student

  return (
    <div className="flex h-screen bg-background">
      {sidebarOpen && (
        <Sidebar 
          items={studentSidebarItems}
          className="w-64 border-r bg-green-50"
        />
      )}
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Student Portal"
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          className="bg-green-600 text-white border-green-700"
        >
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-medium">
                {session.user?.name}
              </p>
              <p className="text-xs text-green-100">
                {student?.studentId} • {student?.course}
              </p>
            </div>
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
              {session.user?.name?.charAt(0)}
            </div>
            <button
              onClick={() => signOut({ callbackUrl: '/auth/signin' })}
              className="p-2 hover:bg-green-700 rounded-lg transition-colors"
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
