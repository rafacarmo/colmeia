import type { ProductColor } from '@/types/product'

export default function ColorSwatch({
  colors,
  className = '',
}: {
  colors: ProductColor[]
  className?: string
}) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {colors.map((c) => (
        <span
          key={c.label}
          title={c.label}
          aria-label={c.label}
          className="h-4 w-4 rounded-full ring-1 ring-inset ring-ink/15"
          style={{ backgroundColor: c.value }}
        />
      ))}
    </div>
  )
}
