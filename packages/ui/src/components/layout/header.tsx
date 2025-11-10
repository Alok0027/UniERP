import * as React from "react"
import { Bell, Search, Menu, GraduationCap, Settings, User } from "lucide-react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Badge } from "../ui/badge"
import { cn } from "../../lib/utils"

interface HeaderProps {
  title?: string
  onMenuClick?: () => void
  showSearch?: boolean
  className?: string
  children?: React.ReactNode
  notificationCount?: number
  userAvatar?: string
  userName?: string
}

export function Header({ 
  title = "College ERP System", 
  onMenuClick, 
  showSearch = true,
  className,
  children,
  notificationCount = 0,
  userAvatar,
  userName = "User"
}: HeaderProps) {
  return (
    <header className={cn(
      "sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-gradient-to-r from-blue-50 via-white to-purple-50 backdrop-blur-md px-6 shadow-sm dark:from-gray-900 dark:via-gray-800 dark:to-gray-900",
      className
    )}>
      {/* Left Section */}
      <div className="flex items-center space-x-6">
        {onMenuClick && (
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onMenuClick}
            className="hover:bg-blue-100 hover:text-blue-600 transition-colors duration-200 dark:hover:bg-gray-700"
          >
            <Menu className="h-5 w-5" />
          </Button>
        )}
        
        {/* Logo and Title */}
        <div className="flex items-center space-x-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 shadow-md">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {title}
            </h1>
            <span className="text-xs text-muted-foreground">Education Management</span>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-3">
        {/* Search Bar */}
        {showSearch && (
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search students, courses, faculty..."
              className="w-80 pl-10 pr-4 bg-white/70 border-gray-200 focus:bg-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 transition-all duration-200 dark:bg-gray-800/70 dark:border-gray-600 dark:focus:bg-gray-800"
            />
          </div>
        )}
        
        {/* Quick Actions */}
        <div className="flex items-center space-x-2">
          {/* Settings */}
          <Button 
            variant="ghost" 
            size="icon"
            className="hover:bg-blue-100 hover:text-blue-600 transition-colors duration-200 dark:hover:bg-gray-700"
          >
            <Settings className="h-4 w-4" />
          </Button>
          
          {/* Notifications */}
          <div className="relative">
            <Button 
              variant="ghost" 
              size="icon"
              className="hover:bg-blue-100 hover:text-blue-600 transition-colors duration-200 dark:hover:bg-gray-700"
            >
              <Bell className="h-4 w-4" />
            </Button>
            {notificationCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs animate-pulse"
              >
                {notificationCount > 99 ? '99+' : notificationCount}
              </Badge>
            )}
          </div>
          
          {/* User Profile */}
          <div className="flex items-center space-x-2 pl-2 border-l border-gray-200 dark:border-gray-600">
            <div className="flex items-center space-x-2 rounded-full bg-white/70 px-3 py-1.5 shadow-sm hover:bg-white hover:shadow-md transition-all duration-200 cursor-pointer dark:bg-gray-800/70 dark:hover:bg-gray-800">
              {userAvatar ? (
                <img 
                  src={userAvatar} 
                  alt={userName}
                  className="h-6 w-6 rounded-full object-cover"
                />
              ) : (
                <div className="h-6 w-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <User className="h-3 w-3 text-white" />
                </div>
              )}
              <span className="text-sm font-normal text-gray-700 dark:text-gray-200 hidden sm:block">
                {userName}
              </span>
            </div>
          </div>
        </div>

        {children}
      </div>
    </header>
  )
}
