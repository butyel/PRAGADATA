'use client'

import { useState, useMemo, useRef, useEffect } from 'react'
import Link from 'next/link'
import Container from '@/components/Container'
import { articles } from '@/data/articles'
import { pests } from '@/data/pests'
import { guides } from '@/data/guides'
import { Search } from 'lucide-react'

interface SearchResult {
  title: string
  href: string
  excerpt: string
  type: string
}

export default function BuscarPage() {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase().trim()
    const found: SearchResult[] = []

    for (const a of articles) {
      if (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)) ||
        a.category.toLowerCase().includes(q)
      ) {
        found.push({ title: a.title, href: `/blog/${a.slug}`, excerpt: a.excerpt, type: 'Artigo' })
      }
    }

    for (const p of pests) {
      if (
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.scientificName.toLowerCase().includes(q)
      ) {
        found.push({ title: p.name, href: `/pragas/${p.slug}`, excerpt: p.summary, type: 'Praga' })
      }
    }

    for (const g of guides) {
      if (
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q)
      ) {
        found.push({ title: g.title, href: `/guias/${g.slug}`, excerpt: g.description, type: 'Guia' })
      }
    }

    return found.slice(0, 20)
  }, [query])

  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-bold text-pragma-dark sm:text-3xl">Buscar</h1>
        <div className="mt-6 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-pragma-muted pointer-events-none" />
          <label htmlFor="search-input" className="sr-only">
            Pesquisar conteúdos
          </label>
          <input
            id="search-input"
            ref={inputRef}
            type="search"
            placeholder="Pesquisar artigos, guias, pragas..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="block w-full rounded-lg border border-pragma-light bg-white py-3 pl-10 pr-4 text-sm text-pragma-dark placeholder-pragma-muted focus:outline-none focus:ring-2 focus:ring-pragma-primary"
          />
        </div>

        <div className="mt-8 space-y-4">
          {query && results.length === 0 && (
            <p className="text-sm text-pragma-gray">
              Nenhum resultado encontrado para &ldquo;{query}&rdquo;.
            </p>
          )}
          {results.map((result) => (
            <Link
              key={result.href}
              href={result.href}
              className="block rounded-lg border border-pragma-light bg-white p-4 transition-colors hover:border-pragma-primary"
            >
              <span className="inline-block rounded-full bg-pragma-light px-2.5 py-0.5 text-xs font-medium text-pragma-primary">
                {result.type}
              </span>
              <h3 className="mt-1 text-sm font-semibold text-pragma-dark">{result.title}</h3>
              <p className="mt-1 text-xs text-pragma-gray">{result.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </Container>
  )
}
