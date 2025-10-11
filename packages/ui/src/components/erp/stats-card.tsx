import * as React from "react"
import { LucideIcon } from "lucide-react"
import { Card, CardContent } from "../ui/card"
import { cn } from "../../lib/utils"

interface StatsCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  color?: "blue" | "green" | "yellow" | "red" | "purple" | "indigo"
  className?: string
}

const colorVariants = {
  blue: "bg-blue-500",
  green: "bg-green-500",
  yellow: "bg-yellow-500",
  red: "bg-red-500",
  purple: "bg-purple-500",
  indigo: "bg-indigo-500",
}

export function StatsCard({
  title,
  value,
  icon: Icon,
  color = "blue",
  className
}: StatsCardProps) {
  return (
    <Card className={cn("", className)}>
      <CardContent className="p-6">
        <div className="flex items-center">
          <div className={cn(
            "flex h-12 w-12 items-center justify-center rounded-lg",
            colorVariants[color]
          )}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-semibold">{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
