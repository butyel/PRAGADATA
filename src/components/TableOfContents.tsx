'use client'

import { useState, useId } from 'react'
import { List } from 'lucide-react'

interface TocItem {
  id: string
  text: string
  level: number
}

export default function TableOfContents({ items }: { items: TocItem[] }) {
  const [isOpen, setIsOpen] = useState(false)
  const baseId = useId()
  const panelId = `${baseId}-panel`

  if (items.length === 0) return null

  return (
    <>
      <button
        type="button"
        className="mb-6 flex items-center gap-2 text-sm font-medium text-pragma-primary lg:hidden"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-haspopup={true}
      >
        <List size={18} />
        {isOpen ? 'Fechar índice' : 'Índice do conteúdo'}
      </button>

      <nav
        id={panelId}
        className={`${isOpen ? 'mb-6 block' : 'hidden'} lg:sticky lg:top-24 lg:block lg:w-64 lg:flex-shrink-0`}
        aria-label="Índice do conteúdo"
      >
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-pragma-dark">
          Neste conteúdo
        </h3>
        <ul className="space-y-2 border-l-2 border-pragma-light">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`block text-sm transition-colors hover:text-pragma-primary ${
                  item.level === 3 ? 'pl-6' : 'pl-4'
                } text-pragma-gray`}
                onClick={() => setIsOpen(false)}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
