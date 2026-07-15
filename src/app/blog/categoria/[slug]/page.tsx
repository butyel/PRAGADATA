import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Container from '@/components/Container'
import SectionHeader from '@/components/SectionHeader'
import ArticleCard from '@/components/ArticleCard'
import { articles, categories } from '@/data/articles'
import { siteConfig } from '@/lib/metadata'

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }))
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await props.params
  const category = categories.find((c) => c.slug === slug)
  if (!category) return {}
  return {
    title: `${category.title} | Blog | PRAGADATA`,
    description: category.description,
    alternates: { canonical: `${siteConfig.url}/blog/categoria/${slug}` },
  }
}

export default async function CategoryPage(props: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await props.params
  const category = categories.find((c) => c.slug === slug)
  if (!category) notFound()

  const filteredArticles = articles.filter((a) => a.category === slug)

  return (
    <Container className="py-12 sm:py-16">
      <SectionHeader
        title={category.title}
        description={category.description}
      />

      <div className="mb-10 flex flex-wrap gap-3">
        <Link
          href="/blog"
          className="rounded-full bg-pragma-light px-4 py-1.5 text-sm font-medium text-pragma-gray transition-colors hover:bg-pragma-light/70"
        >
          Todos
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/blog/categoria/${cat.slug}`}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              cat.slug === slug
                ? 'bg-pragma-primary text-white'
                : 'bg-pragma-light text-pragma-gray transition-colors hover:bg-pragma-light/70'
            }`}
          >
            {cat.title}
          </Link>
        ))}
      </div>

      {filteredArticles.length === 0 ? (
        <p className="text-sm text-pragma-gray">
          Nenhum artigo encontrado nesta categoria.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </Container>
  )
}
