import { Link } from 'react-router-dom'
import { ArrowUpLeft, Plus } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Price } from '@/components/ui/Price'
import { useCart } from '@/features/cart/CartProvider'
import { cn, discountPercent, formatNumber } from '@/lib/utils'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
  className?: string
  priority?: boolean
}

export function ProductCard({ product, className, priority }: ProductCardProps) {
  const { addItem } = useCart()
  const off = discountPercent(product.price, product.compareAtPrice)
  const href = `/product/${product.id}`

  return (
    <article className={cn('group relative flex flex-col', className)}>
      <div className="relative overflow-hidden rounded-[1.4rem] bg-brown/[0.06]">
        <Link
          to={href}
          className="block focus-visible:outline-offset-4"
          aria-label={`مشاهده جزئیات ${product.name}`}
        >
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
            />
          </div>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brown/55 via-brown/5 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        </Link>

        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          {product.badge ? <Badge tone="cream">{product.badge}</Badge> : <span />}
          {off ? (
            <span className="rounded-full bg-ember px-2.5 py-1 text-[0.7rem] font-medium text-porcelain">
              {formatNumber(off)}٪
            </span>
          ) : null}
        </div>

        {!product.inStock ? (
          <div className="absolute inset-0 flex items-center justify-center bg-cream/72 backdrop-blur-[2px]">
            <span className="rounded-full border border-brown/20 bg-porcelain/90 px-4 py-1.5 text-xs font-medium text-brown/70">
              فعلاً ناموجود
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => addItem(product.id)}
            className="absolute bottom-4 end-4 inline-flex items-center gap-2 rounded-full bg-porcelain/95 px-4 py-2 text-xs font-medium text-brown shadow-[0_16px_40px_-20px_rgba(56,41,31,0.8)] transition-all duration-500 hover:bg-porcelain focus-visible:opacity-100 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
            افزودن به سبد
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-[0.98rem] font-semibold text-brown">
              <Link to={href} className="link-underline">
                {product.name}
              </Link>
            </h3>
            <p className="mt-1.5 truncate text-xs text-brown/55">{product.tagline}</p>
          </div>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <Price price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
          <Link
            to={href}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brown/15 text-brown/70 transition-all duration-500 hover:border-gold hover:bg-porcelain hover:text-brown"
            aria-label={`جزئیات ${product.name}`}
          >
            <ArrowUpLeft className="h-4 w-4" strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </article>
  )
}
