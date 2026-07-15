import Link from 'next/link'
import type { Guide } from '@/types'

export default function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link
      href={`/guias/${guide.slug}`}
      className="group block rounded-lg border border-pragma-light bg-white p-6 transition-colors hover:border-pragma-primary"
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-pragma-light">
        <span className="text-xl font-bold text-pragma-primary">
          {guide.title.charAt(0)}
        </span>
      </div>
      <h3 className="text-base font-semibold text-pragma-dark transition-colors group-hover:text-pragma-primary">
        {guide.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm text-pragma-gray">
        {guide.description}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {guide.sections.map((section) => (
          <span
            key={section}
            className="rounded-full bg-pragma-offwhite px-2.5 py-0.5 text-xs text-pragma-gray"
          >
            {section}
          </span>
        ))}
      </div>
    </Link>
  )
}
