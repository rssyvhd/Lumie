import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProductCard } from '@/features/shop/ProductCard'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'
import { SORT_OPTIONS, fetchCategories, fetchProducts } from '@/features/shop/productRepository'
import { cn, toPersianDigits } from '@/lib/utils'
import type { Category, Product, SortKey } from '@/types'

const PER_PAGE = 6
const SORT_VALUES: SortKey[] = ['featured', 'popular', 'newest', 'price-asc', 'price-desc']

type CategoryWithCount = Category & { count: number }

export default function ShopPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const category = params.get('category')
  const sortParam = params.get('sort') as SortKey | null
  const sort: SortKey = sortParam && SORT_VALUES.includes(sortParam) ? sortParam : 'featured'

  const [term, setTerm] = useState(q)
  const [items, setItems] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState<CategoryWithCount[]>([])

  useEffect(() => {
    fetchCategories().then(setCategories)
  }, [])

  useEffect(() => {
    setTerm(q)
  }, [q])

  // Debounced search field -> URL state
  useEffect(() => {
    if (term === q) return
    const timer = window.setTimeout(() => {
      setParams(
        (current) => {
          const next = new URLSearchParams(current)
          if (term.trim()) next.set('q', term.trim())
          else next.delete('q')
          return next
        },
        { replace: true },
      )
    }, 320)
    return () => window.clearTimeout(timer)
  }, [term, q, setParams])

  useEffect(() => {
    setPage(1)
  }, [q, category, sort])

  useEffect(() => {
    let active = true
    setLoading(true)
    fetchProducts({ search: q, category, sort, page, perPage: PER_PAGE }).then((result) => {
      if (!active) return
      setItems((current) => (page === 1 ? result.items : [...current, ...result.items]))
      setTotal(result.total)
      setHasMore(result.hasMore)
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [q, category, sort, page])

  const activeCategory = useMemo(() => categories.find((item) => item.slug === category) ?? null, [categories, category])
  const hasFilters = Boolean(q || category || sort !== 'featured')

  const updateParam = (key: string, value: string | null) => {
    setParams((current) => {
      const next = new URLSearchParams(current)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    })
  }

  const resetFilters = () => {
    setTerm('')
    setParams(new URLSearchParams())
  }

  return (
    <>
      <PageHeader
        eyebrow="فروشگاه"
        title={activeCategory ? activeCategory.title : 'همه محصولات لومیه'}
        description={
          activeCategory
            ? activeCategory.description
            : 'مجموعه‌ای از شمع‌های معطر، دست‌ساز، دکوراتیو و ست‌های هدیه؛ همه با موم سویا و رایحه‌های طبیعی.'
        }
      />

      <div className="sticky top-[4.5rem] z-30 border-b border-gold/20 bg-cream/85 backdrop-blur-xl">
        <div className="shell py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-xs">
              <Search
                aria-hidden
                className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-brown/35 end-4"
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="جستجو در محصولات…"
                aria-label="جستجوی محصولات"
                className="w-full rounded-full border border-brown/15 bg-porcelain py-2.5 pe-11 ps-4 text-sm text-brown placeholder:text-brown/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40"
              />
              {term ? (
                <button
                  type="button"
                  onClick={() => setTerm('')}
                  aria-label="پاک کردن جستجو"
                  className="absolute top-1/2 -translate-y-1/2 rounded-full p-1 text-brown/40 hover:text-brown end-10"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.8} />
                </button>
              ) : null}
            </div>

            <div className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1">
              <button
                type="button"
                onClick={() => updateParam('category', null)}
                aria-pressed={!category}
                className={cn(
                  'shrink-0 rounded-full border px-4 py-2 text-[0.8rem] transition-colors duration-300',
                  !category
                    ? 'border-brown bg-brown text-cream'
                    : 'border-brown/15 text-brown/70 hover:border-gold hover:text-brown',
                )}
              >
                همه
              </button>
              {categories.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => updateParam('category', item.slug)}
                  aria-pressed={category === item.slug}
                  className={cn(
                    'shrink-0 rounded-full border px-4 py-2 text-[0.8rem] transition-colors duration-300',
                    category === item.slug
                      ? 'border-brown bg-brown text-cream'
                      : 'border-brown/15 text-brown/70 hover:border-gold hover:text-brown',
                  )}
                >
                  {item.title}
                  <span className="ms-1.5 text-[0.65rem] opacity-60">{toPersianDigits(item.count)}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 lg:justify-end">
              <div className="flex items-center gap-2 text-xs text-brown/50">
                <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.6} />
                <label htmlFor="shop-sort" className="whitespace-nowrap">
                  مرتب‌سازی
                </label>
              </div>
              <select
                id="shop-sort"
                value={sort}
                onChange={(event) => updateParam('sort', event.target.value === 'featured' ? null : event.target.value)}
                className="rounded-full border border-brown/15 bg-porcelain px-3 py-2 text-[0.8rem] text-brown focus:border-gold focus:outline-none"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {hasFilters ? (
            <div className="mt-3 flex items-center gap-3 text-[0.72rem] text-brown/50">
              <span>{toPersianDigits(total)} نتیجه</span>
              <span aria-hidden className="h-3 w-px bg-brown/15" />
              <button type="button" onClick={resetFilters} className="transition-colors hover:text-brown">
                پاک کردن فیلترها
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <section className="bg-cream py-12 sm:py-16">
        <div className="shell">
          {loading && page === 1 ? (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: PER_PAGE }).map((_, index) => (
                <div key={index} className="space-y-4">
                  <div className="aspect-[4/5] animate-pulse rounded-[1.4rem] bg-brown/[0.06]" />
                  <div className="h-3 w-2/3 animate-pulse rounded bg-brown/[0.08]" />
                  <div className="h-3 w-1/3 animate-pulse rounded bg-brown/[0.06]" />
                </div>
              ))}
            </div>
          ) : items.length === 0 ? (
            <EmptyState
              title="محصولی با این مشخصات پیدا نشد"
              description="عبارت جستجو یا دسته‌بندی را تغییر دهید تا گزینه‌های بیشتری ببینید."
              action={
                <Button variant="outline" size="sm" onClick={resetFilters}>
                  نمایش همه محصولات
                </Button>
              }
              className="mx-auto max-w-2xl"
            />
          ) : (
            <>
              <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((product, index) => (
                  <ProductCard key={product.id} product={product} priority={index < 3} />
                ))}
              </div>

              <div className="mt-14 flex flex-col items-center gap-4">
                <p className="text-xs text-brown/45">
                  نمایش {toPersianDigits(items.length)} از {toPersianDigits(total)} محصول
                </p>
                {hasMore ? (
                  <Button variant="outline" onClick={() => setPage((current) => current + 1)} disabled={loading}>
                    {loading ? 'در حال بارگذاری…' : 'نمایش محصولات بیشتر'}
                  </Button>
                ) : null}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
