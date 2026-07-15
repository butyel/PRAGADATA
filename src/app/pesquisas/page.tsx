import type { Metadata } from 'next'
import Container from '@/components/Container'
import SectionHeader from '@/components/SectionHeader'
import ResearchCard from '@/components/ResearchCard'
import { researches } from '@/data/researches'
import { siteConfig } from '@/lib/metadata'

export const metadata: Metadata = {
  title: 'Pesquisas | PRAGADATA',
  description: 'Pesquisas proprietárias sobre pragas urbanas: levantamentos, tendências e análises.',
  alternates: { canonical: `${siteConfig.url}/pesquisas` },
}

export default function PesquisasPage() {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeader
        title="Centro de Pesquisas"
        description="Pesquisas proprietárias, levantamentos e análises sobre pragas urbanas no Brasil."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {researches.map((research) => (
          <ResearchCard key={research.slug} research={research} />
        ))}
      </div>
    </Container>
  )
}
