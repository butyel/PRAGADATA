import type { Metadata } from 'next'
import Container from '@/components/Container'
import Breadcrumbs from '@/components/Breadcrumbs'
import JSONLD from '@/components/JSONLD'
import { siteConfig } from '@/lib/metadata'
import { breadcrumbSchema } from '@/lib/schema'
import { CATEGORIES, CLASSIFICATIONS, IRE_VERSION, IRE_YEAR, MAX_SCORE } from '@/lib/ire/constants'

export const metadata: Metadata = {
  title: 'Metodologia do IRE — Índice de Risco Ambiental para Escorpiões | PRAGADATA',
  description: 'Conheça a metodologia do IRE 1.0, suas 5 dimensões, sistema de pontuação e limitações. Ferramenta educativa de triagem ambiental.',
  alternates: { canonical: `${siteConfig.url}/metodologia/ire` },
  openGraph: {
    title: 'Metodologia do IRE — PRAGADATA',
    description: 'Conheça a metodologia do Índice de Risco Ambiental para Escorpiões.',
    url: `${siteConfig.url}/metodologia/ire`,
  },
}

export default function IREMethodologyPage() {
  return (
    <>
      <JSONLD
        data={breadcrumbSchema([
          { name: 'Metodologia', url: '/metodologia' },
          { name: 'IRE', url: '/metodologia/ire' },
        ])}
      />

      <Container className="py-12 sm:py-16">
        <Breadcrumbs
          items={[
            { label: 'Metodologia', href: '/metodologia' },
            { label: 'IRE', href: '/metodologia/ire' },
          ]}
        />

        <div className="mx-auto max-w-3xl">
          <h1 className="text-2xl font-bold text-pragma-dark sm:text-3xl">
            Metodologia do IRE
          </h1>

          <section className="mt-8">
            <h2 className="text-lg font-semibold text-pragma-dark">O que é</h2>
            <p className="mt-2 text-sm text-pragma-gray">
              O Índice de Risco Ambiental para Escorpiões — IRE é uma ferramenta educativa de triagem ambiental
              desenvolvida para organizar fatores associados à ocorrência de escorpiões em imóveis.
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold text-pragma-dark">Dimensões avaliadas</h2>
            <div className="mt-3 space-y-3">
              {CATEGORIES.map((cat) => (
                <div key={cat.slug} className="rounded-lg border border-pragma-light bg-white p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-pragma-dark">{cat.label}</p>
                    <span className="text-xs font-medium text-pragma-gray">{cat.maxScore} pts</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold text-pragma-dark">Como a pontuação funciona</h2>
            <p className="mt-2 text-sm text-pragma-gray">
              Cada resposta possui uma pontuação previamente definida. A soma varia de 0 a {MAX_SCORE}.
              A pontuação representa a quantidade e intensidade dos fatores identificados.
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold text-pragma-dark">Classificação</h2>
            <div className="mt-3 space-y-3">
              {CLASSIFICATIONS.map((c) => (
                <div key={c.label} className="rounded-lg border border-pragma-light bg-white p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${c.bgColor} ${c.color}`}>
                        {c.label.toUpperCase()}
                      </span>
                      <span className="text-xs text-pragma-gray">{c.minScore}–{c.maxScore} pts</span>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-pragma-gray">{c.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold text-pragma-dark">Limitações</h2>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-pragma-gray">
              <li>O IRE não representa probabilidade estatística de ocorrência.</li>
              <li>Não confirma infestação.</li>
              <li>Não substitui inspeção técnica profissional.</li>
              <li>Não substitui orientações de autoridades de saúde.</li>
              <li>Não substitui atendimento médico em caso de picadas.</li>
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold text-pragma-dark">Histórico de versões</h2>
            <div className="mt-3 rounded-lg border border-pragma-light bg-white p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-pragma-dark">IRE {IRE_VERSION}</p>
                <span className="text-xs text-pragma-gray">{IRE_YEAR}</span>
              </div>
              <p className="mt-1 text-sm text-pragma-gray">
                Lançamento inicial. 18 perguntas, 5 dimensões, pontuação de 0 a 100,
                recomendações personalizadas, classificação em 5 níveis.
              </p>
            </div>
          </section>
        </div>
      </Container>
    </>
  )
}
