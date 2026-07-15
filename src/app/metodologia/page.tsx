import type { Metadata } from 'next'
import Container from '@/components/Container'
import Breadcrumbs from '@/components/Breadcrumbs'
import JSONLD from '@/components/JSONLD'
import { siteConfig } from '@/lib/metadata'
import { breadcrumbSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Metodologia | PRAGADATA',
  description: 'Conheça a metodologia editorial e técnica do PRAGADATA.',
  alternates: { canonical: `${siteConfig.url}/metodologia` },
}

export default function MetodologiaPage() {
  return (
    <>
      <JSONLD data={breadcrumbSchema([{ name: 'Metodologia', url: '/metodologia' }])} />
      <Container className="py-12 sm:py-16">
        <Breadcrumbs items={[{ label: 'Metodologia', href: '/metodologia' }]} />
        <div className="mx-auto max-w-3xl">
          <h1 className="text-2xl font-bold text-pragma-dark sm:text-3xl">Metodologia</h1>

          <div className="mt-8 space-y-6 text-sm text-pragma-gray leading-relaxed">
            <h2 className="text-lg font-semibold text-pragma-dark">Princípios editoriais</h2>
            <p>
              Todo o conteúdo publicado no PRAGADATA segue rigorosos padrões editoriais. 
              Nossos artigos são baseados em fontes científicas, recomendações de órgãos 
              oficiais de saúde e experiência prática de profissionais do setor.
            </p>

            <h2 className="text-lg font-semibold text-pragma-dark">Atualização dos conteúdos</h2>
            <p>
              Os conteúdos são revisados periodicamente para garantir que as informações 
              permaneçam precisas e atualizadas. A data da última atualização é exibida 
              em cada artigo.
            </p>

            <h2 className="text-lg font-semibold text-pragma-dark">Revisão técnica</h2>
            <p>
              Artigos que envolvem informações técnicas ou de saúde passam por revisão 
              de profissionais qualificados. Os revisores são identificados em cada conteúdo.
            </p>

            <h2 className="text-lg font-semibold text-pragma-dark">Uso de fontes</h2>
            <p>
              Utilizamos fontes oficiais e reconhecidas, incluindo Ministério da Saúde, 
              Fiocruz, ANVISA, secretarias estaduais de saúde, e literatura científica 
              revisada por pares.
            </p>

            <h2 className="text-lg font-semibold text-pragma-dark">Política de correções</h2>
            <p>
              Caso um erro seja identificado em nossos conteúdos, comprometemo-nos a 
              corrigi-lo prontamente e a registrar a alteração com a data da correção.
            </p>

            <div className="mt-8 border-t border-pragma-light pt-6">
              <h2 className="text-lg font-semibold text-pragma-dark">Metodologia do IRE</h2>
              <p className="mt-2">
                O Índice de Risco de Escorpiões (IRE) é uma ferramenta educativa desenvolvida 
                pelo PRAGADATA. A metodologia considera fatores estruturais, ambientais e de 
                localização do imóvel para estimar o nível de risco.
              </p>
              <div className="mt-4 rounded-lg border border-pragma-light bg-pragma-offwhite p-4">
                <p className="text-sm font-semibold text-pragma-dark">IRE - Versão 1.0</p>
                <p className="text-xs text-pragma-muted">Última atualização: junho de 2026</p>
                <p className="mt-2 text-xs text-pragma-muted">
                  A metodologia completa será documentada e versionada publicamente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </>
  )
}
