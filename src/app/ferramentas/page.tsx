import type { Metadata } from 'next'
import Container from '@/components/Container'
import SectionHeader from '@/components/SectionHeader'
import ToolCard from '@/components/ToolCard'
import { siteConfig } from '@/lib/metadata'

const tools = [
  {
    title: 'IRE — Índice de Risco de Escorpiões',
    slug: 'indice-risco-escorpioes',
    description: 'Avalie características do seu imóvel e identifique fatores que podem aumentar o risco de aparecimento de escorpiões.',
    icon: 'calculator' as const,
    time: 'aproximadamente 2 minutos',
  },
]

export const metadata: Metadata = {
  title: 'Ferramentas | PRAGADATA',
  description: 'Ferramentas gratuitas para avaliar riscos de pragas urbanas na sua residência.',
  alternates: { canonical: `${siteConfig.url}/ferramentas` },
}

export default function FerramentasPage() {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeader
        title="Ferramentas Gratuitas"
        description="Ferramentas práticas para ajudar você a avaliar riscos e proteger sua residência."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </Container>
  )
}
