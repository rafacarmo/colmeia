import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/types/product'
import ColorSwatch from '@/components/product/ColorSwatch'
import FavoriteButton from '@/components/product/FavoriteButton'

const CATEGORY_LABEL: Record<Product['category'], string> = {
  clothing: 'Clothing',
  smoking: 'Smoking Shop',
  tenis: 'Tênis Hemp',
}

function brl(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function ProductCard({ product }: { product: Product }) {
  const { slug, name, category, price, price_was, price_pix, tag, images, colors } = product

  return (
    <article className="group relative flex flex-col">
      <Link
        href={`/produtos/${slug}`}
        className="relative block overflow-hidden rounded-3xl bg-paper-2 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-card-hover"
      >
        <div className="relative aspect-[4/5]">
          <Image
            src={images[0]}
            alt={name}
            fill
            sizes="(max-width: 680px) 50vw, (max-width: 980px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {tag && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-paper">
            {tag}
          </span>
        )}

        <div className="absolute right-3 top-3">
          <FavoriteButton name={name} />
        </div>
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
            {CATEGORY_LABEL[category]}
          </p>
          {colors && colors.length > 0 && <ColorSwatch colors={colors} />}
        </div>

        <h3 className="mt-1.5 font-display text-lg font-700 leading-tight" style={{ fontWeight: 700 }}>
          <Link href={`/produtos/${slug}`} className="transition-colors hover:text-honey-deep">
            {name}
          </Link>
        </h3>

        <div className="mt-2 flex items-baseline gap-2">
          {price_was && (
            <span className="text-sm text-ink-soft line-through">{brl(price_was)}</span>
          )}
          <span className="text-lg font-700 text-ink" style={{ fontWeight: 700 }}>
            {brl(price)}
          </span>
        </div>

        {price_pix && (
          <p className="mt-0.5 text-xs font-medium text-hemp">
            {brl(price_pix)} no Pix
          </p>
        )}
      </div>
    </article>
  )
}
