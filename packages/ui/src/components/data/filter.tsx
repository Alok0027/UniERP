import React from 'react'
import { Filter as FilterIcon } from 'lucide-react'
import { Button } from '../ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Badge } from '../ui/badge'
import { cn } from '../../lib/utils'

interface FilterOption {
  id: string
  label: string
  value: any
}

interface FilterProps {
  options: FilterOption[]
  selectedFilters: string[]
  onFilterChange: (filterId: string) => void
  className?: string
}

export const Filter: React.FC<FilterProps> = ({
  options,
  selectedFilters,
  onFilterChange,
  className
}) => {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm">
            <FilterIcon className="h-4 w-4 mr-2" />
            Filter
            {selectedFilters.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {selectedFilters.length}
              </Badge>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-56">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Filters</h4>
            <div className="space-y-2">
              {options.map((option) => (
                <label key={option.id} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedFilters.includes(option.id)}
                    onChange={() => onFilterChange(option.id)}
                    className="rounded border-gray-300"
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
      
      {selectedFilters.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {selectedFilters.map((filterId) => {
            const option = options.find(opt => opt.id === filterId)
            return option ? (
              <Badge key={filterId} variant="secondary">
                {option.label}
              </Badge>
            ) : null
          })}
        </div>
      )}
    </div>
  )
}
