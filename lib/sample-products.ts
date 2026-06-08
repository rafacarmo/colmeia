import type { Product } from '@/types/product'

// Dados de exemplo apenas para fidelidade visual.
// Serão substituídos pela consulta ao Supabase em etapa futura.
export const sampleProducts: Product[] = [
  {
    id: '1',
    slug: 'moletom-hive-oversized',
    name: 'Moletom Hive Oversized',
    category: 'clothing',
    price: 289,
    price_pix: 274.55,
    price_was: 379,
    tag: '-23%',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { label: 'Mel', value: 'oklch(0.8 0.135 78)' },
      { label: 'Tinta', value: 'oklch(0.205 0.012 110)' },
    ],
    in_stock: true,
  },
  {
    id: '2',
    slug: 'camiseta-favo-heavy',
    name: 'Camiseta Favo Heavy',
    category: 'clothing',
    price: 139,
    price_pix: 132.05,
    tag: 'Herói',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { label: 'Areia', value: 'oklch(0.945 0.015 92)' },
      { label: 'Tinta', value: 'oklch(0.205 0.012 110)' },
    ],
    in_stock: true,
  },
  {
    id: '3',
    slug: 'tenis-hemp-low',
    name: 'Tênis Hemp Low',
    category: 'tenis',
    price: 459,
    price_pix: 436.05,
    tag: 'NOVO',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { label: 'Cânhamo', value: 'oklch(0.6 0.075 142)' },
      { label: 'Mel', value: 'oklch(0.8 0.135 78)' },
      { label: 'Tinta', value: 'oklch(0.205 0.012 110)' },
    ],
    in_stock: true,
  },
  {
    id: '4',
    slug: 'pote-uv-stash',
    name: 'Pote UV Stash 100ml',
    category: 'smoking',
    price: 79,
    price_pix: 75.05,
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [{ label: 'Âmbar', value: 'oklch(0.7 0.145 64)' }],
    in_stock: true,
  },
]
