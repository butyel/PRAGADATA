import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/Container'
import SectionHeader from '@/components/SectionHeader'
import ArticleCard from '@/components/ArticleCard'
import { articles, categories } from '@/data/articles'
import { siteConfig } from '@/lib/metadata'

export const metadata: Metadata = {
  title: 'Blog | PRAGADATA',
  description: 'Artigos sobre pragas urbanas, prevenção, controle e saúde ambiental.',
  alternates: { canonical: `${siteConfig.url}/blog` },
  openGraph: {
    title: 'Blog | PRAGADATA',
    description: 'Artigos sobre pragas urbanas, prevenção, controle e saúde ambiental.',
    url: `${siteConfig.url}/blog`,
  },
}

export default function BlogPage() {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeader
        title="Blog"
        description="Artigos, guias e informações sobre pragas urbanas, prevenção e controle."
      />

      <div className="mb-10 flex flex-wrap gap-3">
        <Link
          href="/blog"
          className="rounded-full bg-pragma-primary px-4 py-1.5 text-sm font-medium text-white"
        >
          Todos
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/blog/categoria/${cat.slug}`}
            className="rounded-full bg-pragma-light px-4 py-1.5 text-sm font-medium text-pragma-gray transition-colors hover:bg-pragma-light/70"
          >
            {cat.title}
          </Link>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </Container>
  )
}
