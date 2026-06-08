import Link from 'next/link'
import ProductCard from '@/components/product/ProductCard'
import { sampleProducts } from '@/lib/sample-products'

export default function ProductGrid() {
  return (
    <section id="clothing" className="scroll-mt-24">
      <div className="shell py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Destaques</p>
            <h2 className="mt-2 font-display text-4xl font-900 tracking-tight sm:text-5xl" style={{ fontWeight: 900 }}>
              Mais desejados
            </h2>
          </div>
          <Link
            href="/produtos"
            className="text-sm font-semibold text-ink-soft underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            Ver tudo →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {sampleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
