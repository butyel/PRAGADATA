import type { Metadata } from 'next'
import Container from '@/components/Container'
import SectionHeader from '@/components/SectionHeader'
import PestCard from '@/components/PestCard'
import { pests } from '@/data/pests'
import { siteConfig } from '@/lib/metadata'

export const metadata: Metadata = {
  title: 'Biblioteca de Pragas | PRAGADATA',
  description: 'Informações detalhadas sobre as principais pragas urbanas: identificação, riscos e prevenção.',
  alternates: { canonical: `${siteConfig.url}/pragas` },
}

export default function PragasPage() {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeader
        title="Biblioteca de Pragas"
        description="Informações detalhadas sobre as principais pragas urbanas do Brasil."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pests.map((pest) => (
          <PestCard key={pest.slug} pest={pest} />
        ))}
      </div>
    </Container>
  )
}
