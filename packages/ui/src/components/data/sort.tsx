import React from 'react'
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'

export type SortDirection = 'asc' | 'desc' | null

interface SortProps {
  column: string
  direction: SortDirection
  onSort: (column: string, direction: SortDirection) => void
  className?: string
  children: React.ReactNode
}

export const Sort: React.FC<SortProps> = ({
  column,
  direction,
  onSort,
  className,
  children
}) => {
  const handleSort = () => {
    let newDirection: SortDirection = 'asc'
    
    if (direction === 'asc') {
      newDirection = 'desc'
    } else if (direction === 'desc') {
      newDirection = null
    }
    
    onSort(column, newDirection)
  }

  const getSortIcon = () => {
    if (direction === 'asc') {
      return <ArrowUp className="h-4 w-4" />
    } else if (direction === 'desc') {
      return <ArrowDown className="h-4 w-4" />
    }
    return <ArrowUpDown className="h-4 w-4" />
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleSort}
      className={cn('flex items-center space-x-1', className)}
    >
      <span>{children}</span>
      {getSortIcon()}
    </Button>
  )
}
