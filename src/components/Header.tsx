'use client'

import Link from 'next/link'
import { useState, useId } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Início' },
  { href: '/pragas', label: 'Pragas' },
  { href: '/guias', label: 'Guias' },
  { href: '/ferramentas', label: 'Ferramentas' },
  { href: '/pesquisas', label: 'Pesquisas' },
  { href: '/blog', label: 'Blog' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const menuId = useId()
  const navId = `mobile-nav-${menuId}`

  return (
    <header className="sticky top-0 z-50 border-b border-pragma-light bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-pragma-dark">
            PRAGADATA
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-pragma-gray transition-colors hover:text-pragma-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/ferramentas/indice-risco-escorpioes"
            className="rounded-lg bg-pragma-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-pragma-dark"
          >
            Avaliar meu imóvel
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-pragma-gray hover:text-pragma-dark md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls={navId}
          aria-label={isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div
          id={navId}
          className="border-t border-pragma-light bg-white md:hidden"
          role="navigation"
          aria-label="Navegação principal"
        >
          <div className="space-y-1 px-4 pb-4 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-md px-3 py-2 text-base font-medium text-pragma-gray transition-colors hover:bg-pragma-light hover:text-pragma-dark"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/ferramentas/indice-risco-escorpioes"
              className="mt-4 block rounded-lg bg-pragma-primary px-4 py-3 text-center text-sm font-medium text-white"
              onClick={() => setIsOpen(false)}
            >
              Avaliar meu imóvel
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
