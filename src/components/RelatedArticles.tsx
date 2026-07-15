import Link from 'next/link'
import type { ArticleMeta } from '@/types'

export default function RelatedArticles({ articles }: { articles: ArticleMeta[] }) {
  if (articles.length === 0) return null

  return (
    <div className="mt-10 border-t border-pragma-light pt-8">
      <h3 className="mb-6 text-lg font-semibold text-pragma-dark">
        Continue aprendendo
      </h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            className="group rounded-lg border border-pragma-light bg-white p-4 transition-colors hover:border-pragma-primary"
          >
            <span className="inline-block rounded-full bg-pragma-light px-2.5 py-0.5 text-xs font-medium capitalize text-pragma-primary">
              {article.category}
            </span>
            <h4 className="mt-2 text-sm font-semibold text-pragma-dark transition-colors group-hover:text-pragma-primary">
              {article.title}
            </h4>
          </Link>
        ))}
      </div>
    </div>
  )
}
