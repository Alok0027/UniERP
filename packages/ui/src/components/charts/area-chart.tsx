import React from 'react'
import { cn } from '../../lib/utils'

interface AreaChartData {
  label: string
  value: number
}

interface AreaChartProps {
  data: AreaChartData[]
  className?: string
  height?: number
  color?: string
}

export const AreaChart: React.FC<AreaChartProps> = ({
  data,
  className,
  height = 300,
  color = 'fill-primary/20 stroke-primary'
}) => {
  const maxValue = Math.max(...data.map(item => item.value))
  const minValue = Math.min(...data.map(item => item.value))
  const range = maxValue - minValue

  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * 100
    const y = 100 - ((item.value - minValue) / range) * 100
    return `${x},${y}`
  }).join(' ')

  const areaPoints = `0,100 ${points} 100,100`

  return (
    <div className={cn('w-full', className)}>
      <svg width="100%" height={height} className="overflow-visible">
        <polygon
          points={areaPoints}
          className={color}
          strokeWidth="2"
        />
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          points={points}
          className="stroke-primary"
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
              className="fill-primary"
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
