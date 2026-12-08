import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpLeft, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '@/features/cart/CartProvider'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'
import { cn, formatToman, toPersianDigits } from '@/lib/utils'

export function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, count, setQuantity, removeItem, notice, dismissNotice } = useCart()
  const { pathname } = useLocation()

  // Never leave the drawer covering a page the visitor just navigated to.
  useEffect(() => {
    closeCart()
  }, [pathname, closeCart])

  return (
    <div className={cn('fixed inset-0 z-[75]', isOpen ? 'pointer-events-auto' : 'pointer-events-none')} aria-hidden={!isOpen}>
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        aria-label="بستن سبد خرید"
        onClick={closeCart}
        className={cn(
          'absolute inset-0 cursor-default bg-brown/50 backdrop-blur-sm transition-opacity duration-500',
          isOpen ? 'opacity-100' : 'opacity-0',
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="سبد خرید"
        className={cn(
          'absolute inset-y-0 end-0 flex w-full max-w-[26rem] flex-col bg-cream shadow-glow-lg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between border-b border-gold/20 px-6 py-5">
          <div className="flex items-baseline gap-2">
            <h2 className="text-base font-semibold text-brown">سبد خرید</h2>
            <span aria-live="polite" className="text-xs text-brown/50">
              {count > 0 ? `${toPersianDigits(count)} کالا` : 'خالی'}
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-brown/60 transition-colors hover:bg-brown/5 hover:text-brown"
            aria-label="بستن سبد خرید"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 items-center justify-center p-6">
            <EmptyState
              title="سبد خرید شما خالی است"
              description="از مجموعه معطر، دست‌ساز و دکوراتیو لومیه انتخاب کنید."
              icon={<ShoppingBag className="h-5 w-5" strokeWidth={1.4} />}
              action={
                <Button to="/shop" size="sm" variant="primary" onClick={closeCart}>
                  رفتن به فروشگاه
                </Button>
              }
              className="border-solid bg-porcelain/50"
            />
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-4">
                  <Link to={`/product/${item.productId}`} onClick={closeCart} className="shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="h-24 w-20 rounded-xl object-cover"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.productId}`}
                        onClick={closeCart}
                        className="text-sm font-medium leading-6 text-brown hover:text-gold-deep"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="shrink-0 rounded-full p-1.5 text-brown/35 transition-colors hover:bg-rose/10 hover:text-rose"
                        aria-label={`حذف ${item.product.name} از سبد`}
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-brown/50">{item.product.tagline}</p>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                      <QuantityStepper
                        value={item.quantity}
                        onChange={(next) => void setQuantity(item.productId, next)}
                        max={Math.max(1, Math.min(10, item.product.stock))}
                        className="scale-90 origin-right"
                      />
                      <span className="text-sm font-medium text-brown">{formatToman(item.lineTotal)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-gold/20 bg-porcelain/60 px-6 py-5">
              {notice ? (
                <p role="alert" className="mb-3 rounded-xl bg-rose/10 px-3 py-2 text-[0.7rem] leading-relaxed text-rose">
                  {notice}
                  <button type="button" onClick={dismissNotice} className="ms-2 underline">
                    بستن
                  </button>
                </p>
              ) : null}
              <div className="flex items-center justify-between text-sm">
                <span className="text-brown/60">جمع سبد</span>
                <span className="font-semibold text-brown">{formatToman(subtotal)}</span>
              </div>
              <p className="mt-1 text-[0.7rem] leading-relaxed text-brown/45">
                هزینه ارسال در مرحله پرداخت محاسبه می‌شود.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Button to="/cart" onClick={closeCart} fullWidth>
                  مشاهده سبد و پرداخت
                  <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
                </Button>
                <button
                  type="button"
                  onClick={closeCart}
                  className="text-center text-xs text-brown/55 transition-colors hover:text-brown"
                >
                  ادامه خرید
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
