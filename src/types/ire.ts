export type IRECategorySlug = 'evidencias' | 'acesso' | 'abrigo' | 'alimento' | 'agua-entorno'

export type IREClassificationLabel = 'Baixo' | 'Atenção' | 'Moderado' | 'Alto' | 'Muito alto'

export type IREStep = 'intro' | 'safety' | 'quiz' | 'result'

export interface IRECategoryInfo {
  slug: IRECategorySlug
  label: string
  maxScore: number
}

export interface IREOption {
  label: string
  value: number
  points: number
  unknown?: boolean
  recommendationId?: string
  alertId?: string
}

export interface IREQuestion {
  id: number
  category: IRECategorySlug
  title: string
  description?: string
  helpText?: string
  options: IREOption[]
}

export interface IREAlert {
  id: string
  title: string
  description: string
}

export interface IRERecommendation {
  id: string
  title: string
  description: string
  priority: number
  relatedCategory: IRECategorySlug
}

export interface IRECategoryScore {
  category: IRECategorySlug
  label: string
  score: number
  maxScore: number
  percentage: number
}

export interface IREClassification {
  label: IREClassificationLabel
  minScore: number
  maxScore: number
  color: string
  bgColor: string
  description: string
  text: string
}

export interface IREResult {
  scoreTotal: number
  maxScore: number
  classification: IREClassification
  scoreByCategory: IRECategoryScore[]
  unknownCount: number
  confidence: 'Alta' | 'Moderada' | 'Limitada'
  alerts: IREAlert[]
  recommendations: IRERecommendation[]
  topPriorities: IRECategoryScore[]
}

export interface IRESafetyScreen {
  triggered: boolean
  show: boolean
}

export interface IREProgress {
  answers: Record<number, number>
  startedAt: string | null
}

export interface IREAlertLookup {
  [key: string]: IREAlert
}
