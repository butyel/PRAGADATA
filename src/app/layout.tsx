import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JSONLD from '@/components/JSONLD'
import { organizationSchema, websiteSchema } from '@/lib/schema'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  title: {
    template: '%s | PRAGADATA',
    default: 'PRAGADATA | Dados e Inteligência sobre Pragas Urbanas',
  },
  description:
    'Dados, prevenção e inteligência sobre pragas urbanas. Guias, ferramentas gratuitas, pesquisas e informações sobre prevenção e controle de pragas.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://pragadata.com.br'),
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'PRAGADATA',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-pragma-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Pular para o conteúdo principal
        </a>
        <JSONLD data={organizationSchema()} />
        <JSONLD data={websiteSchema()} />
        <Header />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
