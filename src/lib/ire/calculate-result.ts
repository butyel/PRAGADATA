import type { IREResult, IRECategoryScore, IREAlert, IRERecommendation } from '@/types/ire'
import { ireQuestions, ireAlerts } from '@/data/ire-questions'
import { ireRecommendations, generalPreventiveRecommendations } from '@/data/ire-recommendations'
import { MAX_SCORE, CATEGORIES, CATEGORY_PRIORITY_ORDER, getClassification } from './constants'

export interface IREInput {
  answers: Record<number, number>
}

export function calculateIREResult(input: IREInput): IREResult {
  const { answers } = input

  const scoreByCategorySlug: Record<string, number> = {}
  for (const cat of CATEGORIES) {
    scoreByCategorySlug[cat.slug] = 0
  }

  const alertIds = new Set<string>()
  const recommendationScores: Map<string, number> = new Map()
  let unknownCount = 0

  for (const question of ireQuestions) {
    const selectedValue = answers[question.id]
    if (selectedValue === undefined) continue

    const option = question.options.find((o) => o.value === selectedValue)
    if (!option) continue

    scoreByCategorySlug[question.category] =
      (scoreByCategorySlug[question.category] ?? 0) + option.points

    if (option.unknown) {
      unknownCount++
    }

    if (option.alertId) {
      alertIds.add(option.alertId)
    }

    if (option.points > 0 && option.recommendationId) {
      const currentScore = recommendationScores.get(option.recommendationId) ?? 0
      recommendationScores.set(option.recommendationId, currentScore + option.points)
    }
  }

  let scoreTotal = 0
  const scoreByCategory: IRECategoryScore[] = []
  for (const cat of CATEGORIES) {
    const rawScore = scoreByCategorySlug[cat.slug] ?? 0
    const clampedScore = Math.min(rawScore, cat.maxScore)
    scoreTotal += clampedScore
    scoreByCategory.push({
      category: cat.slug,
      label: cat.label,
      score: clampedScore,
      maxScore: cat.maxScore,
      percentage: cat.maxScore > 0 ? Math.round((clampedScore / cat.maxScore) * 100) : 0,
    })
  }

  scoreTotal = Math.min(MAX_SCORE, Math.max(0, scoreTotal))

  const classification = getClassification(scoreTotal)

  let confidence: 'Alta' | 'Moderada' | 'Limitada'
  if (unknownCount === 0) confidence = 'Alta'
  else if (unknownCount <= 3) confidence = 'Moderada'
  else confidence = 'Limitada'

  const alerts: IREAlert[] = []
  for (const alertId of alertIds) {
    const alert = ireAlerts[alertId]
    if (alert) alerts.push(alert)
  }

  const topPriorities = getTopPriorities(scoreByCategory)

  const recommendations = getRecommendationsForResult(
    recommendationScores,
    scoreTotal,
    scoreByCategory
  )

  return {
    scoreTotal,
    maxScore: MAX_SCORE,
    classification,
    scoreByCategory,
    unknownCount,
    confidence,
    alerts,
    recommendations,
    topPriorities,
  }
}

function getTopPriorities(scoreByCategory: IRECategoryScore[]): IRECategoryScore[] {
  const sorted = [...scoreByCategory]
    .filter((s) => s.maxScore > 0)
    .sort((a, b) => {
      const pctDiff = b.percentage - a.percentage
      if (pctDiff !== 0) return pctDiff
      const orderA = CATEGORY_PRIORITY_ORDER[a.category] ?? 99
      const orderB = CATEGORY_PRIORITY_ORDER[b.category] ?? 99
      return orderA - orderB
    })

  return sorted.slice(0, 3)
}

function getRecommendationsForResult(
  recommendationScores: Map<string, number>,
  scoreTotal: number,
  scoreByCategory: IRECategoryScore[]
): IRERecommendation[] {
  if (scoreTotal <= 19) {
    return generalPreventiveRecommendations.slice(0, 3)
  }

  const candidateIds = new Set<string>()

  const sortedByScore = [...recommendationScores.entries()]
    .sort((a, b) => b[1] - a[1])

  for (const [recId] of sortedByScore) {
    candidateIds.add(recId)
    if (candidateIds.size >= 5) break
  }

  if (candidateIds.size < 5) {
    const highPercentageCats = scoreByCategory
      .filter((s) => s.percentage >= 50)
      .sort((a, b) => b.percentage - a.percentage)

    for (const cat of highPercentageCats) {
      if (candidateIds.size >= 5) break
      const catRecs = ireRecommendations
        .filter((r) => r.relatedCategory === cat.category && !candidateIds.has(r.id))
      for (const rec of catRecs) {
        if (candidateIds.size >= 5) break
        candidateIds.add(rec.id)
      }
    }
  }

  const result: IRERecommendation[] = []
  const addedIds = new Set<string>()

  for (const [recId] of sortedByScore) {
    if (candidateIds.has(recId) && !addedIds.has(recId)) {
      const rec = ireRecommendations.find((r) => r.id === recId)
      if (rec) {
        result.push(rec)
        addedIds.add(recId)
      }
    }
  }

  for (const recId of candidateIds) {
    if (!addedIds.has(recId)) {
      const rec = ireRecommendations.find((r) => r.id === recId)
      if (rec) {
        result.push(rec)
        addedIds.add(recId)
      }
    }
  }

  return result.slice(0, 5)
}
