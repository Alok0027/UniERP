import { Button } from '@college-erp/ui'
import Link from 'next/link'
import { GraduationCap, ArrowRight } from 'lucide-react'

export default function LibraryManagementPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50">
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6">
            <GraduationCap className="h-8 w-8 text-orange-600" />
          </div>
          <h1 className="text-4xl md:text-6xl font-medium text-gray-900 mb-6">
            Library Management
            <span className="block text-orange-600">System</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Digital library system with book tracking, e-resources, automated cataloging, and reading analytics for comprehensive library management.
          </p>
          <Button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3">
            <Link href="/demo/school-management" className="flex items-center">
              Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
