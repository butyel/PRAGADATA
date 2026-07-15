import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Container from '@/components/Container'
import Breadcrumbs from '@/components/Breadcrumbs'
import CTABox from '@/components/CTABox'
import JSONLD from '@/components/JSONLD'
import { pests } from '@/data/pests'
import { guides } from '@/data/guides'
import { articles } from '@/data/articles'
import { siteConfig } from '@/lib/metadata'
import { breadcrumbSchema } from '@/lib/schema'

export async function generateStaticParams() {
  return pests.map((pest) => ({ slug: pest.slug }))
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await props.params
  const pest = pests.find((p) => p.slug === slug)
  if (!pest) return {}
  const url = `${siteConfig.url}/pragas/${pest.slug}`
  return {
    title: pest.name,
    description: pest.summary,
    alternates: { canonical: url },
    openGraph: {
      title: pest.name,
      description: pest.summary,
      url,
    },
  }
}

function getRelatedGuideSlug(pestSlug: string): string | null {
  const map: Record<string, string> = {
    escorpiao: 'escorpioes',
    barata: 'baratas',
    rato: 'ratos',
    cupim: 'cupins',
    formiga: 'formigas',
    mosquito: 'mosquitos',
  }
  const guideSlug = map[pestSlug]
  return guides.some((g) => g.slug === guideSlug) ? guideSlug : null
}

function getRelatedArticleSlugs(pestSlug: string): string[] {
  const nameToCategory: Record<string, string> = {
    escorpiao: 'escorpioes',
    barata: 'baratas',
    rato: 'ratos',
    cupim: 'cupins',
    formiga: 'formigas',
    mosquito: 'mosquitos',
  }
  const category = nameToCategory[pestSlug]
  if (!category) return []
  return articles.filter((a) => a.category === category).map((a) => a.slug)
}

export default async function PestPage(props: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await props.params
  const pest = pests.find((p) => p.slug === slug)
  if (!pest) notFound()

  const guideSlug = getRelatedGuideSlug(slug)
  const articleSlugs = getRelatedArticleSlugs(slug)

  return (
    <>
      <JSONLD
        data={breadcrumbSchema([
          { name: 'Pragas', url: '/pragas' },
          { name: pest.name, url: `/pragas/${pest.slug}` },
        ])}
      />

      <Container className="py-12 sm:py-16">
        <Breadcrumbs items={[{ label: 'Pragas', href: '/pragas' }, { label: pest.name, href: `/pragas/${pest.slug}` }]} />

        <div className="lg:flex lg:gap-12">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold text-pragma-dark sm:text-3xl">{pest.name}</h1>
            <p className="mt-1 text-sm italic text-pragma-gray">{pest.scientificName}</p>
            <p className="mt-4 text-base text-pragma-gray">{pest.description}</p>

            <div className="mt-8 space-y-8">
              <section>
                <h2 className="text-lg font-semibold text-pragma-dark">Identificação</h2>
                <p className="mt-2 text-sm text-pragma-gray">{pest.identification}</p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-pragma-dark">Características</h2>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-pragma-gray">
                  {pest.characteristics.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-pragma-dark">Habitat</h2>
                <p className="mt-2 text-sm text-pragma-gray">{pest.habitat}</p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-pragma-dark">Alimentação</h2>
                <p className="mt-2 text-sm text-pragma-gray">{pest.feeding}</p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-pragma-dark">Riscos</h2>
                <p className="mt-2 text-sm text-pragma-gray">{pest.risks}</p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-pragma-dark">Prevenção</h2>
                <p className="mt-2 text-sm text-pragma-gray">{pest.prevention}</p>
              </section>

              <section>
                <h2 className="text-lg font-semibold text-pragma-dark">Sinais de Presença</h2>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-pragma-gray">
                  {pest.signs.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <aside className="mt-8 lg:mt-0 lg:w-80">
            <div className="sticky top-24 space-y-6">
              <CTABox
                title="Avalie seu imóvel"
                description="Descubra fatores de risco na sua residência."
                cta="Calcular risco"
                href="/ferramentas/indice-risco-escorpioes"
              />
              <div className="rounded-lg border border-pragma-light bg-white p-5">
                <h3 className="text-sm font-semibold text-pragma-dark">Conteúdos relacionados</h3>
                <ul className="mt-3 space-y-2">
                  {guideSlug && (
                    <li>
                      <Link
                        href={`/guias/${guideSlug}`}
                        className="text-sm text-pragma-primary transition-colors hover:text-pragma-dark"
                      >
                        Guia sobre {pest.name.toLowerCase()}
                      </Link>
                    </li>
                  )}
                  {articleSlugs.slice(0, 3).map((articleSlug) => {
                    const article = articles.find((a) => a.slug === articleSlug)
                    if (!article) return null
                    return (
                      <li key={articleSlug}>
                        <Link
                          href={`/blog/${articleSlug}`}
                          className="text-sm text-pragma-primary transition-colors hover:text-pragma-dark"
                        >
                          {article.title}
                        </Link>
                      </li>
                    )
                  })}
                  {!guideSlug && articleSlugs.length === 0 && (
                    <li className="text-sm text-pragma-gray">
                      Conteúdos relacionados em breve.
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </>
  )
}
