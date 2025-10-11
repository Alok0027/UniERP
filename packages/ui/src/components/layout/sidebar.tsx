import * as React from "react"
import { LucideIcon } from "lucide-react"
import { cn } from "../../lib/utils"
import { Button } from "../ui/button"

interface SidebarItem {
  title: string
  href: string
  icon: LucideIcon
  isActive?: boolean
  children?: SidebarItem[]
}

interface SidebarProps {
  items: SidebarItem[]
  className?: string
}

export function Sidebar({ items, className }: SidebarProps) {
  return (
    <div className={cn("flex h-full w-64 flex-col bg-background border-r", className)}>
      <div className="flex-1 overflow-auto py-4">
        <nav className="space-y-1 px-3">
          {items.map((item, index) => (
            <SidebarItem key={index} item={item} />
          ))}
        </nav>
      </div>
    </div>
  )
}

function SidebarItem({ item }: { item: SidebarItem }) {
  const [isExpanded, setIsExpanded] = React.useState(false)
  const hasChildren = item.children && item.children.length > 0

  return (
    <div>
      <Button
        variant={item.isActive ? "secondary" : "ghost"}
        className={cn(
          "w-full justify-start",
          item.isActive && "bg-secondary"
        )}
        onClick={() => hasChildren && setIsExpanded(!isExpanded)}
      >
        <item.icon className="mr-2 h-4 w-4" />
        {item.title}
        {hasChildren && (
          <span className="ml-auto">
            {isExpanded ? "−" : "+"}
          </span>
        )}
      </Button>
      
      {hasChildren && isExpanded && (
        <div className="ml-4 mt-1 space-y-1">
          {item.children?.map((child, index) => (
            <SidebarItem key={index} item={child} />
          ))}
        </div>
      )}
    </div>
  )
}
