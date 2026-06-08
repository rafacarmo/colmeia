import Link from 'next/link'

export default function Logo({
  className = '',
  invert = false,
}: {
  className?: string
  invert?: boolean
}) {
  return (
    <Link
      href="/"
      aria-label="Colmeia — página inicial"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative grid h-9 w-9 place-items-center">
        <svg viewBox="0 0 100 100" className="h-9 w-9" aria-hidden="true">
          <polygon
            points="50,3 93,27 93,73 50,97 7,73 7,27"
            className={invert ? 'fill-paper' : 'fill-ink'}
          />
          <polygon
            points="50,20 76,35 76,65 50,80 24,65 24,35"
            className="fill-honey"
          />
          <polygon
            points="50,34 64,42 64,58 50,66 36,58 36,42"
            className={invert ? 'fill-paper' : 'fill-ink'}
          />
        </svg>
      </span>
      <span
        className={`font-display text-xl font-900 leading-none tracking-tight ${
          invert ? 'text-paper' : 'text-ink'
        }`}
        style={{ fontWeight: 900 }}
      >
        colmeia
      </span>
    </Link>
  )
}
