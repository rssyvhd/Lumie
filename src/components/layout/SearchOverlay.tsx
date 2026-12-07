import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpLeft, Search, X } from 'lucide-react'
import { fetchProducts } from '@/features/shop/productRepository'
import { formatToman } from '@/lib/utils'
import type { Product } from '@/types'

interface SearchOverlayProps {
  open: boolean
  onClose: () => void
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [term, setTerm] = useState('')
  const [results, setResults] = useState<Product[]>([])
  const inputRef = useRef<HTMLInputElement | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    if (term.trim().length < 2) {
      setResults([])
      return
    }
    let active = true
    const timer = window.setTimeout(() => {
      fetchProducts({ search: term, perPage: 4 }).then((page) => {
        if (active) setResults(page.items)
      })
    }, 180)
    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [term, open])

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const query = term.trim()
    onClose()
    navigate(query ? `/shop?q=${encodeURIComponent(query)}` : '/shop')
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-24 sm:pt-28" role="dialog" aria-modal="true" aria-label="جستجوی محصولات">
      <button type="button" aria-label="بستن جستجو" onClick={onClose} className="absolute inset-0 cursor-default bg-brown/45 backdrop-blur-sm animate-fade-in" />

      <div className="relative w-full max-w-2xl animate-fade-up rounded-3xl border border-gold/25 bg-porcelain p-6 shadow-glow-lg sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-brown/70">جستجو در مجموعه لومیه</p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-brown/60 transition-colors hover:bg-brown/5 hover:text-brown"
            aria-label="بستن"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <form onSubmit={submit} className="mt-4">
          <div className="flex items-center gap-3 rounded-2xl border border-brown/15 bg-cream/60 px-4 focus-within:border-gold">
            <Search className="h-4 w-4 shrink-0 text-brown/40" strokeWidth={1.6} />
            <input
              ref={inputRef}
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="نام شمع، رایحه یا دسته‌بندی…"
              className="w-full bg-transparent py-3.5 text-sm text-brown placeholder:text-brown/40 focus:outline-none"
              aria-label="عبارت جستجو"
            />
            <button type="submit" className="shrink-0 rounded-full bg-brown px-4 py-1.5 text-xs text-cream transition-colors hover:bg-brown-soft">
              جستجو
            </button>
          </div>
        </form>

        {results.length > 0 ? (
          <ul className="mt-5 divide-y divide-brown/8">
            {results.map((product) => (
              <li key={product.id}>
                <Link
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="flex items-center gap-4 py-3 transition-colors hover:text-gold-deep"
                >
                  <img src={product.images[0]} alt="" className="h-14 w-14 rounded-xl object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-brown">{product.name}</span>
                    <span className="mt-0.5 block truncate text-xs text-brown/55">{product.tagline}</span>
                  </span>
                  <span className="shrink-0 text-xs text-brown/70">{formatToman(product.price)}</span>
                  <ArrowUpLeft className="h-4 w-4 shrink-0 text-brown/30" strokeWidth={1.6} />
                </Link>
              </li>
            ))}
          </ul>
        ) : term.trim().length >= 2 ? (
          <p className="mt-5 rounded-2xl bg-cream/70 px-4 py-4 text-center text-xs text-brown/55">
            نتیجه‌ای برای «{term}» پیدا نشد. عبارت دیگری را امتحان کنید.
          </p>
        ) : (
          <p className="mt-5 text-center text-xs text-brown/45">
            حداقل دو حرف بنویسید تا پیشنهادها نمایش داده شود.
          </p>
        )}
      </div>
    </div>
  )
}
