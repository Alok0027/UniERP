'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@college-erp/ui'
import { Menu, X, ChevronDown, GraduationCap } from 'lucide-react'

export function ModernNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isCompanyOpen, setIsCompanyOpen] = useState(false)

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-medium text-gray-900">UniERP</span>
                <div className="text-xs text-blue-600 font-normal">®</div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/home" className="text-gray-700 hover:text-blue-600 transition-colors font-normal">
              Home
            </Link>
            <Link href="/features" className="text-gray-700 hover:text-blue-600 transition-colors font-normal">
              Features
            </Link>
            
            {/* Services Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="flex items-center text-gray-700 hover:text-blue-600 transition-colors font-normal"
              >
                Service
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                  <Link href="/services/school-management" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    School Management Software
                  </Link>
                  <Link href="/services/college-management" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    College Management Software
                  </Link>
                  <Link href="/services/university-management" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    University Management Software
                  </Link>
                  <Link href="/services/school-erp" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    School ERP
                  </Link>
                  <Link href="/services/pre-school" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Pre School
                  </Link>
                </div>
              )}
            </div>

            <Link href="/pricing" className="text-gray-700 hover:text-blue-600 transition-colors font-normal">
              Pricing
            </Link>
            <Link href="#about" className="text-gray-700 hover:text-blue-600 transition-colors font-normal">
              About
            </Link>
            
            {/* Company Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsCompanyOpen(!isCompanyOpen)}
                className="flex items-center text-gray-700 hover:text-blue-600 transition-colors font-normal"
              >
                Company
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              {isCompanyOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                  <Link href="/clients" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Clients
                  </Link>
                  <Link href="/testimonials" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Testimonials
                  </Link>
                  <Link href="/about" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    About Us
                  </Link>
                  <Link href="/contact" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Contact
                  </Link>
                  <Link href="/career" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Career
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-normal">
              GET STARTED FOR FREE
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <Link href="/home" className="text-gray-700 hover:text-blue-600 transition-colors font-normal">
                Home
              </Link>
              <Link href="/features" className="text-gray-700 hover:text-blue-600 transition-colors font-normal">
                Features
              </Link>
              <Link href="/pricing" className="text-gray-700 hover:text-blue-600 transition-colors font-normal">
                Pricing
              </Link>
              <Link href="#about" className="text-gray-700 hover:text-blue-600 transition-colors font-normal">
                About
              </Link>
              <div className="pt-4 border-t border-gray-100">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-normal">
                  GET STARTED FOR FREE
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
