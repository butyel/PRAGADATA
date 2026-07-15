import Link from 'next/link'
import type { Pest } from '@/types'

export default function PestCard({ pest }: { pest: Pest }) {
  return (
    <Link
      href={`/pragas/${pest.slug}`}
      className="group block rounded-lg border border-pragma-light bg-white p-6 transition-colors hover:border-pragma-primary"
    >
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-pragma-light">
        <span className="text-xl font-bold text-pragma-primary">
          {pest.name.charAt(0)}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-pragma-dark transition-colors group-hover:text-pragma-primary">
        {pest.name}
      </h3>
      <p className="mt-1 text-xs italic text-pragma-gray">
        {pest.scientificName}
      </p>
      <p className="mt-2 line-clamp-2 text-sm text-pragma-gray">
        {pest.summary}
      </p>
    </Link>
  )
}
