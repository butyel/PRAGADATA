import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-pragma-light bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold text-pragma-dark">PRAGADATA</h3>
            <p className="mt-2 text-sm text-pragma-gray">
              Dados, prevenção e inteligência sobre pragas urbanas.
              Informação confiável para proteger sua residência e sua família.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-pragma-dark">Conteúdo</h4>
            <ul className="space-y-2">
              <li><Link href="/blog" className="text-sm text-pragma-gray transition-colors hover:text-pragma-primary">Blog</Link></li>
              <li><Link href="/guias" className="text-sm text-pragma-gray transition-colors hover:text-pragma-primary">Guias</Link></li>
              <li><Link href="/pragas" className="text-sm text-pragma-gray transition-colors hover:text-pragma-primary">Biblioteca de Pragas</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-pragma-dark">Recursos</h4>
            <ul className="space-y-2">
              <li><Link href="/ferramentas" className="text-sm text-pragma-gray transition-colors hover:text-pragma-primary">Ferramentas</Link></li>
              <li><Link href="/pesquisas" className="text-sm text-pragma-gray transition-colors hover:text-pragma-primary">Pesquisas</Link></li>
              <li><Link href="/metodologia" className="text-sm text-pragma-gray transition-colors hover:text-pragma-primary">Metodologia</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-pragma-dark">Institucional</h4>
            <ul className="space-y-2">
              <li><Link href="/sobre" className="text-sm text-pragma-gray transition-colors hover:text-pragma-primary">Sobre</Link></li>
              <li><Link href="/contato" className="text-sm text-pragma-gray transition-colors hover:text-pragma-primary">Contato</Link></li>
              <li><Link href="/politica-de-privacidade" className="text-sm text-pragma-gray transition-colors hover:text-pragma-primary">Política de Privacidade</Link></li>
              <li><Link href="/termos-de-uso" className="text-sm text-pragma-gray transition-colors hover:text-pragma-primary">Termos de Uso</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-pragma-light pt-6">
          <p className="text-center text-sm text-pragma-gray">
            &copy; {new Date().getFullYear()} PRAGADATA. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
