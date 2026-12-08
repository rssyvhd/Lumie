import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpLeft, CheckCircle2, Loader2, ShieldCheck, ShoppingBag, Truck } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { EmptyState } from '@/components/ui/EmptyState'
import { useCart } from '@/features/cart/CartProvider'
import { useAuth } from '@/features/auth/AuthProvider'
import { validateFullName } from '@/features/auth/validation'
import { placeOrder, translateOrderError, type PlaceOrderResult } from '@/features/orders/orderRepository'
import { toPersianDigits, formatToman } from '@/lib/utils'

type FieldErrors = { fullName?: string | null; phone?: string | null; address?: string | null }

function validatePhone(value: string): string | null {
  const digits = value.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, '')
  if (!digits) return 'شماره تماس را وارد کنید.'
  if (!/^09\d{9}$/.test(digits)) return 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.'
  return null
}

function validateAddress(value: string): string | null {
  if (!value.trim()) return 'نشانی را وارد کنید.'
  if (value.trim().length < 10) return 'نشانی را کامل‌تر وارد کنید (حداقل ۱۰ کاراکتر).'
  return null
}

export default function CheckoutPage() {
  const { items, subtotal, count, refreshCart, serverBacked } = useCart()
  const { profile } = useAuth()

  const [fullName, setFullName] = useState(profile?.full_name ?? '')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [placed, setPlaced] = useState<PlaceOrderResult | null>(null)

  // One id per checkout attempt: a retried submit returns the same order.
  const requestId = useRef<string | null>(null)
  if (!requestId.current) requestId.current = crypto.randomUUID()

  useEffect(() => {
    if (profile?.full_name) setFullName((current) => current || profile.full_name || '')
  }, [profile?.full_name])

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (submitting) return

    const nextErrors: FieldErrors = {
      fullName: validateFullName(fullName),
      phone: validatePhone(phone),
      address: validateAddress(address),
    }
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) return

    setSubmitting(true)
    setFormError(null)

    try {
      const result = await placeOrder({
        requestId: requestId.current as string,
        fullName: fullName.trim(),
        phone: phone.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/\D/g, ''),
        address: address.trim(),
      })
      setPlaced(result)
      await refreshCart()
    } catch (error) {
      setFormError(translateOrderError(error))
    } finally {
      setSubmitting(false)
    }
  }

  if (placed) {
    return (
      <>
        <PageHeader eyebrow="سفارش" title="سفارش شما ثبت شد" description="سفارش با موفقیت در حساب شما ثبت شد." />
        <section className="bg-cream py-12 sm:py-16">
          <div className="shell">
            <div className="mx-auto max-w-2xl rounded-[1.6rem] border border-gold/30 bg-porcelain p-8 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-700/10 text-emerald-800">
                <CheckCircle2 className="h-7 w-7" strokeWidth={1.6} />
              </span>
              <h2 className="mt-5 text-lg font-semibold text-brown">سفارش شما با موفقیت ثبت شد</h2>
              <p className="mt-2 text-sm leading-[1.9] text-brown/60">
                شماره سفارش شما{' '}
                <span dir="ltr" className="font-semibold text-brown">
                  {placed.order_number}
                </span>{' '}
                است. برای هماهنگی ارسال با شما تماس می‌گیریم.
              </p>

              <dl className="mx-auto mt-6 max-w-sm space-y-2 rounded-xl bg-cream/70 px-5 py-4 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-brown/55">مبلغ کل</dt>
                  <dd className="font-semibold text-brown">{formatToman(placed.total)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-brown/55">روش پرداخت</dt>
                  <dd className="text-brown">پرداخت در محل</dd>
                </div>
              </dl>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button to="/orders" size="md">
                  مشاهده سفارش‌های من
                  <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
                </Button>
                <Button to="/shop" size="md" variant="outline">
                  ادامه خرید
                </Button>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-brown/50">
                پرداخت در محل هنگام تحویل انجام می‌شود. همکاران ما برای هماهنگی ارسال با شما تماس می‌گیرند.
              </p>
            </div>
          </div>
        </section>
      </>
    )
  }

  if (items.length === 0) {
    return (
      <>
        <PageHeader eyebrow="تسویه حساب" title="ثبت سفارش" description="سبد خرید شما خالی است." />
        <section className="bg-cream py-12 sm:py-16">
          <div className="shell">
            <EmptyState
              title="برای ثبت سفارش ابتدا محصولی انتخاب کنید"
              description="سبد خرید شما خالی است؛ از فروشگاه یک شمع انتخاب کنید و به این صفحه بازگردید."
              icon={<ShoppingBag className="h-5 w-5" strokeWidth={1.4} />}
              action={
                <Button to="/shop" size="sm">
                  رفتن به فروشگاه
                </Button>
              }
              className="mx-auto max-w-2xl"
            />
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="تسویه حساب"
        title="اطلاعات سفارش"
        description="اطلاعات گیرنده را کامل کنید تا سفارش شما ثبت شود. پرداخت هنگام تحویل انجام می‌شود."
      />

      <section className="bg-cream py-12 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <form onSubmit={submit} noValidate className="rounded-[1.4rem] border border-brown/10 bg-porcelain p-6 sm:p-8">
            <h2 className="text-base font-semibold text-brown">اطلاعات گیرنده</h2>
            <p className="mt-1 text-xs text-brown/50">این اطلاعات برای هماهنگی و ارسال سفارش استفاده می‌شود.</p>

            <div className="mt-6 grid gap-5">
              <Input
                label="نام و نام خانوادگی"
                value={fullName}
                onChange={(event) => {
                  setFullName(event.target.value)
                  setErrors((current) => ({ ...current, fullName: null }))
                }}
                error={errors.fullName}
                autoComplete="name"
                placeholder="مثلاً سارا احمدی"
              />

              <Input
                label="شماره تماس"
                value={phone}
                onChange={(event) => {
                  setPhone(event.target.value)
                  setErrors((current) => ({ ...current, phone: null }))
                }}
                error={errors.phone}
                type="tel"
                dir="ltr"
                inputMode="tel"
                autoComplete="tel"
                placeholder="09123456789"
                className="text-start"
                hint="شماره موبایل ۱۱ رقمی، برای هماهنگی ارسال."
              />

              <div>
                <label htmlFor="checkout-address" className="mb-2 block text-sm font-medium text-brown">
                  نشانی کامل پستی
                </label>
                <textarea
                  id="checkout-address"
                  value={address}
                  onChange={(event) => {
                    setAddress(event.target.value)
                    setErrors((current) => ({ ...current, address: null }))
                  }}
                  rows={4}
                  placeholder="استان، شهر، خیابان، پلاک و واحد"
                  className="field-control resize-none leading-8"
                  aria-invalid={errors.address ? true : undefined}
                />
                {errors.address ? (
                  <p role="alert" className="mt-2 text-xs font-medium text-rose">
                    {errors.address}
                  </p>
                ) : null}
              </div>

              <div className="rounded-xl border border-gold/30 bg-cream/70 px-4 py-3 text-xs leading-relaxed text-brown/65">
                <ShieldCheck className="me-1 inline h-4 w-4 text-gold-deep" strokeWidth={1.6} />
                پرداخت به‌صورت نقدی هنگام تحویل انجام می‌شود. هیچ پرداخت آنلاینی در این مرحله دریافت نمی‌شود.
              </div>

              {formError ? (
                <p role="alert" className="rounded-xl bg-rose/10 px-4 py-3 text-xs leading-relaxed text-rose">
                  {formError}
                </p>
              ) : null}

              {!serverBacked ? (
                <p role="alert" className="rounded-xl bg-ember/10 px-4 py-3 text-xs leading-relaxed text-ember">
                  برای ثبت سفارش باید وارد حساب کاربری شوید تا سبد خرید شما روی حساب ذخیره شود.
                </p>
              ) : null}

              <Button type="submit" size="lg" onClick={submit} disabled={submitting || !serverBacked} fullWidth>
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} />
                    در حال ثبت سفارش…
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" strokeWidth={1.8} />
                    ثبت نهایی سفارش
                  </>
                )}
              </Button>
            </div>
          </form>

          <aside className="rounded-[1.4rem] border border-gold/30 bg-porcelain p-6 lg:sticky lg:top-28">
            <h2 className="text-base font-semibold text-brown">خلاصه سفارش</h2>

            <ul className="mt-4 space-y-4 border-b border-brown/10 pb-4">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="h-16 w-14 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.82rem] font-medium text-brown">{item.product.name}</p>
                    <p className="mt-1 text-[0.7rem] text-brown/50">
                      {toPersianDigits(item.quantity)} × {formatToman(item.product.price)}
                    </p>
                  </div>
                  <span className="shrink-0 text-[0.82rem] font-medium text-brown">
                    {formatToman(item.lineTotal)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-3 text-sm">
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
                <dt className="text-brown">مبلغ نهایی</dt>
                <dd className="text-brown">{formatToman(subtotal)}</dd>
              </div>
            </dl>

            <div className="mt-5 flex items-start gap-2 rounded-xl bg-cream/70 px-4 py-3 text-[0.7rem] leading-relaxed text-brown/60">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.6} />
              مبلغ نهایی دوباره روی سرور و بر اساس قیمت‌های ثبت‌شده محاسبه می‌شود.
            </div>

            <Link
              to="/cart"
              className="mt-5 inline-flex items-center gap-2 text-xs text-brown/60 transition-colors hover:text-brown"
            >
              بازگشت به سبد خرید
            </Link>
          </aside>
        </div>
      </section>
    </>
  )
}
