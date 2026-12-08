export type ProductCategory = 'scented' | 'handmade' | 'decorative' | 'gift'

export interface ScentNotes {
  top: string
  heart: string
  base: string
}

export interface Product {
  /** Stable slug used in URLs and as the primary key for the Supabase `products` table. */
  id: string
  name: string
  tagline: string
  description: string
  price: number
  compareAtPrice?: number
  category: ProductCategory
  images: string[]
  notes: ScentNotes
  burnTime: number
  weight: number
  wax: string
  wick: string
  /** Editorial ordering used by the "most popular" sort until real analytics exist. */
  popularity: number
  isNew?: boolean
  badge?: string
  inStock: boolean
}

export interface Category {
  slug: ProductCategory
  title: string
  subtitle: string
  description: string
  image: string
}

export interface CartLine {
  productId: string
  quantity: number
}

export interface Profile {
  id: string
  full_name: string | null
  email: string | null
  role: 'customer' | 'admin'
  avatar_url?: string | null
  created_at?: string
  updated_at?: string
}

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'popular'
