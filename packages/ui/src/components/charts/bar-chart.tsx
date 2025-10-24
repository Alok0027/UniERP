import React from 'react'
import { cn } from '../../lib/utils'

interface BarChartData {
  label: string
  value: number
  color?: string
}

interface BarChartProps {
  data: BarChartData[]
  className?: string
  height?: number
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  className,
  height = 300
}) => {
  const maxValue = Math.max(...data.map(item => item.value))

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-end space-x-2" style={{ height }}>
        {data.map((item, index) => {
          const barHeight = (item.value / maxValue) * (height - 40)
          return (
            <div key={index} className="flex flex-col items-center flex-1">
              <div className="text-xs text-muted-foreground mb-1">
                {item.value}
              </div>
              <div
                className={cn(
                  'w-full rounded-t-sm transition-all duration-300',
                  item.color || 'bg-primary'
                )}
                style={{ height: barHeight }}
              />
              <div className="text-xs text-center mt-2 max-w-full truncate">
                {item.label}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
