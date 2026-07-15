const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://pragadata.com.br'

export const siteConfig = {
  name: 'PRAGADATA',
  description: 'Dados, prevenção e inteligência sobre pragas urbanas.',
  url: siteUrl,
  ogImage: `${siteUrl}/images/og.png`,
  locale: 'pt_BR',
}
