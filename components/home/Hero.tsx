import Button from '@/components/ui/Button'
import HexImage from '@/components/ui/HexImage'

const STATS = [
  { value: '+12k', label: 'pedidos entregues' },
  { value: '4.9★', label: 'avaliação média' },
  { value: '100%', label: 'nacional' },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="shell grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div className="animate-fade-up">
          <p className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-honey" />
            Streetwear · Tênis Hemp · Smoking Shop
          </p>

          <h1 className="mt-5 font-display text-5xl font-900 leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl" style={{ fontWeight: 900 }}>
            Feito na colmeia.
            <br />
            <span className="text-honey-deep">Vivido na rua.</span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            Peças autorais, tênis de cânhamo e o melhor da smoking shop nacional.
            Curadoria de quem vive a cultura — entregue em todo o Brasil.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/produtos" variant="solid">
              Comprar agora
            </Button>
            <Button href="/produtos?cat=tenis" variant="ghost">
              Ver Tênis Hemp
            </Button>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl font-800 tracking-tight" style={{ fontWeight: 800 }}>
                  {stat.value}
                </dt>
                <dd className="text-xs uppercase tracking-wider text-ink-soft">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative animate-fade-in">
          <HexImage
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80"
            alt="Modelo vestindo a coleção Colmeia"
            priority
            className="mx-auto w-full max-w-md"
          />

          <span className="absolute left-2 top-4 rotate-[-6deg] rounded-full bg-honey px-4 py-2 text-sm font-bold text-ink shadow-float">
            NOVO HEMP 2026
          </span>

          <div className="absolute -bottom-2 right-2 rotate-[4deg] rounded-2xl bg-paper px-5 py-3 shadow-float">
            <p className="text-[11px] uppercase tracking-wider text-ink-soft">A partir de</p>
            <p className="font-display text-2xl font-900 leading-none" style={{ fontWeight: 900 }}>
              R$ 139
            </p>
            <p className="text-xs font-medium text-hemp">5% OFF no Pix</p>
          </div>
        </div>
      </div>
    </section>
  )
}
