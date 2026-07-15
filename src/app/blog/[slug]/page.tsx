import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Container from '@/components/Container'
import Breadcrumbs from '@/components/Breadcrumbs'
import TableOfContents from '@/components/TableOfContents'
import AuthorBox from '@/components/AuthorBox'
import RelatedArticles from '@/components/RelatedArticles'
import JSONLD from '@/components/JSONLD'
import CTABox from '@/components/CTABox'
import { articles } from '@/data/articles'
import { siteConfig } from '@/lib/metadata'
import { formatDate } from '@/lib/utils'
import { articleSchema, breadcrumbSchema } from '@/lib/schema'

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await props.params
  const article = articles.find((a) => a.slug === slug)
  if (!article) return {}
  const url = `${siteConfig.url}/blog/${article.slug}`
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      url,
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      images: [{ url: `${siteConfig.url}${article.featuredImage}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: [{ url: `${siteConfig.url}${article.featuredImage}` }],
    },
  }
}

export default async function ArticlePage(props: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await props.params
  const article = articles.find((a) => a.slug === slug)
  if (!article) notFound()

  let MDXContent: React.ComponentType | null = null
  let hasMDX = false
  try {
    const mod = await import(`@/../content/blog/${slug}.mdx`)
    MDXContent = mod.default
    hasMDX = true
  } catch {
    hasMDX = false
  }

  const related = articles.filter(
    (a) => a.category === article.category && a.slug !== article.slug
  )

  const tocItems = hasMDX
    ? [
        { id: 'introducao', text: 'Introdução', level: 2 as const },
        { id: 'identificacao', text: 'Identificação', level: 2 as const },
        { id: 'riscos', text: 'Riscos', level: 2 as const },
        { id: 'prevencao', text: 'Prevenção', level: 2 as const },
        { id: 'perguntas-frequentes', text: 'Perguntas Frequentes', level: 2 as const },
      ]
    : [
        { id: 'o-que-e', text: 'O que é', level: 2 as const },
        { id: 'identificacao', text: 'Identificação', level: 2 as const },
        { id: 'riscos', text: 'Riscos', level: 2 as const },
        { id: 'prevencao', text: 'Prevenção', level: 2 as const },
        { id: 'perguntas-frequentes', text: 'Perguntas Frequentes', level: 2 as const },
      ]

  return (
    <>
      <JSONLD
        data={articleSchema({
          title: article.title,
          description: article.description,
          url: `${siteConfig.url}/blog/${article.slug}`,
          image: `${siteConfig.url}${article.featuredImage}`,
          datePublished: article.datePublished,
          dateModified: article.dateModified,
          authorName: article.author,
        })}
      />
      <JSONLD
        data={breadcrumbSchema([
          { name: 'Blog', url: '/blog' },
          { name: article.title, url: `/blog/${article.slug}` },
        ])}
      />

      <Container className="py-12 sm:py-16">
        <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: article.title, href: `/blog/${article.slug}` }]} />

        <div className="lg:flex lg:gap-10">
          <TableOfContents items={tocItems} />

          <article className="min-w-0 flex-1">
            <header className="mb-8">
              <span className="inline-block rounded-full bg-pragma-light px-3 py-1 text-xs font-medium capitalize text-pragma-primary">
                {article.category}
              </span>
              <h1 className="mt-3 text-2xl font-bold text-pragma-dark sm:text-3xl">
                {article.title}
              </h1>
              <p className="mt-3 text-base text-pragma-gray">
                {article.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-pragma-gray">
                <time dateTime={article.datePublished}>
                  Publicado em {formatDate(article.datePublished)}
                </time>
                {article.dateModified !== article.datePublished && (
                  <time dateTime={article.dateModified}>
                    Atualizado em {formatDate(article.dateModified)}
                  </time>
                )}
                <span>{article.readingTime} min de leitura</span>
              </div>
            </header>

            {MDXContent ? (
              <div className="prose prose-pragma prose-a:text-pragma-primary prose-headings:scroll-mt-24 max-w-none">
                <MDXContent />
              </div>
            ) : (
              <div className="prose prose-pragma prose-a:text-pragma-primary prose-headings:scroll-mt-24 max-w-none">
                <section id="o-que-e">
                  <h2>O que é</h2>
                  <p>
                    Este artigo aborda informações relevantes sobre {article.category}. 
                    O conteúdo é elaborado com base em fontes confiáveis e revisado tecnicamente.
                  </p>
                </section>

                <section id="identificacao">
                  <h2>Identificação</h2>
                  <p>
                    A identificação correta é o primeiro passo para o manejo adequado. 
                  </p>
                </section>

                <section id="riscos">
                  <h2>Riscos</h2>
                  <p>
                    Conhecer os riscos associados a cada praga urbana é essencial para 
                    adotar as medidas de prevenção corretas.
                  </p>
                </section>

                <section id="prevencao">
                  <h2>Prevenção</h2>
                  <p>
                    A prevenção é a estratégia mais eficaz no controle de pragas urbanas. 
                  </p>
                </section>

                <section id="perguntas-frequentes">
                  <h2>Perguntas Frequentes</h2>
                  <div className="not-prose">
                    <div className="mt-4 space-y-3">
                      <div className="rounded-lg border border-pragma-light bg-pragma-offwhite p-4">
                        <p className="text-sm font-semibold text-pragma-dark">
                          Este conteúdo substitui uma avaliação profissional?
                        </p>
                        <p className="mt-1 text-sm text-pragma-gray">
                          Não. Este artigo tem caráter informativo e educativo. 
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            )}

            <div className="mt-8">
              <AuthorBox
                name={article.author}
                reviewedBy={article.reviewedBy}
              />
            </div>

            <div className="mt-6 rounded-lg border border-pragma-light bg-pragma-offwhite p-4">
              <p className="text-xs text-pragma-gray">
                Este artigo foi revisado editorialmente e segue as diretrizes de qualidade do PRAGADATA. 
                Data da última atualização: {formatDate(article.dateModified)}.
              </p>
            </div>

            <div className="mt-8">
              <CTABox
                title="Avalie o risco do seu imóvel"
                description="Descubra gratuitamente fatores que podem aumentar o risco de aparecimento de pragas na sua residência."
                cta="Fazer avaliação gratuita"
                href="/ferramentas/indice-risco-escorpioes"
              />
            </div>

            <RelatedArticles articles={related} />
          </article>
        </div>
      </Container>
    </>
  )
}
