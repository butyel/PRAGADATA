import type { Metadata } from 'next'
import Container from '@/components/Container'
import Breadcrumbs from '@/components/Breadcrumbs'
import JSONLD from '@/components/JSONLD'
import { siteConfig } from '@/lib/metadata'
import { breadcrumbSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Sobre | PRAGADATA',
  description: 'Conheça o PRAGADATA, plataforma de dados, prevenção e inteligência sobre pragas urbanas.',
  alternates: { canonical: `${siteConfig.url}/sobre` },
}

export default function SobrePage() {
  return (
    <>
      <JSONLD data={breadcrumbSchema([{ name: 'Sobre', url: '/sobre' }])} />
      <Container className="py-12 sm:py-16">
        <Breadcrumbs items={[{ label: 'Sobre', href: '/sobre' }]} />
        <div className="mx-auto max-w-3xl">
          <h1 className="text-2xl font-bold text-pragma-dark sm:text-3xl">Sobre o PRAGADATA</h1>

          <div className="mt-8 space-y-6 text-sm text-pragma-gray leading-relaxed">
            <p>
              O PRAGADATA é uma plataforma independente dedicada a reunir dados, pesquisas e informações 
              de qualidade sobre pragas urbanas no Brasil. Nosso objetivo é oferecer conhecimento 
              acessível e confiável para que residências e profissionais possam tomar decisões informadas 
              sobre prevenção e controle.
            </p>

            <h2 className="text-lg font-semibold text-pragma-dark">Nossa missão</h2>
            <p>
              Democratizar o acesso a informações técnicas sobre pragas urbanas, promovendo a 
              prevenção como estratégia principal e contribuindo para ambientes mais seguros e saudáveis.
            </p>

            <h2 className="text-lg font-semibold text-pragma-dark">O que fazemos</h2>
            <ul className="list-inside list-disc space-y-2">
              <li>Produzimos guias e artigos técnicos revisados</li>
              <li>Desenvolvemos ferramentas gratuitas de avaliação de risco</li>
              <li>Realizamos levantamentos e pesquisas sobre pragas urbanas</li>
              <li>Mantemos uma biblioteca de referência sobre espécies</li>
              <li>Oferecemos dados e informações para profissionais do setor</li>
            </ul>

            <h2 className="text-lg font-semibold text-pragma-dark">Nossos princípios</h2>
            <ul className="list-inside list-disc space-y-2">
              <li>Compromisso com a precisão técnica</li>
              <li>Transparência editorial</li>
              <li>Revisão por profissionais qualificados</li>
              <li>Atualização contínua dos conteúdos</li>
              <li>Independência e imparcialidade</li>
            </ul>
          </div>
        </div>
      </Container>
    </>
  )
}
