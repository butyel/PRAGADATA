import Link from 'next/link'
import type { Research } from '@/types'
import { FlaskConical, Construction } from 'lucide-react'

export default function ResearchCard({ research }: { research: Research }) {
  const isDevelopment = research.status === 'development'

  return (
    <div
      className={`rounded-lg border bg-white p-6 ${
        isDevelopment ? 'border-dashed border-pragma-gray/40' : 'border-pragma-light'
      }`}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-pragma-light">
        {isDevelopment ? (
          <Construction size={24} className="text-pragma-gray" />
        ) : (
          <FlaskConical size={24} className="text-pragma-primary" />
        )}
      </div>
      <h3 className="text-base font-semibold text-pragma-dark">{research.title}</h3>
      <p className="mt-2 text-sm text-pragma-gray">{research.description}</p>
      {isDevelopment && (
        <span className="mt-3 inline-block rounded-full bg-pragma-offwhite px-3 py-1 text-xs text-pragma-gray">
          Em desenvolvimento
        </span>
      )}
      {!isDevelopment && (
        <Link
          href={`/pesquisas/${research.slug}`}
          className="mt-3 inline-block text-sm font-medium text-pragma-primary transition-colors hover:text-pragma-dark"
        >
          Ver pesquisa
        </Link>
      )}
    </div>
  )
}
