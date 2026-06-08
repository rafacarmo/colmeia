import Link from 'next/link'
import Image from 'next/image'

const COLLECTIONS = [
  {
    title: 'Colmeia Clothing',
    copy: 'Moletons, camisetas e peças oversized de algodão pesado.',
    href: '/produtos?cat=clothing',
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
    tint: 'from-ink/80',
  },
  {
    title: 'Smoking Shop',
    copy: 'Potes UV, piteiras de vidro e dichavadores selecionados.',
    href: '/produtos?cat=smoking',
    image:
      'https://images.unsplash.com/photo-1536679545597-c2e5e1946495?auto=format&fit=crop&w=1000&q=80',
    tint: 'from-hemp/85',
  },
]

export default function CollectionSplit() {
  return (
    <section className="shell grid gap-5 pb-20 md:grid-cols-2">
      {COLLECTIONS.map((c) => (
        <Link
          key={c.title}
          href={c.href}
          className="group relative flex min-h-[320px] items-end overflow-hidden rounded-3xl p-8 text-paper"
        >
          <Image
            src={c.image}
            alt={c.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${c.tint} via-ink/20 to-transparent`} />
          <div className="relative">
            <h3 className="font-display text-3xl font-900 tracking-tight" style={{ fontWeight: 900 }}>
              {c.title}
            </h3>
            <p className="mt-2 max-w-xs text-sm text-paper/80">{c.copy}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-honey">
              Explorar
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </div>
        </Link>
      ))}
    </section>
  )
}
