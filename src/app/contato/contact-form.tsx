'use client'

import { useState, type FormEvent } from 'react'
import Container from '@/components/Container'
import Breadcrumbs from '@/components/Breadcrumbs'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = data.get('name') as string
    const email = data.get('email') as string
    const message = data.get('message') as string

    if (!name || !email || !message) {
      setError('Preencha todos os campos obrigatórios.')
      return
    }

    if (!email.includes('@') || !email.includes('.')) {
      setError('Informe um e-mail válido.')
      return
    }

    setError('')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <Container className="py-12 sm:py-16">
        <Breadcrumbs items={[{ label: 'Contato', href: '/contato' }]} />
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-2xl font-bold text-pragma-dark sm:text-3xl">Mensagem enviada</h1>
          <p className="mt-3 text-base text-pragma-gray">
            Recebemos sua mensagem. Responderemos em breve.
          </p>
        </div>
      </Container>
    )
  }

  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumbs items={[{ label: 'Contato', href: '/contato' }]} />
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-bold text-pragma-dark sm:text-3xl">Contato</h1>
        <p className="mt-3 text-base text-pragma-gray">
          Tem alguma dúvida, sugestão ou quer entrar em contato com a equipe?
          Preencha o formulário abaixo.
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-pragma-dark">
              Nome <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="mt-1 block w-full rounded-lg border border-pragma-light bg-white px-4 py-2.5 text-sm text-pragma-dark placeholder-pragma-gray/60 focus:outline-none focus:ring-2 focus:ring-pragma-primary"
              placeholder="Seu nome"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-pragma-dark">
              E-mail <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="mt-1 block w-full rounded-lg border border-pragma-light bg-white px-4 py-2.5 text-sm text-pragma-dark placeholder-pragma-gray/60 focus:outline-none focus:ring-2 focus:ring-pragma-primary"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-pragma-dark">
              Assunto
            </label>
            <select
              id="subject"
              name="subject"
              className="mt-1 block w-full rounded-lg border border-pragma-light bg-white px-4 py-2.5 text-sm text-pragma-dark focus:outline-none focus:ring-2 focus:ring-pragma-primary"
            >
              <option value="">Selecione um assunto</option>
              <option value="sugestao">Sugestão de conteúdo</option>
              <option value="correcao">Correção de informação</option>
              <option value="parceria">Proposta de parceria</option>
              <option value="imprensa">Imprensa</option>
              <option value="outro">Outro</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-pragma-dark">
              Mensagem <span className="text-red-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="mt-1 block w-full rounded-lg border border-pragma-light bg-white px-4 py-2.5 text-sm text-pragma-dark placeholder-pragma-gray/60 focus:outline-none focus:ring-2 focus:ring-pragma-primary"
              placeholder="Sua mensagem"
            />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-pragma-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pragma-dark"
          >
            Enviar mensagem
          </button>
        </form>
      </div>
    </Container>
  )
}
