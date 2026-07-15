import type { Metadata } from 'next'
import Container from '@/components/Container'
import Breadcrumbs from '@/components/Breadcrumbs'
import { siteConfig } from '@/lib/metadata'

export const metadata: Metadata = {
  title: 'Política de Privacidade | PRAGADATA',
  description: 'Política de privacidade do PRAGADATA.',
  alternates: { canonical: `${siteConfig.url}/politica-de-privacidade` },
}

export default function PoliticaPage() {
  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumbs items={[{ label: 'Política de Privacidade', href: '/politica-de-privacidade' }]} />
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold text-pragma-dark sm:text-3xl">Política de Privacidade</h1>

        <div className="mt-8 space-y-6 text-sm text-pragma-gray leading-relaxed">
          <p>
            Esta Política de Privacidade descreve como o PRAGADATA coleta, utiliza e protege 
            as informações dos usuários do site.
          </p>

          <h2 className="text-lg font-semibold text-pragma-dark">Informações coletadas</h2>
          <p>
            Podemos coletar informações como nome e e-mail quando você preenche formulários 
            de contato ou newsletter. Também podemos coletar dados anônimos de navegação 
            por meio de cookies e ferramentas de analytics.
          </p>

          <h2 className="text-lg font-semibold text-pragma-dark">Uso das informações</h2>
          <p>
            As informações coletadas são utilizadas para responder a solicitações, enviar 
            conteúdos solicitados, melhorar a experiência do usuário e analisar o desempenho 
            do site.
          </p>

          <h2 className="text-lg font-semibold text-pragma-dark">Compartilhamento</h2>
          <p>
            Não compartilhamos informações pessoais com terceiros, exceto quando necessário 
            para cumprir obrigações legais ou com seu consentimento explícito.
          </p>

          <h2 className="text-lg font-semibold text-pragma-dark">Cookies</h2>
          <p>
            Utilizamos cookies essenciais para o funcionamento do site e cookies de analytics 
            para entender o comportamento de navegação. Você pode gerenciar as preferências 
            de cookies nas configurações do seu navegador.
          </p>

          <h2 className="text-lg font-semibold text-pragma-dark">Segurança</h2>
          <p>
            Adotamos medidas técnicas e organizacionais para proteger as informações contra 
            acesso não autorizado, alteração ou destruição.
          </p>

          <h2 className="text-lg font-semibold text-pragma-dark">Contato</h2>
          <p>
            Para dúvidas sobre esta política, entre em contato através da nossa página de 
            contato.
          </p>
        </div>
      </div>
    </Container>
  )
}
