'use client'

import React, { useState } from 'react'
import { Home, Search, Bell, User, Menu, X } from 'lucide-react'
import { cn } from '../../lib/utils'

interface NavigationItem {
  id: string
  label: string
  icon: React.ComponentType<any>
  href?: string
  onClick?: () => void
  badge?: number
}

interface MobileNavigationProps {
  items?: NavigationItem[]
  activeItem?: string
  onItemClick?: (item: NavigationItem) => void
  className?: string
}

const defaultItems: NavigationItem[] = [
  { id: 'home', label: 'Home', icon: Home, href: '/' },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'notifications', label: 'Notifications', icon: Bell, badge: 3 },
  { id: 'profile', label: 'Profile', icon: User }
]

export function MobileNavigation({ 
  items = defaultItems, 
  activeItem = 'home',
  onItemClick,
  className 
}: MobileNavigationProps) {
  return (
    <nav className={cn(
      "fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50",
      "safe-area-inset-bottom", // For devices with home indicator
      className
    )}>
      <div className="flex items-center justify-around px-2 py-1">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onItemClick?.(item)}
            className={cn(
              "flex flex-col items-center justify-center p-2 rounded-lg transition-colors",
              "min-w-0 flex-1 relative",
              "touch-manipulation", // Optimize for touch
              activeItem === item.id
                ? "text-blue-600 bg-blue-50"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            )}
          >
            <div className="relative">
              <item.icon className="h-6 w-6" />
              {item.badge && item.badge > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </div>
            <span className="text-xs mt-1 truncate w-full text-center">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  )
}

interface MobileHeaderProps {
  title: string
  leftAction?: {
    icon: React.ComponentType<any>
    onClick: () => void
    label?: string
  }
  rightAction?: {
    icon: React.ComponentType<any>
    onClick: () => void
    label?: string
    badge?: number
  }
  className?: string
}

export function MobileHeader({ 
  title, 
  leftAction, 
  rightAction, 
  className 
}: MobileHeaderProps) {
  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-40",
      "safe-area-inset-top", // For devices with notch
      className
    )}>
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left Action */}
        <div className="w-10">
          {leftAction && (
            <button
              onClick={leftAction.onClick}
              className="p-2 -m-2 text-gray-600 hover:text-gray-900 touch-manipulation"
              aria-label={leftAction.label}
            >
              <leftAction.icon className="h-6 w-6" />
            </button>
          )}
        </div>

        {/* Title */}
        <h1 className="text-lg font-semibold text-gray-900 truncate px-4">
          {title}
        </h1>

        {/* Right Action */}
        <div className="w-10 flex justify-end">
          {rightAction && (
            <button
              onClick={rightAction.onClick}
              className="p-2 -m-2 text-gray-600 hover:text-gray-900 touch-manipulation relative"
              aria-label={rightAction.label}
            >
              <rightAction.icon className="h-6 w-6" />
              {rightAction.badge && rightAction.badge > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {rightAction.badge > 99 ? '99+' : rightAction.badge}
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

interface MobileDrawerProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  className?: string
}

export function MobileDrawer({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  className 
}: MobileDrawerProps) {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 touch-manipulation"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white z-50 transform transition-transform duration-300 ease-in-out",
          "safe-area-inset-top safe-area-inset-bottom",
          isOpen ? "translate-x-0" : "-translate-x-full",
          className
        )}
      >
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
            <button
              onClick={onClose}
              className="p-2 -m-2 text-gray-600 hover:text-gray-900 touch-manipulation"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </>
  )
}

interface MobileTabsProps {
  tabs: {
    id: string
    label: string
    content: React.ReactNode
    badge?: number
  }[]
  activeTab: string
  onTabChange: (tabId: string) => void
  className?: string
}

export function MobileTabs({ 
  tabs, 
  activeTab, 
  onTabChange, 
  className 
}: MobileTabsProps) {
  return (
    <div className={cn("w-full", className)}>
      {/* Tab Headers */}
      <div className="flex border-b border-gray-200 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "flex-shrink-0 px-4 py-3 text-sm font-medium border-b-2 transition-colors touch-manipulation relative",
              "whitespace-nowrap",
              activeTab === tab.id
                ? "text-blue-600 border-blue-600"
                : "text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300"
            )}
          >
            {tab.label}
            {tab.badge && tab.badge > 0 && (
              <span className="ml-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {tab.badge > 99 ? '99+' : tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-4">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={cn(
              "transition-opacity duration-200",
              activeTab === tab.id ? "block" : "hidden"
            )}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  )
}
