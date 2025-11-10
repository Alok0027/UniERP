'use client'

import { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { redirect } from 'next/navigation'
import { Header, Sidebar } from '@college-erp/ui'
import { 
  Home, 
  Users, 
  Calendar, 
  BookOpen, 
  ClipboardList, 
  FileText, 
  MessageSquare, 
  Settings,
  LogOut,
  Bell,
  Award,
  Clock,
  PlusCircle,
  BarChart3,
  UserCheck,
  GraduationCap,
  Library,
  Video,
  Upload,
  Download,
  TrendingUp
} from 'lucide-react'

const facultySidebarItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: Home,
    isActive: true,
  },
  {
    title: 'My Classes',
    href: '/dashboard/classes',
    icon: Users,
    children: [
      { title: 'Class Lists', href: '/dashboard/classes/lists', icon: Users },
      { title: 'Attendance', href: '/dashboard/classes/attendance', icon: UserCheck },
      { title: 'Gradebook', href: '/dashboard/classes/gradebook', icon: Award },
    ]
  },
  {
    title: 'Course Management',
    href: '/dashboard/courses',
    icon: BookOpen,
    children: [
      { title: 'Course Content', href: '/dashboard/courses/content', icon: FileText },
      { title: 'Assignments', href: '/dashboard/courses/assignments', icon: ClipboardList },
      { title: 'Resources', href: '/dashboard/courses/resources', icon: Library },
    ]
  },
  {
    title: 'Timetable',
    href: '/dashboard/timetable',
    icon: Calendar,
  },
  {
    title: 'Examinations',
    href: '/dashboard/examinations',
    icon: ClipboardList,
    children: [
      { title: 'Create Exam', href: '/dashboard/examinations/create', icon: PlusCircle },
      { title: 'Grade Papers', href: '/dashboard/examinations/grading', icon: Award },
      { title: 'Results Entry', href: '/dashboard/examinations/results', icon: BarChart3 },
    ]
  },
  {
    title: 'Student Records',
    href: '/dashboard/students',
    icon: GraduationCap,
    children: [
      { title: 'Student List', href: '/dashboard/students/list', icon: Users },
      { title: 'Performance', href: '/dashboard/students/performance', icon: BarChart3 },
      { title: 'Counseling', href: '/dashboard/students/counseling', icon: MessageSquare },
    ]
  },
  {
    title: 'Research & Publications',
    href: '/dashboard/research',
    icon: FileText,
    children: [
      { title: 'My Publications', href: '/dashboard/research/publications', icon: FileText },
      { title: 'Research Projects', href: '/dashboard/research/projects', icon: BookOpen },
      { title: 'Conferences', href: '/dashboard/research/conferences', icon: Calendar },
    ]
  },
  {
    title: 'Online Classes',
    href: '/dashboard/online',
    icon: Video,
    children: [
      { title: 'Schedule Class', href: '/dashboard/online/schedule', icon: Calendar },
      { title: 'Recordings', href: '/dashboard/online/recordings', icon: Video },
      { title: 'Virtual Office Hours', href: '/dashboard/online/office-hours', icon: Clock },
    ]
  },
  {
    title: 'Reports',
    href: '/dashboard/reports',
    icon: BarChart3,
    children: [
      { title: 'Class Reports', href: '/dashboard/reports/classes', icon: Users },
      { title: 'Student Progress', href: '/dashboard/reports/progress', icon: TrendingUp },
      { title: 'Attendance Reports', href: '/dashboard/reports/attendance', icon: Calendar },
    ]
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
    title: 'Profile & Settings',
    href: '/dashboard/profile',
    icon: Settings,
  },
]

export default function FacultyDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, status } = useSession()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!session || session.user?.role !== 'FACULTY') {
    redirect('/auth/signin')
  }

  const faculty = session.user.faculty

  return (
    <div className="flex h-screen bg-background">
      {sidebarOpen && (
        <Sidebar 
          items={facultySidebarItems}
          className="w-64 border-r bg-blue-50"
        />
      )}
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Faculty Portal"
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          className="bg-blue-600 text-white border-blue-700"
        >
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-normal">
                {session.user?.name}
              </p>
              <p className="text-xs text-blue-100">
                {faculty?.employeeId} • {faculty?.designation}
              </p>
            </div>
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-normal">
              {session.user?.name?.charAt(0)}
            </div>
            <button
              onClick={() => signOut({ callbackUrl: '/auth/signin' })}
              className="p-2 hover:bg-blue-700 rounded-lg transition-colors"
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
