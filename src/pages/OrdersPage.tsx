import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpLeft, Loader2, MapPin, Phone, Receipt } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { fetchOrders } from '@/features/orders/orderRepository'
import { orderStatusLabel, orderStatusTone } from '@/features/orders/status'
import { formatToman, toPersianDigits } from '@/lib/utils'
import type { Order } from '@/types'

const dateFormatter = new Intl.DateTimeFormat('fa-IR', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    fetchOrders()
      .then((rows) => {
        if (active) setOrders(rows)
      })
      .catch(() => {
        if (active)
          setError('بارگذاری سفارش‌ها انجام نشد. اتصال اینترنت را بررسی کنید و صفحه را دوباره باز کنید.')
      })
    return () => {
      active = false
    }
  }, [])

  const loading = orders === null && !error

  return (
    <>
      <PageHeader
        eyebrow="حساب کاربری"
        title="سفارش‌های من"
        description="همه سفارش‌ها با وضعیت لحظه‌ای در همین صفحه قابل پیگیری است."
      />

      <section className="bg-cream py-12 sm:py-16">
        <div className="shell">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-16 text-sm text-brown/50">
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.6} />
              در حال بارگذاری سفارش‌ها…
            </div>
          ) : error ? (
            <p role="alert" className="mx-auto max-w-xl rounded-xl bg-rose/10 px-5 py-4 text-center text-sm text-rose">
              {error}
            </p>
          ) : orders && orders.length > 0 ? (
            <ul className="space-y-6">
              {orders.map((order) => (
                <li key={order.id} className="overflow-hidden rounded-[1.4rem] border border-brown/10 bg-porcelain">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brown/10 bg-cream/60 px-5 py-4 sm:px-6">
                    <div>
                      <p className="text-[0.7rem] text-brown/45">شماره سفارش</p>
                      <p dir="ltr" className="text-start text-sm font-semibold text-brown">
                        {order.order_number}
                      </p>
                    </div>
                    <div className="text-end">
                      <p className="text-[0.7rem] text-brown/45">تاریخ ثبت</p>
                      <p className="text-xs text-brown/80">{dateFormatter.format(new Date(order.created_at))}</p>
                    </div>
                    <Badge tone={orderStatusTone(order.status)}>{orderStatusLabel(order.status)}</Badge>
                  </div>

                  <div className="grid gap-6 px-5 py-5 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
                    <div>
                      <ul className="space-y-3">
                        {order.order_items.map((item) => (
                          <li key={item.id} className="flex items-center justify-between gap-3 text-sm">
                            <span className="min-w-0 flex-1 truncate text-brown/80">{item.product_name}</span>
                            <span className="shrink-0 text-xs text-brown/50">
                              {toPersianDigits(item.quantity)} × {formatToman(item.unit_price)}
                            </span>
                            <span className="shrink-0 text-[0.82rem] font-medium text-brown">
                              {formatToman(item.line_total)}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex items-center justify-between border-t border-brown/10 pt-3 text-sm">
                        <span className="text-brown/55">مبلغ سفارش</span>
                        <span className="font-semibold text-brown">{formatToman(order.total)}</span>
                      </div>
                    </div>

                    <dl className="space-y-2 rounded-xl bg-cream/60 px-4 py-3 text-[0.75rem] text-brown/70">
                      <div className="flex items-start gap-2">
                        <Receipt className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep" strokeWidth={1.6} />
                        <span>{order.customer_name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-gold-deep" strokeWidth={1.6} />
                        <span dir="ltr">{toPersianDigits(order.phone)}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep" strokeWidth={1.6} />
                        <span className="leading-6">{order.shipping_address}</span>
                      </div>
                      <div className="border-t border-brown/10 pt-2 text-[0.7rem] text-brown/50">
                        پرداخت در محل هنگام تحویل
                      </div>
                    </dl>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto max-w-2xl rounded-[1.4rem] border border-dashed border-gold/40 bg-porcelain/60 px-6 py-14 text-center">
              <p className="text-[1.05rem] font-semibold text-brown">هنوز سفارشی ثبت نکرده‌اید</p>
              <p className="mt-2 text-sm leading-[1.9] text-brown/60">
                اولین سفارش شما پس از ثبت، در همین صفحه با وضعیت لحظه‌ای نمایش داده می‌شود.
              </p>
              <Link
                to="/shop"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-brown px-5 py-2.5 text-xs font-medium text-cream transition-colors hover:bg-brown-soft"
              >
                رفتن به فروشگاه
                <ArrowUpLeft className="h-3.5 w-3.5" strokeWidth={1.7} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
