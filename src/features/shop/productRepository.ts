import { categories, products } from '@/data/products'
import { supabase } from '@/lib/supabase'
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
 * Overlay the trusted price and stock from the `products` table.
 *
 * The catalogue file owns copy and imagery; money and availability always come
 * from the database, so a price edited in Supabase is what the shop shows and
 * what `place_order()` charges. Without a configured project (or before the
 * commerce migration runs) the seed values are used as-is.
 */
async function withTrustedCommerce(items: Product[]): Promise<Product[]> {
  if (!supabase || items.length === 0) return items

  const { data, error } = await supabase
    .from('products')
    .select('id, price, stock_quantity')
    .in('id', items.map((item) => item.id))

  if (error || !data) return items

  const rows = new Map(data.map((row) => [String(row.id), row]))
  return items.map((product) => {
    const row = rows.get(product.id)
    if (!row) return product
    return {
      ...product,
      price: row.price,
      stock: row.stock_quantity,
      inStock: row.stock_quantity > 0,
    }
  })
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

  return {
    items: await withTrustedCommerce(slice),
    total,
    page,
    perPage,
    hasMore: start + slice.length < total,
  }
}

export async function fetchProductById(id: string): Promise<Product | null> {
  const found = products.find((product) => product.id === id) ?? null
  if (!found) return null
  const [trusted] = await withTrustedCommerce([found])
  return trusted
}

export async function fetchRelatedProducts(product: Product, limit = 3): Promise<Product[]> {
  const sameCategory = products.filter((item) => item.id !== product.id && item.category === product.category)
  const others = products.filter((item) => item.id !== product.id && item.category !== product.category)
  return withTrustedCommerce([...sameCategory, ...others].slice(0, limit))
}

export async function fetchBestSellers(limit = 4): Promise<Product[]> {
  return withTrustedCommerce(sortProducts(products, 'popular').slice(0, limit))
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
