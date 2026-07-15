'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Container from '@/components/Container'
import Breadcrumbs from '@/components/Breadcrumbs'
import JSONLD from '@/components/JSONLD'
import { ireQuestions } from '@/data/ire-questions'
import { calculateIREResult } from '@/lib/ire/calculate-result'
import { CATEGORIES, IRE_VERSION, IRE_YEAR, getCategoryLabel } from '@/lib/ire/constants'
import type { IREResult, IRECategoryScore, IREStep } from '@/types/ire'
import {
  ArrowRight, ArrowLeft, RotateCcw, Clock, FileCheck, Shield,
  Share2, AlertTriangle, ChevronDown, ChevronUp, Printer, Info,
  TriangleAlert, ExternalLink
} from 'lucide-react'

const STORAGE_KEY = 'pragadata-ire-progress-v1'

interface StoredProgress {
  step: IREStep
  currentQuestion: number
  answers: Record<number, number>
  startedAt: string | null
  safetyPassed: boolean
}

function loadProgress(): StoredProgress | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as StoredProgress
  } catch {
    return null
  }
}

function saveProgress(data: StoredProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // noop
  }
}

function clearProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // noop
  }
}

function getInitialQuestion(): number {
  const saved = loadProgress()
  if (saved && saved.step === 'quiz') return saved.currentQuestion
  return 0
}

function getInitialAnswers(): Record<number, number> {
  const saved = loadProgress()
  if (saved && (saved.step === 'quiz' || saved.step === 'result' || saved.step === 'safety')) {
    return saved.answers
  }
  return {}
}

function getInitialStartedAt(): string | null {
  const saved = loadProgress()
  if (saved && (saved.step === 'quiz' || saved.step === 'result' || saved.step === 'safety')) {
    return saved.startedAt
  }
  return null
}

function getInitialSafetyPassed(): boolean {
  const saved = loadProgress()
  if (saved && (saved.step === 'quiz' || saved.step === 'result')) {
    return saved.safetyPassed
  }
  return false
}

