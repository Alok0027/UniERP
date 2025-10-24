import React from 'react'
import { cn } from '../../lib/utils'

interface LineChartData {
  label: string
  value: number
}

interface LineChartProps {
  data: LineChartData[]
  className?: string
  height?: number
  color?: string
}

export const LineChart: React.FC<LineChartProps> = ({
  data,
  className,
  height = 300,
  color = 'stroke-primary'
}) => {
  const maxValue = Math.max(...data.map(item => item.value))
  const minValue = Math.min(...data.map(item => item.value))
  const range = maxValue - minValue

  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * 100
    const y = 100 - ((item.value - minValue) / range) * 100
    return `${x},${y}`
  }).join(' ')

  return (
    <div className={cn('w-full', className)}>
      <svg width="100%" height={height} className="overflow-visible">
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          points={points}
          className={color}
          vectorEffect="non-scaling-stroke"
        />
        {data.map((item, index) => {
          const x = (index / (data.length - 1)) * 100
          const y = 100 - ((item.value - minValue) / range) * 100
          return (
            <circle
              key={index}
              cx={`${x}%`}
              cy={`${y}%`}
              r="4"
              fill="currentColor"
              className={color}
            />
          )
        })}
      </svg>
      <div className="flex justify-between mt-2">
        {data.map((item, index) => (
          <div key={index} className="text-xs text-center text-muted-foreground">
            {item.label}
          </div>
        ))}
      </div>
    </div>
  )
}
