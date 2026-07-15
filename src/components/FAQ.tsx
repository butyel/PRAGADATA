'use client'

import { useState, useId } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

export default function FAQ({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const baseId = useId()

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const buttonId = `${baseId}-btn-${i}`
        const panelId = `${baseId}-panel-${i}`
        const isOpen = openIndex === i

        return (
          <div
            key={item.question}
            className="rounded-lg border border-pragma-light bg-white"
          >
            <button
              type="button"
              id={buttonId}
              className="flex w-full items-center justify-between px-5 py-4 text-left"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span className="pr-4 text-sm font-semibold text-pragma-dark">
                {item.question}
              </span>
              <ChevronDown
                size={18}
                className={`flex-shrink-0 text-pragma-gray transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="border-t border-pragma-light px-5 py-4"
              >
                <p className="text-sm text-pragma-gray">{item.answer}</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
