import type { Metadata } from 'next'
import { siteConfig } from '@/lib/metadata'
import ContactForm from './contact-form'

export const metadata: Metadata = {
  title: 'Contato | PRAGADATA',
  description: 'Entre em contato com a equipe do PRAGADATA.',
  alternates: { canonical: `${siteConfig.url}/contato` },
}

export default function ContatoPage() {
  return <ContactForm />
}
