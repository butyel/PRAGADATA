import Link from 'next/link'
import type { ArticleMeta } from '@/types'
import { formatDate } from '@/lib/utils'

export default function ArticleCard({ article }: { article: ArticleMeta }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group block rounded-lg border border-pragma-light bg-white p-6 transition-colors hover:border-pragma-primary"
    >
      <div className="mb-2">
        <span className="inline-block rounded-full bg-pragma-light px-3 py-1 text-xs font-medium capitalize text-pragma-primary">
          {article.category}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-pragma-dark transition-colors group-hover:text-pragma-primary">
        {article.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm text-pragma-gray">
        {article.excerpt}
      </p>
      <div className="mt-4 flex items-center gap-4 text-xs text-pragma-gray">
        <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
        <span>{article.readingTime} min de leitura</span>
      </div>
    </Link>
  )
}
