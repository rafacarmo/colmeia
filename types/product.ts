export type ProductCategory = 'clothing' | 'smoking' | 'tenis'

export interface ProductColor {
  label: string
  value: string // oklch / css color
}

export interface Product {
  id: string
  slug: string
  name: string
  category: ProductCategory
  price: number
  price_pix?: number
  price_was?: number
  tag?: string
  images: string[]
  colors?: ProductColor[]
  in_stock: boolean
}
