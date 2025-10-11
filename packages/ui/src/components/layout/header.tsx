import * as React from "react"
import { Bell, Search, Menu } from "lucide-react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { cn } from "../../lib/utils"

interface HeaderProps {
  title?: string
  onMenuClick?: () => void
  showSearch?: boolean
  className?: string
  children?: React.ReactNode
}

export function Header({ 
  title = "College ERP System", 
  onMenuClick, 
  showSearch = true,
  className,
  children 
}: HeaderProps) {
  return (
    <header className={cn(
      "flex h-16 items-center justify-between border-b bg-background px-6",
      className
    )}>
      <div className="flex items-center space-x-4">
        {onMenuClick && (
          <Button variant="ghost" size="icon" onClick={onMenuClick}>
            <Menu className="h-5 w-5" />
          </Button>
        )}
        <h1 className="text-xl font-semibold">{title}</h1>
      </div>

      <div className="flex items-center space-x-4">
        {showSearch && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="w-64 pl-10"
            />
          </div>
        )}
        
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>

        {children}
      </div>
    </header>
  )
}
