const BENEFITS = [
  {
    title: 'Frete grátis',
    copy: 'Em pedidos acima de R$199 para todo o Brasil.',
    icon: (
      <path d="M3 7h11v8H3V7Zm11 3h4l3 3v2h-7v-5ZM7 18a1.6 1.6 0 1 0 0-3.2A1.6 1.6 0 0 0 7 18Zm10 0a1.6 1.6 0 1 0 0-3.2A1.6 1.6 0 0 0 17 18Z" />
    ),
  },
  {
    title: '5% OFF no Pix',
    copy: 'Desconto automático no checkout via Pix.',
    icon: (
      <path d="M12 3l3.5 3.5L12 10 8.5 6.5 12 3Zm0 11l3.5 3.5L12 21l-3.5-3.5L12 14Zm5-5l3.5 3.5L17 16l-3.5-3.5L17 9ZM7 9l3.5 3.5L7 16l-3.5-3.5L7 9Z" />
    ),
  },
  {
    title: 'Compra segura',
    copy: 'Pagamento criptografado e dados protegidos.',
    icon: (
      <path d="M12 3l7 3v5c0 4.4-3 8.2-7 9.5C8 19.2 5 15.4 5 11V6l7-3Zm-1 12l5-5-1.4-1.4L11 12.2 9.4 10.6 8 12l3 3Z" />
    ),
  },
  {
    title: 'Suporte WhatsApp',
    copy: 'Atendimento humano de seg. a sáb.',
    icon: (
      <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Zm0 2a7 7 0 1 1-3.6 13l-.3-.2-2.4.6.7-2.3-.2-.3A7 7 0 0 1 12 5Z" />
    ),
  },
]

export default function BenefitsBar() {
  return (
    <section className="bg-paper-2">
      <div className="shell grid grid-cols-2 gap-6 py-14 lg:grid-cols-4">
        {BENEFITS.map((b) => (
          <div key={b.title} className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink text-honey">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {b.icon}
              </svg>
            </span>
            <div>
              <h3 className="font-display text-base font-700 tracking-tight" style={{ fontWeight: 700 }}>
                {b.title}
              </h3>
              <p className="mt-1 text-sm leading-snug text-ink-soft">{b.copy}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
