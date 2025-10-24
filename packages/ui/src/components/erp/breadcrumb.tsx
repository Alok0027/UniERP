import React from 'react'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '../../lib/utils'

interface BreadcrumbItem {
  label: string
  href?: string
  current?: boolean
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
  showHome?: boolean
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  className,
  showHome = true
}) => {
  return (
    <nav className={cn('flex', className)} aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {showHome && (
          <>
            <li>
              <div>
                <a href="/" className="text-muted-foreground hover:text-foreground">
                  <Home className="h-4 w-4" />
                  <span className="sr-only">Home</span>
                </a>
              </div>
            </li>
            {items.length > 0 && (
              <li>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </li>
            )}
          </>
        )}
        {items.map((item, index) => (
          <React.Fragment key={index}>
            <li>
              <div className="flex items-center">
                {item.href && !item.current ? (
                  <a
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground text-sm font-medium"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span
                    className={cn(
                      'text-sm font-medium',
                      item.current ? 'text-foreground' : 'text-muted-foreground'
                    )}
                  >
                    {item.label}
                  </span>
                )}
              </div>
            </li>
            {index < items.length - 1 && (
              <li>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </li>
            )}
          </React.Fragment>
        ))}
      </ol>
    </nav>
  )
}
