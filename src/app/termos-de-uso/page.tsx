import type { Metadata } from 'next'
import Container from '@/components/Container'
import Breadcrumbs from '@/components/Breadcrumbs'
import { siteConfig } from '@/lib/metadata'

export const metadata: Metadata = {
  title: 'Termos de Uso | PRAGADATA',
  description: 'Termos de uso do PRAGADATA.',
  alternates: { canonical: `${siteConfig.url}/termos-de-uso` },
}

export default function TermosPage() {
  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumbs items={[{ label: 'Termos de Uso', href: '/termos-de-uso' }]} />
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold text-pragma-dark sm:text-3xl">Termos de Uso</h1>

        <div className="mt-8 space-y-6 text-sm text-pragma-gray leading-relaxed">
          <p>
            Ao acessar o site PRAGADATA, você concorda com os termos e condições descritos abaixo.
          </p>

          <h2 className="text-lg font-semibold text-pragma-dark">Conteúdo informativo</h2>
          <p>
            Todo o conteúdo disponibilizado no PRAGADATA tem caráter exclusivamente informativo 
            e educativo. As informações não substituem consultas a profissionais qualificados 
            nem orientações de autoridades de saúde.
          </p>

          <h2 className="text-lg font-semibold text-pragma-dark">Propriedade intelectual</h2>
          <p>
            Todo o conteúdo publicado no PRAGADATA é protegido por leis de direitos autorais. 
            A reprodução total ou parcial sem autorização expressa é proibida.
          </p>

          <h2 className="text-lg font-semibold text-pragma-dark">Uso das ferramentas</h2>
          <p>
            As ferramentas disponibilizadas no site têm finalidade educativa. Os resultados 
            não constituem diagnóstico ou avaliação profissional.
          </p>

          <h2 className="text-lg font-semibold text-pragma-dark">Responsabilidade</h2>
          <p>
            O PRAGADATA não se responsabiliza por decisões tomadas com base exclusivamente 
            nas informações publicadas no site. Recomenda-se sempre buscar orientação 
            profissional qualificada.
          </p>

          <h2 className="text-lg font-semibold text-pragma-dark">Alterações</h2>
          <p>
            Estes termos podem ser atualizados periodicamente. Recomenda-se a consulta 
            regular desta página.
          </p>
        </div>
      </div>
    </Container>
  )
}