export default function IRECalculatorPage() {
  const [step, setStep] = useState<IREStep>(() => {
    const saved = loadProgress()
    if (saved && saved.step !== 'intro') return saved.step
    return 'intro'
  })
  const [currentQuestion, setCurrentQuestion] = useState(getInitialQuestion)
  const [answers, setAnswers] = useState<Record<number, number>>(getInitialAnswers)
  const [result, setResult] = useState<IREResult | null>(null)
  const [safetyPassed, setSafetyPassed] = useState(getInitialSafetyPassed)
  const [safetyResponse, setSafetyResponse] = useState<'yes' | 'no' | null>(null)
  const [showHowItWorks, setShowHowItWorks] = useState(false)
  const [showCalculation, setShowCalculation] = useState(false)
  const [startedAt, setStartedAt] = useState<string | null>(getInitialStartedAt)
  const [copied, setCopied] = useState(false)

  const questionRef = useRef<HTMLHeadingElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (step === 'quiz' && questionRef.current) {
      questionRef.current.focus()
    }
  }, [currentQuestion, step])

  useEffect(() => {
    if (step === 'result' && resultRef.current) {
      resultRef.current.focus()
    }
  }, [step, result])

  const persist = useCallback(() => {
    if (step === 'intro') return
    saveProgress({ step, currentQuestion, answers, startedAt, safetyPassed })
  }, [step, currentQuestion, answers, startedAt, safetyPassed])

  useEffect(() => {
    persist()
  }, [persist])

  function handleStart() {
    setStep('safety')
    setSafetyResponse(null)
    setStartedAt(new Date().toISOString())
    saveProgress({
      step: 'safety', currentQuestion: 0, answers: {},
      startedAt: new Date().toISOString(), safetyPassed: false,
    })
  }

  function handleSafetyAnswer(value: 'yes' | 'no') {
    setSafetyResponse(value)
    if (value === 'no') {
      setSafetyPassed(true)
      setStep('quiz')
      setCurrentQuestion(0)
    }
  }

  function handleSafetyBack() {
    setStep('intro')
    clearProgress()
  }

  function handleSafetyRestart() {
    setStep('intro')
    setSafetyResponse(null)
    clearProgress()
  }

  function handleAnswer(value: number) {
    const newAnswers = { ...answers, [ireQuestions[currentQuestion].id]: value }
    setAnswers(newAnswers)

    if (currentQuestion < ireQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      const calculated = calculateIREResult({ answers: newAnswers })
      setResult(calculated)
      setStep('result')
      clearProgress()
    }
  }

  function handlePrevious() {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  function handleRestart() {
    clearProgress()
    setStep('intro')
    setCurrentQuestion(0)
    setAnswers({})
    setResult(null)
    setSafetyPassed(false)
    setSafetyResponse(null)
    setStartedAt(null)
    setShowCalculation(false)
  }

  function handleShare() {
    if (!result) return
    const text = `Meu resultado no IRE foi ${result.scoreTotal}/100 — Risco ${result.classification.label}.

Descubra fatores ambientais associados ao aparecimento de escorpiões no PRAGADATA.
${typeof window !== 'undefined' ? window.location.href : ''}`

    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({ title: 'IRE — Índice de Risco Ambiental para Escorpiões', text }).catch(() => {})
    } else if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 3000)
      }).catch(() => {})
    }
  }

  const progress = result
    ? 100
    : ((currentQuestion + 1) / ireQuestions.length) * 100

  const currentQ = ireQuestions[currentQuestion]

  return (
    <>
      <JSONLD
        data={JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'IRE — Índice de Risco Ambiental para Escorpiões',
          description: 'Avalie gratuitamente fatores do seu imóvel que podem favorecer a entrada, o abrigo ou a permanência de escorpiões.',
          applicationCategory: 'HealthApplication',
          operatingSystem: 'Web',
          browserRequirements: 'Requires JavaScript',
        })}
      />

      <div className="min-h-screen bg-gradient-to-b from-pragma-offwhite to-white print:bg-white">
        <Container className="py-8 sm:py-12 print:py-4">
          <nav className="print:hidden">
            <Breadcrumbs
              items={[
                { label: 'Ferramentas', href: '/ferramentas' },
                { label: 'IRE', href: '/ferramentas/indice-risco-escorpioes' },
              ]}
            />
          </nav>

          {step === 'intro' && (
            <IntroScreen onStart={handleStart} onShowHowItWorks={() => setShowHowItWorks(!showHowItWorks)} showHowItWorks={showHowItWorks} />
          )}

          {step === 'safety' && (
            <SafetyScreen
              response={safetyResponse}
              onAnswer={handleSafetyAnswer}
              onBack={handleSafetyBack}
              onRestart={handleSafetyRestart}
            />
          )}

          {step === 'quiz' && currentQ && (
            <QuizScreen
              question={currentQ}
              currentQuestion={currentQuestion}
              totalQuestions={ireQuestions.length}
              progress={progress}
              selectedAnswer={answers[currentQ.id]}
              onAnswer={handleAnswer}
              onPrevious={handlePrevious}
              questionRef={questionRef}
            />
          )}

          {step === 'result' && result && (
            <ResultScreen
              result={result}
              onRestart={handleRestart}
              onShare={handleShare}
              copied={copied}
              showCalculation={showCalculation}
              onToggleCalculation={() => setShowCalculation(!showCalculation)}
              resultRef={resultRef}
            />
          )}
        </Container>
      </div>
    </>
  )
}

