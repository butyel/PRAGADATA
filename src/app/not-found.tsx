import Link from 'next/link'
import Container from '@/components/Container'
import { Search } from 'lucide-react'

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] items-center justify-center py-16">
      <div className="max-w-md text-center">
        <p className="text-6xl font-bold text-pragma-light">404</p>
        <h1 className="mt-4 text-xl font-bold text-pragma-dark sm:text-2xl">
          Essa página desapareceu mais rápido que uma barata quando a luz acendeu.
        </h1>
        <p className="mt-3 text-sm text-pragma-gray">
          O conteúdo que você procura pode ter sido movido ou removido.
          Tente buscar pelo que precisa.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="rounded-lg bg-pragma-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-pragma-dark"
          >
            Voltar ao início
          </Link>
          <Link
            href="/buscar"
            className="inline-flex items-center gap-2 rounded-lg border border-pragma-light px-5 py-2.5 text-sm font-medium text-pragma-gray transition-colors hover:bg-pragma-light"
          >
            <Search size={16} />
            Buscar conteúdos
          </Link>
        </div>
      </div>
    </Container>
  )
}
