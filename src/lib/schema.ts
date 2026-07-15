interface SchemaProps {
  type: string
  data: Record<string, unknown>
}

export function jsonLd({ type, data }: SchemaProps): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  })
}

export function organizationSchema() {
  return jsonLd({
    type: 'Organization',
    data: {
      name: 'PRAGADATA',
      description: 'Dados, prevenção e inteligência sobre pragas urbanas.',
      url: process.env.NEXT_PUBLIC_SITE_URL || 'https://pragadata.com.br',
    },
  })
}

export function websiteSchema() {
  return jsonLd({
    type: 'WebSite',
    data: {
      name: 'PRAGADATA',
      url: process.env.NEXT_PUBLIC_SITE_URL || 'https://pragadata.com.br',
      inLanguage: 'pt-BR',
    },
  })
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://pragadata.com.br'
  return jsonLd({
    type: 'BreadcrumbList',
    data: {
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: item.url.startsWith('http') ? item.url : `${baseUrl}${item.url}`,
      })),
    },
  })
}

export function articleSchema(article: {
  title: string
  description: string
  url: string
  image: string
  datePublished: string
  dateModified: string
  authorName: string
  publisherName?: string
}) {
  return jsonLd({
    type: 'Article',
    data: {
      headline: article.title,
      description: article.description,
      url: article.url,
      image: article.image,
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      author: {
        '@type': 'Person',
        name: article.authorName,
      },
      publisher: {
        '@type': 'Organization',
        name: article.publisherName || 'PRAGADATA',
      },
    },
  })
}

export function faqSchema(questions: { question: string; answer: string }[]) {
  return jsonLd({
    type: 'FAQPage',
    data: {
      mainEntity: questions.map((q) => ({
        '@type': 'Question',
        name: q.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: q.answer,
        },
      })),
    },
  })
}
