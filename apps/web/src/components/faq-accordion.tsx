'use client'

import { useState } from 'react'
import { Card, CardContent } from '@college-erp/ui'
import { ChevronDown } from 'lucide-react'

export type FAQItem = {
  question: string
  answer: string
}

export function FAQAccordion({ items, className = '' }: { items: FAQItem[]; className?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (index: number) => setOpenIndex(openIndex === index ? null : index)

  return (
    <div className={`space-y-4 ${className}`}>
      {items.map((faq, index) => (
        <Card key={index} className="bg-white border border-gray-200 overflow-hidden">
          <button
            onClick={() => toggle(index)}
            className="w-full p-6 text-left hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
              <ChevronDown
                className={`h-5 w-5 text-gray-500 transition-transform duration-300 ease-in-out flex-shrink-0 ${
                  openIndex === index ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </div>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <CardContent className="pt-0 px-6 pb-6">
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </CardContent>
          </div>
        </Card>
      ))}
    </div>
  )
}
