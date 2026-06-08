import HexImage from '@/components/ui/HexImage'

export default function StorySection() {
  return (
    <section id="sobre" className="scroll-mt-24">
      <div className="shell grid items-center gap-12 py-20 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <HexImage
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=700&q=80"
            alt="Atelier da Colmeia"
            className="translate-y-6"
            sizes="(max-width: 1024px) 45vw, 22vw"
          />
          <HexImage
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=700&q=80"
            alt="Peças da coleção Colmeia"
            sizes="(max-width: 1024px) 45vw, 22vw"
          />
        </div>

        <div>
          <p className="eyebrow">Nossa história</p>
          <h2 className="mt-3 font-display text-4xl font-900 leading-tight tracking-tight sm:text-5xl" style={{ fontWeight: 900 }}>
            Uma colmeia de gente que faz acontecer
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Nascemos da rua e para a rua. Cada peça da Colmeia é pensada como uma
            célula de um todo maior — design autoral, materiais nacionais e o
            respeito por quem produz.
          </p>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Do streetwear ao Tênis Hemp, passando pela curadoria da nossa smoking
            shop, tudo carrega a mesma assinatura: feito com cuidado, vivido sem
            filtro.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
            {[
              { value: '2019', label: 'fundada em' },
              { value: '+50', label: 'parceiros locais' },
              { value: '27', label: 'estados atendidos' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-800 tracking-tight" style={{ fontWeight: 800 }}>
                  {s.value}
                </p>
                <p className="text-xs uppercase tracking-wider text-ink-soft">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
