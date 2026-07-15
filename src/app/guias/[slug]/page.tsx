import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Container from '@/components/Container'
import Breadcrumbs from '@/components/Breadcrumbs'
import CTABox from '@/components/CTABox'
import JSONLD from '@/components/JSONLD'
import { guides } from '@/data/guides'
import { siteConfig } from '@/lib/metadata'
import { breadcrumbSchema } from '@/lib/schema'

export async function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await props.params
  const guide = guides.find((g) => g.slug === slug)
  if (!guide) return {}
  const url = `${siteConfig.url}/guias/${guide.slug}`
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: { title: guide.title, description: guide.description, url },
  }
}

export default async function GuidePage(props: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await props.params
  const guide = guides.find((g) => g.slug === slug)
  if (!guide) notFound()

  return (
    <>
      <JSONLD
        data={breadcrumbSchema([
          { name: 'Guias', url: '/guias' },
          { name: guide.title, url: `/guias/${guide.slug}` },
        ])}
      />

      <Container className="py-12 sm:py-16">
        <Breadcrumbs items={[{ label: 'Guias', href: '/guias' }, { label: guide.title, href: `/guias/${guide.slug}` }]} />

          <div className="max-w-3xl">
          <h1 className="text-2xl font-bold text-pragma-dark sm:text-3xl">{guide.title}</h1>
          <p className="mt-3 text-base text-pragma-gray">{guide.description}</p>

          <div className="mt-8 space-y-6">
            {guide.sections.map((section) => (
              <div key={section} className="rounded-lg border border-pragma-light bg-white p-6">
                <h2 className="text-lg font-semibold text-pragma-dark">{section}</h2>
                <p className="mt-2 text-sm text-pragma-gray">
                  Conteúdo sobre {section.toLowerCase()} — orientações práticas baseadas em
                  referências técnicas de controle de pragas urbanas.
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <CTABox
              title="Avalie o risco do seu imóvel"
              description="Use nossa ferramenta gratuita para identificar fatores de risco na sua residência."
              cta="Fazer avaliação"
              href="/ferramentas/indice-risco-escorpioes"
            />
          </div>
        </div>
      </Container>
    </>
  )
}
