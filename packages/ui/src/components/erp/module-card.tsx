import * as React from "react"
import { LucideIcon } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { cn } from "../../lib/utils"

interface ModuleCardProps {
  title: string
  description: string
  icon: LucideIcon
  href: string
  isEnabled?: boolean
  className?: string
  onClick?: () => void
}

export function ModuleCard({
  title,
  description,
  icon: Icon,
  href,
  isEnabled = true,
  className,
  onClick
}: ModuleCardProps) {
  return (
    <Card className={cn(
      "transition-all hover:shadow-md",
      !isEnabled && "opacity-50 cursor-not-allowed",
      className
    )}>
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Icon className="h-6 w-6 text-primary" />
          <CardTitle className="text-lg">{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button 
          className="w-full" 
          disabled={!isEnabled}
          onClick={onClick}
        >
          {isEnabled ? "Access Module" : "Coming Soon"}
        </Button>
      </CardContent>
    </Card>
  )
}
