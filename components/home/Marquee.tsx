const ITEMS = [
  'Tênis Hemp',
  'Colmeia Clothing',
  'Smoking Shop',
  'Potes UV',
  'Piteiras de Vidro',
  'Dichavadores',
]

export default function Marquee() {
  // Conteúdo duplicado para loop contínuo com translateX(-50%).
  const sequence = [...ITEMS, ...ITEMS]

  return (
    <div className="overflow-hidden border-y border-ink/10 bg-ink py-4 text-paper">
      <div className="marquee-track flex shrink-0 items-center gap-6 pr-6">
        {sequence.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-6">
            <span className="font-display text-xl font-800 uppercase tracking-tight sm:text-2xl" style={{ fontWeight: 800 }}>
              {item}
            </span>
            <span className="text-honey" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