function IntroScreen({
  onStart, onShowHowItWorks, showHowItWorks,
}: {
  onStart: () => void
  onShowHowItWorks: () => void
  showHowItWorks: boolean
}) {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-pragma-light print:hidden">
        <Shield size={28} className="text-pragma-primary" />
      </div>
      <h1 className="text-2xl font-bold text-pragma-dark sm:text-3xl">
        Índice de Risco Ambiental para Escorpiões
      </h1>
      <p className="mt-3 text-base text-pragma-gray">
        Avalie gratuitamente fatores do seu imóvel que podem favorecer a entrada, o abrigo ou a permanência de escorpiões.
      </p>

      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
        <div className="flex items-center gap-2 text-sm text-pragma-gray">
          <Clock size={16} />
          <span>aproximadamente 2 minutos</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-pragma-gray">
          <FileCheck size={16} />
          <span>18 perguntas</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-pragma-gray">
          <Shield size={16} />
          <span>resultado imediato</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-pragma-gray">
          <Info size={16} />
          <span>sem cadastro obrigatório</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-pragma-gray">
          <TriangleAlert size={16} />
          <span>metodologia transparente</span>
        </div>
      </div>

      <div className="mt-8 space-y-3">
        <button
          type="button"
          onClick={onStart}
          className="inline-flex items-center gap-2 rounded-lg bg-pragma-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-pragma-dark"
        >
          Começar avaliação
          <ArrowRight size={18} />
        </button>

        <div>
          <button
            type="button"
            onClick={onShowHowItWorks}
            className="inline-flex items-center gap-1 text-sm font-medium text-pragma-primary transition-colors hover:text-pragma-dark"
          >
            Como o IRE funciona?
            {showHowItWorks ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {showHowItWorks && (
            <div className="mt-4 rounded-lg border border-pragma-light bg-white p-5 text-sm text-pragma-gray">
              <p className="font-medium text-pragma-dark">O IRE avalia 5 dimensões do imóvel:</p>
              <ul className="mt-2 list-inside list-disc space-y-1">
                <li>Evidências de ocorrência</li>
                <li>Acesso ao imóvel</li>
                <li>Abrigo</li>
                <li>Alimento</li>
                <li>Água e entorno</li>
              </ul>
              <p className="mt-2">
                Cada resposta possui uma pontuação previamente definida. A soma varia de 0 a 100 e representa a quantidade e intensidade dos fatores identificados.
              </p>
              <Link href="/metodologia/ire" className="mt-2 inline-flex items-center gap-1 text-pragma-primary hover:text-pragma-dark">
                Ver metodologia completa <ExternalLink size={14} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function SafetyScreen({
  response, onAnswer, onBack, onRestart,
}: {
  response: 'yes' | 'no' | null
  onAnswer: (value: 'yes' | 'no') => void
  onBack: () => void
  onRestart: () => void
}) {
  if (response === 'yes') {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-red-100">
          <AlertTriangle size={28} className="text-red-600" />
        </div>
        <h1 className="text-2xl font-bold text-pragma-dark sm:text-3xl">
          Procure atendimento de saúde imediatamente
        </h1>
        <p className="mt-4 text-base text-pragma-gray">
          O IRE é uma ferramenta de avaliação ambiental e não deve atrasar a busca por atendimento após uma picada de escorpião.
        </p>
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm font-medium text-red-800">
            Procure atendimento médico ou um serviço de saúde imediatamente.
          </p>
        </div>
        <button
          type="button"
          onClick={onRestart}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-pragma-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-pragma-dark"
        >
          Voltar ao início
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-100">
        <TriangleAlert size={28} className="text-yellow-700" />
      </div>
      <h1 className="text-xl font-bold text-pragma-dark sm:text-2xl">
        Alguém foi picado por um escorpião agora ou recentemente?
      </h1>

      <div className="mt-6 space-y-3">
        <button
          type="button"
          onClick={() => onAnswer('yes')}
          className="w-full rounded-lg border border-red-200 bg-white p-4 text-left transition-colors hover:border-red-400"
        >
          <span className="text-sm font-medium text-pragma-dark">Sim</span>
        </button>
        <button
          type="button"
          onClick={() => onAnswer('no')}
          className="w-full rounded-lg border border-pragma-light bg-white p-4 text-left transition-colors hover:border-pragma-primary"
        >
          <span className="text-sm font-medium text-pragma-dark">Não</span>
        </button>
      </div>

      <button
        type="button"
        onClick={onBack}
        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-pragma-gray transition-colors hover:text-pragma-dark"
      >
        <ArrowLeft size={16} />
        Voltar
      </button>
    </div>
  )
}

function QuizScreen({
  question, currentQuestion, totalQuestions, progress, selectedAnswer,
  onAnswer, onPrevious, questionRef,
}: {
  question: typeof ireQuestions[0]
  currentQuestion: number
  totalQuestions: number
  progress: number
  selectedAnswer: number | undefined
  onAnswer: (value: number) => void
  onPrevious: () => void
  questionRef: React.RefObject<HTMLHeadingElement | null>
}) {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 print:hidden">
        <div className="flex items-center justify-between text-sm text-pragma-gray">
          <span>Pergunta {currentQuestion + 1} de {totalQuestions}</span>
          <span className="rounded-full bg-pragma-light px-2.5 py-0.5 text-xs font-medium text-pragma-primary">
            {getCategoryLabel(question.category)}
          </span>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-pragma-light"
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-pragma-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div key={question.id}>
        <h2
          ref={questionRef}
          tabIndex={-1}
          className="text-xl font-semibold text-pragma-dark outline-none"
        >
          {question.title}
        </h2>

        {question.description && (
          <p className="mt-2 text-sm text-pragma-gray">
            {question.description}
          </p>
        )}

        <div className="mt-6 space-y-3" role="radiogroup" aria-label="Opções de resposta">
          {question.options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selectedAnswer === option.value}
              onClick={() => onAnswer(option.value)}
              className={`w-full rounded-lg border p-4 text-left transition-all ${
                selectedAnswer === option.value
                  ? 'border-pragma-primary bg-pragma-light'
                  : 'border-pragma-light bg-white hover:border-pragma-primary/50'
              }`}
            >
              <span className="text-sm font-medium text-pragma-dark">{option.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between print:hidden">
          <button
            type="button"
            onClick={onPrevious}
            disabled={currentQuestion === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-pragma-light px-4 py-2 text-sm font-medium text-pragma-gray transition-colors hover:bg-pragma-light disabled:opacity-40"
          >
            <ArrowLeft size={16} />
            Anterior
          </button>
        </div>
      </div>
    </div>
  )
}

function CategoryBar({ label, score, maxScore, percentage }: IRECategoryScore) {
  const barColor =
    percentage >= 80 ? 'bg-red-500'
    : percentage >= 60 ? 'bg-orange-500'
    : percentage >= 40 ? 'bg-yellow-500'
    : 'bg-green-500'

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <span className="text-pragma-dark">{label}</span>
        <span className="text-pragma-gray tabular-nums">{score}/{maxScore}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-pragma-light" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
        <div
          className={`h-full rounded-full transition-all duration-700 ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

function ResultScreen({
  result, onRestart, onShare, copied, showCalculation, onToggleCalculation, resultRef,
}: {
  result: IREResult
  onRestart: () => void
  onShare: () => void
  copied: boolean
  showCalculation: boolean
  onToggleCalculation: () => void
  resultRef: React.RefObject<HTMLDivElement | null>
}) {
  return (
    <div
      ref={resultRef}
      tabIndex={-1}
      className="mx-auto max-w-2xl outline-none"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-pragma-gray">IRE {IRE_VERSION} • {IRE_YEAR}</p>
          <h2 className="text-3xl font-bold text-pragma-dark sm:text-4xl">
            {result.scoreTotal}
            <span className="text-xl font-normal text-pragma-gray">/{result.maxScore}</span>
          </h2>
        </div>
        <div
          className={`rounded-full px-5 py-2 text-sm font-bold ${result.classification.bgColor} ${result.classification.color}`}
        >
          {result.classification.label.toUpperCase()}
        </div>
      </div>

      <p className="mt-4 text-sm text-pragma-gray">{result.classification.description}</p>
      <p className="mt-2 text-sm text-pragma-gray">{result.classification.text}</p>

      <div className="mt-6 flex flex-wrap gap-2 print:hidden">
        <button
          type="button"
          onClick={onShare}
          className="inline-flex items-center gap-2 rounded-lg border border-pragma-light bg-white px-4 py-2 text-sm font-medium text-pragma-gray transition-colors hover:bg-pragma-light"
        >
          <Share2 size={16} />
          {copied ? 'Copiado!' : 'Compartilhar resultado'}
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2 rounded-lg border border-pragma-light bg-white px-4 py-2 text-sm font-medium text-pragma-gray transition-colors hover:bg-pragma-light"
        >
          <RotateCcw size={16} />
          Refazer avaliação
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg border border-pragma-light bg-white px-4 py-2 text-sm font-medium text-pragma-gray transition-colors hover:bg-pragma-light"
        >
          <Printer size={16} />
          Imprimir
        </button>
      </div>

      <div className="mt-6 rounded-lg border border-pragma-light bg-white p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-pragma-dark">Confiança da avaliação</span>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${
            result.confidence === 'Alta' ? 'bg-green-100 text-green-800'
            : result.confidence === 'Moderada' ? 'bg-yellow-100 text-yellow-800'
            : 'bg-orange-100 text-orange-800'
          }`}>{result.confidence}</span>
        </div>
        {result.unknownCount > 0 && (
          <p className="mt-1 text-xs text-pragma-gray">
            {result.unknownCount} {result.unknownCount === 1 ? 'resposta marcada como' : 'respostas marcadas como'} &ldquo;Não sei&rdquo;
          </p>
        )}
      </div>

      <section className="mt-8">
        <h3 className="text-lg font-semibold text-pragma-dark">Pontuação por dimensão</h3>
        <div className="mt-4 space-y-4">
          {result.scoreByCategory.map((cat) => (
            <CategoryBar key={cat.category} {...cat} />
          ))}
        </div>
      </section>

      {result.topPriorities.length > 0 && (
        <section className="mt-8">
          <h3 className="text-lg font-semibold text-pragma-dark">Suas principais prioridades</h3>
          <p className="mt-1 text-sm text-pragma-gray">
            Categorias com maior percentual de fatores identificados:
          </p>
          <ol className="mt-3 list-inside space-y-2">
            {result.topPriorities.map((cat, i) => (
              <li key={cat.category} className="flex gap-2 text-sm text-pragma-gray">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-pragma-light text-xs font-medium text-pragma-primary">
                  {i + 1}
                </span>
                <span className="mt-0.5">{cat.label} ({cat.percentage}%)</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {result.alerts.length > 0 && (
        <section className="mt-8">
          <h3 className="text-lg font-semibold text-pragma-dark">Alertas identificados</h3>
          <div className="mt-3 space-y-3">
            {result.alerts.map((alert) => (
              <div key={alert.id} className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle size={18} className="mt-0.5 flex-shrink-0 text-yellow-700" />
                  <div>
                    <p className="text-sm font-medium text-yellow-800">{alert.title}</p>
                    <p className="mt-0.5 text-sm text-yellow-700">{alert.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {result.recommendations.length > 0 && (
        <section className="mt-8">
          <h3 className="text-lg font-semibold text-pragma-dark">Plano de ação recomendado</h3>
          <div className="mt-3 space-y-3">
            {result.recommendations.map((rec) => (
              <div key={rec.id} className="rounded-lg border border-pragma-light bg-white p-4">
                <p className="text-sm font-medium text-pragma-dark">{rec.title}</p>
                <p className="mt-1 text-sm text-pragma-gray">{rec.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-8">
        <button
          type="button"
          onClick={onToggleCalculation}
          className="flex w-full items-center justify-between rounded-lg border border-pragma-light bg-white p-4 text-left transition-colors hover:bg-pragma-offwhite"
        >
          <span className="text-sm font-medium text-pragma-dark">Como calculamos este resultado?</span>
          {showCalculation ? <ChevronUp size={18} className="text-pragma-gray" /> : <ChevronDown size={18} className="text-pragma-gray" />}
        </button>
        {showCalculation && (
          <div className="mt-2 rounded-lg border border-pragma-light bg-pragma-offwhite p-4 text-sm text-pragma-gray">
            <p>O IRE soma os pontos associados aos fatores informados durante a avaliação.</p>
            <p className="mt-2">As cinco dimensões são:</p>
            <ul className="mt-1 list-inside list-disc space-y-0.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>{cat.label}</li>
              ))}
            </ul>
            <p className="mt-2">A pontuação máxima é 100.</p>
            <Link href="/metodologia/ire" className="mt-2 inline-flex items-center gap-1 text-pragma-primary hover:text-pragma-dark">
              Ver metodologia completa <ExternalLink size={14} />
            </Link>
          </div>
        )}
      </section>

      <div className="mt-8 rounded-lg border border-pragma-light bg-pragma-offwhite p-4">
        <p className="text-xs text-pragma-gray">
          O IRE é uma ferramenta educativa de triagem ambiental. O resultado não representa uma probabilidade estatística de ocorrência, não confirma infestação e não substitui inspeção técnica, ações das autoridades de saúde ou atendimento médico.
        </p>
      </div>

      <div className="mt-6 space-y-3 print:hidden">
        {result.recommendations.length > 0 && (
          <Link
            href="/guias/escorpioes"
            className="block rounded-lg border border-pragma-primary bg-pragma-primary p-4 text-center text-sm font-semibold text-white transition-colors hover:bg-pragma-dark"
          >
            Ver guia completo sobre escorpiões
          </Link>
        )}
      </div>
    </div>
  )
}
