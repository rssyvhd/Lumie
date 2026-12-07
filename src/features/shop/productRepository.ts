import { categories, products } from '@/data/products'
import type { Category, Product, SortKey } from '@/types'

export interface ProductQuery {
  search?: string
  category?: string | null
  sort?: SortKey
  page?: number
  perPage?: number
}

export interface ProductPage {
  items: Product[]
  total: number
  page: number
  perPage: number
  hasMore: boolean
}

const normalise = (value: string) => value.replace(/\u200c/g, ' ').toLowerCase().trim()

function sortProducts(items: Product[], sort: SortKey = 'featured'): Product[] {
  const list = [...items]
  switch (sort) {
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price)
    case 'newest':
      return list.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.popularity - a.popularity)
    case 'popular':
      return list.sort((a, b) => b.popularity - a.popularity)
    case 'featured':
    default:
      return list.sort((a, b) => b.popularity - a.popularity)
  }
}

/**
 * Data access boundary for the shop.
 *
 * Everything is async on purpose: replacing the body of these functions with
 * `supabase.from('products').select(...)` is the only change needed once the
 * catalogue tables exist. Components never import the seed data directly.
 */
export async function fetchProducts(query: ProductQuery = {}): Promise<ProductPage> {
  const { search = '', category = null, sort = 'featured', page = 1, perPage = 9 } = query

  const term = normalise(search)
  let items = products.filter((product) => {
    const matchesCategory = !category || product.category === category
    if (!matchesCategory) return false
    if (!term) return true
    const haystack = normalise(
      [product.name, product.tagline, product.description, product.notes.top, product.notes.heart, product.notes.base].join(' '),
    )
    return haystack.includes(term)
  })

  items = sortProducts(items, sort)

  const total = items.length
  const start = (page - 1) * perPage
  const slice = items.slice(start, start + perPage)

  return { items: slice, total, page, perPage, hasMore: start + slice.length < total }
}

export async function fetchProductById(id: string): Promise<Product | null> {
  return products.find((product) => product.id === id) ?? null
}

export async function fetchRelatedProducts(product: Product, limit = 3): Promise<Product[]> {
  const sameCategory = products.filter((item) => item.id !== product.id && item.category === product.category)
  const others = products.filter((item) => item.id !== product.id && item.category !== product.category)
  return [...sameCategory, ...others].slice(0, limit)
}

export async function fetchBestSellers(limit = 4): Promise<Product[]> {
  return sortProducts(products, 'popular').slice(0, limit)
}

export async function fetchCategories(): Promise<(Category & { count: number })[]> {
  return categories.map((category) => ({
    ...category,
    count: products.filter((product) => product.category === category.slug).length,
  }))
}

export async function fetchCategoryBySlug(slug: string): Promise<Category | null> {
  return categories.find((category) => category.slug === slug) ?? null
}

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'پیشنهاد لومیه' },
  { value: 'popular', label: 'محبوب‌ترین' },
  { value: 'newest', label: 'جدیدترین' },
  { value: 'price-asc', label: 'ارزان‌ترین' },
  { value: 'price-desc', label: 'گران‌ترین' },
]
