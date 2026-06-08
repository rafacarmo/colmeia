'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Logo from '@/components/ui/Logo'
import { NAV_LINKS } from '@/components/layout/Header'

export default function MobileNav({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div
      className={`fixed inset-0 z-[60] lg:hidden ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <nav
        aria-label="Menu mobile"
        className={`absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-paper p-6 shadow-float transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-paper-2"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mt-10 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="rounded-2xl px-4 py-3.5 font-display text-2xl font-800 tracking-tight transition-colors hover:bg-paper-2"
              style={{ fontWeight: 800 }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-8">
          <Link href="/carrinho" onClick={onClose} className="btn btn--solid w-full">
            Ver carrinho
          </Link>
          <p className="text-center text-xs text-ink-soft">
            5% OFF no Pix · Frete grátis acima de R$199
          </p>
        </div>
      </nav>
    </div>
  )
}
