import Image from 'next/image'

const SHOTS = [
  'photo-1521572163474-6864f9cf17ab',
  'photo-1483985988355-763728e1935b',
  'photo-1542291026-7eec264c27ff',
  'photo-1490481651871-ab68de25d43d',
  'photo-1441986300917-64674bd600d8',
  'photo-1523381210434-271e8be1f52b',
]

export default function InstagramStrip() {
  return (
    <section className="shell py-20">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Comunidade</p>
          <h2 className="mt-2 font-display text-4xl font-900 tracking-tight sm:text-5xl" style={{ fontWeight: 900 }}>
            @colmeiabr
          </h2>
        </div>
        <a
          href="https://instagram.com/colmeiabr"
          className="text-sm font-semibold text-ink-soft underline-offset-4 transition-colors hover:text-ink hover:underline"
        >
          Seguir →
        </a>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-3 md:grid-cols-6">
        {SHOTS.map((id, i) => (
          <a
            key={id}
            href="https://instagram.com/colmeiabr"
            aria-label={`Post ${i + 1} no Instagram da Colmeia`}
            className="group relative aspect-square overflow-hidden rounded-2xl bg-paper-2"
          >
            <Image
              src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&q=80`}
              alt=""
              fill
              sizes="(max-width: 768px) 33vw, 16vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <span className="absolute inset-0 grid place-items-center bg-ink/0 text-paper opacity-0 transition-all duration-300 group-hover:bg-ink/40 group-hover:opacity-100">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
              </svg>
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
