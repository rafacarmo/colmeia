'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'colmeia-age-confirmed'

export default function AgeGate() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const confirmed = sessionStorage.getItem(STORAGE_KEY)
    if (!confirmed) setOpen(true)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  function confirm() {
    sessionStorage.setItem(STORAGE_KEY, 'true')
    setOpen(false)
  }

  function leave() {
    window.location.href = 'https://www.google.com'
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      className="fixed inset-0 z-[100] grid place-items-center bg-ink/70 px-6 backdrop-blur-md animate-fade-in"
    >
      <div className="w-full max-w-md rounded-3xl border border-paper-2 bg-paper p-8 text-center shadow-float sm:p-10">
        <svg viewBox="0 0 100 100" className="mx-auto mb-6 h-14 w-14" aria-hidden="true">
          <polygon points="50,3 93,27 93,73 50,97 7,73 7,27" className="fill-ink" />
          <polygon points="50,20 76,35 76,65 50,80 24,65 24,35" className="fill-honey" />
        </svg>
        <p className="eyebrow justify-center">Verificação de idade</p>
        <h2 id="age-gate-title" className="mt-3 text-3xl font-900" style={{ fontWeight: 900 }}>
          Você tem 18 anos ou mais?
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          A Colmeia comercializa produtos para tabagismo (Smoking Shop) destinados
          exclusivamente a maiores de 18 anos. Confirme sua idade para continuar.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button onClick={confirm} className="btn btn--honey w-full sm:w-auto">
            Sim, tenho 18+
          </button>
          <button onClick={leave} className="btn btn--ghost w-full sm:w-auto">
            Sair
          </button>
        </div>
        <p className="mt-6 text-xs text-ink-soft">Venda proibida para menores de 18 anos.</p>
      </div>
    </div>
  )
}
