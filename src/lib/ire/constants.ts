import type { IRECategoryInfo, IREClassification } from '@/types/ire'

export const MAX_SCORE = 100

export const IRE_VERSION = '1.0'
export const IRE_YEAR = 2026

export const CATEGORIES: IRECategoryInfo[] = [
  { slug: 'evidencias', label: 'Evidências de ocorrência', maxScore: 30 },
  { slug: 'acesso', label: 'Acesso ao imóvel', maxScore: 25 },
  { slug: 'abrigo', label: 'Abrigo', maxScore: 20 },
  { slug: 'alimento', label: 'Alimento', maxScore: 15 },
  { slug: 'agua-entorno', label: 'Água e entorno', maxScore: 10 },
]

export const CATEGORY_PRIORITY_ORDER: Record<string, number> = {
  evidencias: 1,
  acesso: 2,
  alimento: 3,
  abrigo: 4,
  'agua-entorno': 5,
}

export const CLASSIFICATIONS: IREClassification[] = [
  {
    label: 'Baixo',
    minScore: 0,
    maxScore: 19,
    color: 'text-green-800',
    bgColor: 'bg-green-100',
    description: 'Poucos fatores favoráveis identificados.',
    text: 'A avaliação encontrou poucos dos fatores considerados pelo IRE. Isso não significa ausência garantida de escorpiões. Mantenha as medidas preventivas e monitore alterações no ambiente.',
  },
  {
    label: 'Atenção',
    minScore: 20,
    maxScore: 39,
    color: 'text-yellow-800',
    bgColor: 'bg-yellow-100',
    description: 'Alguns fatores favoráveis identificados.',
    text: 'Foram encontradas condições que merecem atenção. A correção dos principais fatores pode tornar o ambiente menos favorável à entrada, ao abrigo ou à permanência de escorpiões.',
  },
  {
    label: 'Moderado',
    minScore: 40,
    maxScore: 59,
    color: 'text-orange-800',
    bgColor: 'bg-orange-100',
    description: 'Múltiplos fatores favoráveis identificados.',
    text: 'O imóvel apresenta uma combinação relevante de condições associadas à ocorrência de escorpiões. Priorize as recomendações apresentadas no seu plano de ação.',
  },
  {
    label: 'Alto',
    minScore: 60,
    maxScore: 79,
    color: 'text-red-800',
    bgColor: 'bg-red-100',
    description: 'Combinação elevada de fatores.',
    text: 'Foram identificados diversos fatores importantes de acesso, abrigo, alimento, entorno ou ocorrência anterior. Recomenda-se atenção prioritária aos fatores destacados e avaliação profissional quando houver ocorrências recentes ou repetidas.',
  },
  {
    label: 'Muito alto',
    minScore: 80,
    maxScore: 100,
    color: 'text-red-900',
    bgColor: 'bg-red-200',
    description: 'Concentração muito elevada de fatores.',
    text: 'A avaliação identificou uma concentração elevada de condições favoráveis ou um histórico relevante de ocorrências. As medidas de prevenção e manejo devem ser priorizadas.',
  },
]

export function getClassification(score: number): IREClassification {
  const clampedScore = Math.min(MAX_SCORE, Math.max(0, score))
  const found = CLASSIFICATIONS.find(
    (c) => clampedScore >= c.minScore && clampedScore <= c.maxScore
  )
  return found ?? CLASSIFICATIONS[0]
}

export function getCategoryLabel(slug: string): string {
  const cat = CATEGORIES.find((c) => c.slug === slug)
  return cat?.label ?? slug
}

export function getCategoryMaxScore(slug: string): number {
  const cat = CATEGORIES.find((c) => c.slug === slug)
  return cat?.maxScore ?? 0
}
