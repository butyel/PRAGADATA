import Link from 'next/link'
import Container from '@/components/Container'
import SectionHeader from '@/components/SectionHeader'
import ArticleCard from '@/components/ArticleCard'
import PestCard from '@/components/PestCard'
import GuideCard from '@/components/GuideCard'
import ToolCard from '@/components/ToolCard'
import ResearchCard from '@/components/ResearchCard'
import NewsletterBox from '@/components/NewsletterBox'
import { articles } from '@/data/articles'
import { pests } from '@/data/pests'
import { guides } from '@/data/guides'
import { researches } from '@/data/researches'
import { ArrowRight, Shield, BookOpen, TrendingUp } from 'lucide-react'

const tools = [
  {
    title: 'IRE — Índice de Risco de Escorpiões',
    slug: 'indice-risco-escorpioes',
    description: 'Avalie características do seu imóvel e identifique fatores que podem aumentar o risco de aparecimento de escorpiões.',
    icon: 'calculator' as const,
    time: 'aproximadamente 2 minutos',
  },
]

export default function HomePage() {
  return (
    <>
      <section className="relative bg-gradient-to-b from-pragma-dark to-pragma-primary py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 inline-block rounded-full bg-pragma-primary/40 px-4 py-1 text-sm font-medium text-pragma-light">
              Plataforma de conhecimento sobre pragas urbanas
            </p>
            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Entenda as pragas urbanas. Identifique os riscos. Proteja seu ambiente.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-pragma-light sm:text-lg">
              Guias, ferramentas gratuitas, pesquisas e informações sobre prevenção e controle de pragas urbanas.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/guias"
                className="inline-flex items-center gap-2 rounded-lg bg-pragma-accent px-6 py-3 text-sm font-semibold text-pragma-dark transition-colors hover:bg-pragma-accent/90"
              >
                <BookOpen size={18} />
                Explorar Guias
              </Link>
              <Link
                href="/ferramentas"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <Shield size={18} />
                Testar Ferramentas
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-pragma-light bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-pragma-light sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-start gap-4 py-8 pr-6">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-pragma-light">
                <Shield size={20} className="text-pragma-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-pragma-dark">Identifique riscos</h3>
                <p className="mt-1 text-sm text-pragma-gray">Avalie fatores estruturais e ambientais do seu imóvel.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 py-8 px-0 sm:px-6">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-pragma-light">
                <BookOpen size={20} className="text-pragma-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-pragma-dark">Aprenda a prevenir</h3>
                <p className="mt-1 text-sm text-pragma-gray">Guias completos sobre identificação, riscos e prevenção.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 py-8 pl-0 sm:pl-6">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-pragma-light">
                <TrendingUp size={20} className="text-pragma-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-pragma-dark">Acompanhe dados</h3>
                <p className="mt-1 text-sm text-pragma-gray">Pesquisas e levantamentos sobre pragas urbanas.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-10 flex items-end justify-between">
            <SectionHeader
              title="Ferramenta gratuita"
              description="Ferramenta prática para avaliar riscos na sua residência."
            />
            <Link
              href="/ferramentas"
              className="hidden items-center gap-1 text-sm font-medium text-pragma-primary transition-colors hover:text-pragma-dark sm:flex"
            >
              Ver todas <ArrowRight size={16} />
            </Link>
          </div>
          <div className="max-w-md">
            {tools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mb-10 flex items-end justify-between">
            <SectionHeader
              title="Guias em destaque"
              description="Guias completos para ajudar você a identificar, prevenir e controlar pragas urbanas."
            />
            <Link
              href="/guias"
              className="hidden items-center gap-1 text-sm font-medium text-pragma-primary transition-colors hover:text-pragma-dark sm:flex"
            >
              Ver todos <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {guides.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-10 flex items-end justify-between">
            <SectionHeader
              title="Biblioteca de Pragas"
              description="Informações detalhadas sobre as principais pragas urbanas."
            />
            <Link
              href="/pragas"
              className="hidden items-center gap-1 text-sm font-medium text-pragma-primary transition-colors hover:text-pragma-dark sm:flex"
            >
              Ver todas <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pests.slice(0, 6).map((pest) => (
              <PestCard key={pest.slug} pest={pest} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mb-10 flex items-end justify-between">
            <SectionHeader
              title="Dados sobre pragas urbanas"
              description="Acompanhe levantamentos, tendências e pesquisas sobre a presença de pragas em ambientes urbanos."
            />
            <Link
              href="/pesquisas"
              className="hidden items-center gap-1 text-sm font-medium text-pragma-primary transition-colors hover:text-pragma-dark sm:flex"
            >
              Ver pesquisas <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {researches.map((research) => (
              <ResearchCard key={research.slug} research={research} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-10 flex items-end justify-between">
            <SectionHeader
              title="Conteúdos recentes"
              description="Artigos atualizados sobre pragas urbanas, prevenção e controle."
            />
            <Link
              href="/blog"
              className="hidden items-center gap-1 text-sm font-medium text-pragma-primary transition-colors hover:text-pragma-dark sm:flex"
            >
              Ver todos <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <NewsletterBox />
        </Container>
      </section>
    </>
  )
}
