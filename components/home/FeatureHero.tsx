import Image from 'next/image'
import Button from '@/components/ui/Button'

const SWATCHES = [
  { label: 'Cânhamo natural', value: 'oklch(0.6 0.075 142)' },
  { label: 'Mel', value: 'oklch(0.8 0.135 78)' },
  { label: 'Tinta', value: 'oklch(0.205 0.012 110)' },
]

export default function FeatureHero() {
  return (
    <section id="tenis" className="scroll-mt-24 bg-ink text-paper">
      <div className="shell grid items-center gap-12 py-20 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-honey">
            <span className="h-1.5 w-1.5 rounded-full bg-honey" />
            Edição Hemp 2026
          </p>
          <h2 className="mt-5 font-display text-4xl font-900 leading-[0.95] tracking-tight sm:text-5xl" style={{ fontWeight: 900 }}>
            Tênis Hemp.
            <br />
            <span className="text-honey">Leve como a rua.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-paper/70">
            Cabedal de cânhamo brasileiro, solado emborrachado e construção
            respirável. Conforto que dura o dia todo, com pegada sustentável.
          </p>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-wider text-paper/50">Cores</p>
            <div className="mt-3 flex items-center gap-3">
              {SWATCHES.map((s) => (
                <span
                  key={s.label}
                  title={s.label}
                  aria-label={s.label}
                  className="h-8 w-8 rounded-full ring-2 ring-inset ring-paper/20"
                  style={{ backgroundColor: s.value }}
                />
              ))}
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/produtos/tenis-hemp-low" variant="honey">
              Comprar — R$ 459
            </Button>
            <Button href="/produtos?cat=tenis" variant="ghost" className="border-paper text-paper hover:bg-paper hover:text-ink">
              Ver coleção
            </Button>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl bg-ink-soft/30">
          <Image
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80"
            alt="Tênis Hemp da Colmeia"
            fill
            sizes="(max-width: 1024px) 90vw, 45vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
