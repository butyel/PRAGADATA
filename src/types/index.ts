export interface ArticleMeta {
  title: string
  description: string
  slug: string
  datePublished: string
  dateModified: string
  author: string
  reviewedBy: string
  category: string
  tags: string[]
  featuredImage: string
  featuredImageAlt: string
  excerpt: string
  readingTime: number
}

export interface Category {
  title: string
  slug: string
  description: string
}

export interface Pest {
  slug: string
  name: string
  scientificName: string
  summary: string
  description: string
  identification: string
  characteristics: string[]
  habitat: string
  feeding: string
  risks: string
  prevention: string
  signs: string[]
  image: string
  imageAlt: string
}

export interface Guide {
  title: string
  slug: string
  description: string
  image: string
  imageAlt: string
  category: string
  sections: string[]
}

export interface Tool {
  title: string
  slug: string
  description: string
  icon: 'calculator' | 'search' | 'shield'
  time: string
}

export interface Research {
  title: string
  slug: string
  description: string
  status: 'published' | 'development'
  date?: string
}

export type { IREQuestion, IREOption, IREResult } from './ire'
export type { IRECategorySlug, IRECategoryScore, IREClassification as IREClassification, IREClassificationLabel, IREAlert, IRERecommendation } from './ire'
