import { describe, it, expect } from 'vitest'
import { calculateIREResult } from './calculate-result'

function buildAnswers(overrides: Record<number, number>): Record<number, number> {
  const base: Record<number, number> = {}
  for (let i = 1; i <= 18; i++) {
    base[i] = overrides[i] ?? 0
  }
  return base
}

describe('calculateIREResult', () => {
  it('Caso 1: todas respostas mínimas → score 0, Baixo, Alta confiança', () => {
    const answers = buildAnswers({})
    const result = calculateIREResult({ answers })
    expect(result.scoreTotal).toBe(0)
    expect(result.classification.label).toBe('Baixo')
    expect(result.confidence).toBe('Alta')
    expect(result.alerts).toHaveLength(0)
  })

  it('Caso 2: todas respostas máximas → score 100, Muito alto', () => {
    const maxAnswers: Record<number, number> = {
      1: 4, 2: 3, 3: 1,
      4: 2, 5: 2, 6: 2, 7: 1, 8: 2,
      9: 2, 10: 2, 11: 2, 12: 2, 13: 2,
      14: 3, 15: 2,
      16: 2, 17: 2, 18: 2,
    }
    const result = calculateIREResult({ answers: maxAnswers })
    expect(result.scoreTotal).toBe(100)
    expect(result.classification.label).toBe('Muito alto')
  })

  it('Caso 3: 1 resposta desconhecida → confiança Moderada', () => {
    const answers = buildAnswers({ 1: 5 })
    const result = calculateIREResult({ answers })
    expect(result.unknownCount).toBe(1)
    expect(result.confidence).toBe('Moderada')
  })

  it('Caso 4: 4 respostas desconhecidas → confiança Limitada', () => {
    const answers = buildAnswers({ 1: 5, 4: 3, 6: 3, 14: 4 })
    const result = calculateIREResult({ answers })
    expect(result.unknownCount).toBe(4)
    expect(result.confidence).toBe('Limitada')
  })

  it('Caso 5: ocorrência nos últimos 30 dias → alerta ocorrencia-recente', () => {
    const answers = buildAnswers({ 1: 4 })
    const result = calculateIREResult({ answers })
    const alert = result.alerts.find((a) => a.id === 'ocorrencia-recente')
    expect(alert).toBeDefined()
    expect(alert!.title).toBe('Ocorrência recente informada')
  })

  it('Caso 6: 2 a 3 escorpiões → alerta ocorrencias-repetidas', () => {
    const answers = buildAnswers({ 2: 2 })
    const result = calculateIREResult({ answers })
    const alert = result.alerts.find((a) => a.id === 'ocorrencias-repetidas')
    expect(alert).toBeDefined()
  })

  it('Caso 7: ocorrência em área interna → alerta ocorrencia-area-interna', () => {
    const answers = buildAnswers({ 3: 1 })
    const result = calculateIREResult({ answers })
    const alert = result.alerts.find((a) => a.id === 'ocorrencia-area-interna')
    expect(alert).toBeDefined()
  })

  it('Caso 8: score 19 → Baixo', () => {
    const answers = buildAnswers({ 1: 3, 2: 2 })
    const result = calculateIREResult({ answers })
    expect(result.scoreTotal).toBe(19)
    expect(result.classification.label).toBe('Baixo')
  })

  it('Caso 9–10: score na faixa Atenção (20–39)', () => {
    const answers = buildAnswers({ 1: 4, 3: 1 })
    const result = calculateIREResult({ answers })
    expect(result.classification.label).toBe('Atenção')
    expect(result.scoreTotal).toBeGreaterThanOrEqual(20)
    expect(result.scoreTotal).toBeLessThanOrEqual(39)
  })

  it('Caso 11–12: score na faixa Moderado (40–59)', () => {
    const answers = buildAnswers({
      1: 4, 2: 3, 3: 1,
      4: 1, 5: 1, 8: 1,
      9: 1,
    })
    const result = calculateIREResult({ answers })
    expect(result.classification.label).toBe('Moderado')
    expect(result.scoreTotal).toBeGreaterThanOrEqual(40)
    expect(result.scoreTotal).toBeLessThanOrEqual(59)
  })

  it('Caso 13–14: score na faixa Alto (60–79)', () => {
    const answers = buildAnswers({
      1: 4, 2: 3, 3: 1,
      4: 2, 5: 2, 6: 1, 8: 2,
      9: 2,
      14: 3, 15: 2,
      17: 2,
    })
    const result = calculateIREResult({ answers })
    expect(result.classification.label).toBe('Alto')
    expect(result.scoreTotal).toBeGreaterThanOrEqual(60)
    expect(result.scoreTotal).toBeLessThanOrEqual(79)
  })

  it('Caso 15: score 80 → Muito alto (limite inferior)', () => {
    const answers = buildAnswers({
      1: 4, 2: 3, 3: 1,
      4: 2, 5: 2, 6: 2, 7: 1, 8: 2,
      9: 2, 10: 2, 11: 2, 12: 2, 13: 2,
      14: 3, 15: 2,
      16: 2, 17: 2, 18: 2,
    })
    const result = calculateIREResult({ answers })
    expect(result.classification.label).toBe('Muito alto')
    expect(result.scoreTotal).toBeGreaterThanOrEqual(80)
    expect(result.scoreTotal).toBeLessThanOrEqual(100)
  })

  it('never exceeds 100 or goes below 0', () => {
    const result = calculateIREResult({ answers: {} })
    expect(result.scoreTotal).toBe(0)
    expect(result.scoreTotal).toBeGreaterThanOrEqual(0)
    expect(result.scoreTotal).toBeLessThanOrEqual(100)
  })

  it('returns score by category structure', () => {
    const result = calculateIREResult({ answers: {} })
    expect(result.scoreByCategory).toHaveLength(5)
    for (const cat of result.scoreByCategory) {
      expect(cat.score).toBeGreaterThanOrEqual(0)
      expect(cat.score).toBeLessThanOrEqual(cat.maxScore)
      expect(cat.percentage).toBeGreaterThanOrEqual(0)
      expect(cat.percentage).toBeLessThanOrEqual(100)
    }
  })

  it('returns top priorities when score > 0', () => {
    const answers = buildAnswers({ 1: 4, 5: 2 })
    const result = calculateIREResult({ answers })
    expect(result.topPriorities.length).toBeGreaterThan(0)
    expect(result.topPriorities.length).toBeLessThanOrEqual(3)
  })

  it('generates recommendations for moderate score', () => {
    const answers = buildAnswers({
      1: 4, 2: 3, 3: 1,
      4: 2, 5: 2, 6: 2, 7: 1, 8: 2,
      9: 1, 10: 1,
      14: 2,
    })
    const result = calculateIREResult({ answers })
    expect(result.recommendations.length).toBeGreaterThan(0)
    expect(result.recommendations.length).toBeLessThanOrEqual(5)
  })

  it('returns general preventive recs for score 0', () => {
    const result = calculateIREResult({ answers: {} })
    expect(result.recommendations.length).toBeGreaterThan(0)
  })

  it('multiple alerts triggered simultaneously', () => {
    const answers = buildAnswers({ 1: 4, 2: 3, 3: 1 })
    const result = calculateIREResult({ answers })
    expect(result.alerts.length).toBeGreaterThanOrEqual(2)
  })

  it('alerts appear independently of classification', () => {
    const answers = buildAnswers({ 1: 4 })
    const result = calculateIREResult({ answers })
    expect(result.alerts.length).toBeGreaterThan(0)
    expect(result.scoreTotal).toBe(18)
    expect(result.classification.label).toBe('Baixo')
  })

  it('unknown answers do not add points', () => {
    const allUnknown: Record<number, number> = {
      1: 5, 2: 4, 3: 2,
      4: 3, 6: 3, 7: 2,
      14: 4,
    }
    const result = calculateIREResult({ answers: allUnknown })
    expect(result.scoreTotal).toBe(0)
    expect(result.confidence).toBe('Limitada')
    expect(result.unknownCount).toBe(7)
  })
})
