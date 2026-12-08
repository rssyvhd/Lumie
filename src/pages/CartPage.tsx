import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpLeft, ShoppingBag, Trash2 } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { useCart } from '@/features/cart/CartProvider'
import { useAuth } from '@/features/auth/AuthProvider'
import { formatToman, toPersianDigits } from '@/lib/utils'

export default function CartPage() {
  const { items, subtotal, count, setQuantity, removeItem, clearCart, notice, dismissNotice } = useCart()
  const { user } = useAuth()

  return (
    <>
      <PageHeader
        eyebrow="سبد خرید"
        title="سبد خرید شما"
        description={
          count > 0
            ? `${toPersianDigits(count)} کالا در سبد شما قرار دارد.`
            : 'هنوز محصولی به سبد اضافه نکرده‌اید.'
        }
      />

      <section className="bg-cream py-12 sm:py-16">
        <div className="shell">
          {notice ? (
            <p
              role="alert"
              className="mb-6 flex items-start justify-between gap-4 rounded-xl bg-rose/10 px-4 py-3 text-xs leading-relaxed text-rose"
            >
              <span>{notice}</span>
              <button type="button" onClick={dismissNotice} className="shrink-0 text-[0.7rem] underline">
                بستن
              </button>
            </p>
          ) : null}
          {items.length === 0 ? (
            <EmptyState
              title="سبد خرید خالی است"
              description="مجموعه شمع‌های معطر، دست‌ساز و دکوراتیو لومیه را ببینید و اولین انتخاب خود را ثبت کنید."
              icon={<ShoppingBag className="h-5 w-5" strokeWidth={1.4} />}
              action={
                <Button to="/shop" size="sm">
                  رفتن به فروشگاه
                </Button>
              }
              className="mx-auto max-w-2xl"
            />
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
              <div>
                <ul className="divide-y divide-brown/10 border-y border-brown/10">
                  {items.map((item) => (
                    <li key={item.productId} className="flex gap-4 py-6 sm:gap-6">
                      <Link to={`/product/${item.productId}`} className="shrink-0 overflow-hidden rounded-xl">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="h-28 w-24 object-cover transition-transform duration-700 hover:scale-105 sm:h-32 sm:w-28"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h2 className="truncate text-[0.95rem] font-semibold text-brown">
                              <Link to={`/product/${item.productId}`} className="hover:text-gold-deep">
                                {item.product.name}
                              </Link>
                            </h2>
                            <p className="mt-1 truncate text-xs text-brown/50">{item.product.tagline}</p>
                            <p className="mt-1 text-[0.7rem] text-brown/40">
                              {formatToman(item.product.price)} برای هر عدد
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId)}
                            aria-label={`حذف ${item.product.name}`}
                            className="shrink-0 rounded-full p-2 text-brown/35 transition-colors hover:bg-rose/10 hover:text-rose"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                          </button>
                        </div>

                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                          <QuantityStepper
                            value={item.quantity}
                            onChange={(next) => void setQuantity(item.productId, next)}
                            max={Math.max(1, Math.min(10, item.product.stock))}
                          />
                          <span className="text-[0.95rem] font-semibold text-brown">{formatToman(item.lineTotal)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-2 text-sm text-brown/70 transition-colors hover:text-brown"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                    ادامه خرید
                  </Link>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-brown/45 transition-colors hover:text-rose"
                  >
                    خالی کردن سبد
                  </button>
                </div>
              </div>

              <aside className="rounded-[1.4rem] border border-gold/30 bg-porcelain p-6 lg:sticky lg:top-28">
                <h2 className="text-base font-semibold text-brown">خلاصه سفارش</h2>

                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-brown/55">جمع کالاها</dt>
                    <dd className="text-brown">{formatToman(subtotal)}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-brown/55">تعداد</dt>
                    <dd className="text-brown">{toPersianDigits(count)} عدد</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-brown/55">هزینه ارسال</dt>
                    <dd className="text-emerald-800">رایگان</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-brown/10 pt-3 text-base font-semibold">
                    <dt className="text-brown">مبلغ قابل پرداخت</dt>
                    <dd className="text-brown">{formatToman(subtotal)}</dd>
                  </div>
                </dl>

                {user ? (
                  <Button to="/checkout" fullWidth className="mt-6">
                    ادامه و ثبت سفارش
                    <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
                  </Button>
                ) : (
                  <Button to="/login" state={{ from: '/checkout' }} fullWidth className="mt-6">
                    ورود برای ثبت سفارش
                    <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
                  </Button>
                )}

                <div className="mt-6 rounded-xl bg-cream/70 px-4 py-3 text-[0.7rem] leading-relaxed text-brown/55">
                  <ArrowUpLeft className="me-1 inline h-3.5 w-3.5 text-gold-deep" strokeWidth={1.6} />
                  پرداخت هنگام تحویل انجام می‌شود. سبد خرید کاربران واردشده روی حسابشان ذخیره می‌شود.
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
