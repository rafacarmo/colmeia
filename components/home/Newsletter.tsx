'use client'

import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    // TODO: integrar com POST /api/newsletter (Supabase) em etapa futura.
    if (!email) return
    setDone(true)
  }

  return (
    <section className="bg-honey text-ink">
      <div className="shell grid items-center gap-8 py-20 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-honey-deep">
            Entre na colmeia
          </p>
          <h2 className="mt-3 font-display text-4xl font-900 leading-tight tracking-tight sm:text-5xl" style={{ fontWeight: 900 }}>
            Drops, descontos e novidades
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/80">
            Assine e receba 10% OFF na primeira compra, além de acesso antecipado
            aos lançamentos.
          </p>
        </div>

        <div className="lg:justify-self-end lg:w-full lg:max-w-md">
          {done ? (
            <div className="rounded-3xl bg-paper p-8 text-center">
              <p className="font-display text-2xl font-800 tracking-tight" style={{ fontWeight: 800 }}>
                Tudo certo! 🐝
              </p>
              <p className="mt-2 text-ink-soft">
                Fique de olho no e-mail — seu cupom está a caminho.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Seu melhor e-mail
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full rounded-full border border-ink/15 bg-paper px-5 py-3.5 text-ink placeholder:text-ink-soft/70 focus:border-ink focus:outline-none"
              />
              <button type="submit" className="btn btn--solid shrink-0">
                Quero meu cupom
              </button>
            </form>
          )}
          <p className="mt-3 text-xs text-ink/60">
            Sem spam. Cancele quando quiser.
          </p>
        </div>
      </div>
    </section>
  )
}
