import type { Metadata } from 'next'
import Container from '@/components/Container'
import SectionHeader from '@/components/SectionHeader'
import GuideCard from '@/components/GuideCard'
import { guides } from '@/data/guides'
import { siteConfig } from '@/lib/metadata'

export const metadata: Metadata = {
  title: 'Guias | PRAGADATA',
  description: 'Guias completos sobre pragas urbanas: identificação, prevenção e controle.',
  alternates: { canonical: `${siteConfig.url}/guias` },
}

export default function GuiasPage() {
  return (
    <Container className="py-12 sm:py-16">
      <SectionHeader
        title="Guias Completos"
        description="Guias detalhados para ajudar você a entender, prevenir e controlar pragas urbanas."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {guides.map((guide) => (
          <GuideCard key={guide.slug} guide={guide} />
        ))}
      </div>
    </Container>
  )
}
