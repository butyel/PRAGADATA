'use client'

import { useState, type FormEvent } from 'react'
import { Mail, CheckCircle } from 'lucide-react'

export default function NewsletterBox() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const email = new FormData(form).get('email') as string
    if (!email) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="rounded-lg bg-pragma-dark p-8 sm:p-10">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-pragma-primary/30">
            <CheckCircle size={24} className="text-pragma-accent" />
          </div>
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            Inscrição confirmada!
          </h2>
          <p className="mt-2 max-w-md text-sm text-pragma-light">
            Agora você receberá novos guias, pesquisas e alertas sobre pragas urbanas.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="rounded-lg bg-pragma-dark p-8 sm:p-10">
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-pragma-primary/30">
          <Mail size={24} className="text-pragma-accent" />
        </div>
        <h2 className="text-xl font-bold text-white sm:text-2xl">
          Receba nossos conteúdos
        </h2>
        <p className="mt-2 max-w-md text-sm text-pragma-light">
          Novos guias, pesquisas e alertas sobre pragas urbanas diretamente no seu e-mail.
        </p>
        <form
          className="mt-6 flex w-full max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={handleSubmit}
          noValidate
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Seu melhor e-mail
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            required
            placeholder="Seu melhor e-mail"
            className="flex-1 rounded-lg border border-pragma-light/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-pragma-light/60 focus:outline-none focus:ring-2 focus:ring-pragma-accent"
          />
          <button
            type="submit"
            className="rounded-lg bg-pragma-accent px-5 py-2.5 text-sm font-semibold text-pragma-dark transition-colors hover:bg-pragma-accent/90"
          >
            Inscrever
          </button>
        </form>
      </div>
    </section>
  )
}
