import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowUpLeft,
  Check,
  Flame,
  Package,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Price } from '@/components/ui/Price'
import { Badge } from '@/components/ui/Badge'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { ProductCard } from '@/features/shop/ProductCard'
import { EmptyState } from '@/components/ui/EmptyState'
import { fetchProductById, fetchRelatedProducts } from '@/features/shop/productRepository'
import { useCart } from '@/features/cart/CartProvider'
import { cn, toPersianDigits } from '@/lib/utils'
import type { Product } from '@/types'

const TABS = [
  { id: 'description', label: 'توضیحات' },
  { id: 'specs', label: 'مشخصات' },
  { id: 'reviews', label: 'نظرات' },
] as const

type TabId = (typeof TABS)[number]['id']

export default function ProductPage() {
  const { id = '' } = useParams()
  const { addItem } = useCart()

  const [product, setProduct] = useState<Product | null>(null)
  const [related, setRelated] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [tab, setTab] = useState<TabId>('description')

  useEffect(() => {
    let active = true
    setLoading(true)
    setActiveImage(0)
    setQuantity(1)
    setTab('description')
    fetchProductById(id).then(async (found) => {
      if (!active) return
      setProduct(found)
      setRelated(found ? await fetchRelatedProducts(found, 3) : [])
      setLoading(false)
    })
    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return (
      <div className="shell grid gap-12 pb-24 pt-32 lg:grid-cols-2">
        <div className="aspect-[4/5] animate-pulse rounded-[1.6rem] bg-brown/[0.06]" />
        <div className="space-y-5">
          <div className="h-4 w-24 animate-pulse rounded bg-brown/[0.08]" />
          <div className="h-8 w-2/3 animate-pulse rounded bg-brown/[0.08]" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-brown/[0.06]" />
          <div className="h-24 w-full animate-pulse rounded bg-brown/[0.05]" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="shell py-40">
        <EmptyState
          title="این محصول پیدا نشد"
          description="ممکن است نشانی تغییر کرده باشد یا محصول از مجموعه خارج شده باشد."
          action={
            <Button to="/shop" size="sm">
              بازگشت به فروشگاه
            </Button>
          }
          className="mx-auto max-w-xl"
        />
      </div>
    )
  }

  const gallery = product.images.length > 0 ? product.images : ['/images/product-1.jpg']

  return (
    <div className="bg-cream">
      <div className="shell pt-28">
        <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-2 text-[0.72rem] text-brown/45">
          <Link to="/" className="transition-colors hover:text-brown">
            خانه
          </Link>
          <span aria-hidden>/</span>
          <Link to="/shop" className="transition-colors hover:text-brown">
            فروشگاه
          </Link>
          <span aria-hidden>/</span>
          <span className="text-brown/70">{product.name}</span>
        </nav>
      </div>

      <section className="shell grid gap-10 pb-16 pt-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-20">
        <div>
          <div className="relative overflow-hidden rounded-[1.6rem] bg-brown/[0.06]">
            <img
              src={gallery[activeImage]}
              alt={product.name}
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-4 top-4 flex justify-between">
              {product.badge ? <Badge tone="cream">{product.badge}</Badge> : <span />}
              {!product.inStock ? <Badge tone="brown">ناموجود</Badge> : null}
            </div>
          </div>

          {gallery.length > 1 ? (
            <div className="mt-4 flex gap-3">
              {gallery.map((image, index) => (
                <button
                  key={image + index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`تصویر ${toPersianDigits(index + 1)}`}
                  aria-pressed={activeImage === index}
                  className={cn(
                    'overflow-hidden rounded-xl border-2 transition-all duration-300',
                    activeImage === index ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100',
                  )}
                >
                  <img src={image} alt="" className="h-20 w-16 object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="lg:pt-4">
          <span className="eyebrow">
            <span aria-hidden className="h-px w-8 bg-gold/70" />
            {product.category === 'scented' && 'شمع معطر'}
            {product.category === 'handmade' && 'دست‌ساز'}
            {product.category === 'decorative' && 'دکوراتیو'}
            {product.category === 'gift' && 'ست هدیه'}
          </span>

          <h1 className="mt-4 text-[clamp(1.7rem,3.6vw,2.5rem)] font-semibold leading-[1.4] text-brown">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-brown/55">{product.tagline}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" showDiscountBadge />
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs">
            {product.inStock ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700/10 px-3 py-1 text-emerald-800">
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
                موجود در انبار
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brown/5 px-3 py-1 text-brown/60">
                فعلاً ناموجود
              </span>
            )}
            <span className="text-brown/45">کد محصول: {toPersianDigits(product.id.slice(0, 6).toUpperCase())}</span>
          </div>

          <p className="mt-6 text-[0.92rem] leading-[2.05] text-brown/70">{product.description}</p>

          <dl className="mt-7 grid gap-3 rounded-2xl border border-brown/10 bg-porcelain/70 p-5 text-sm">
            {[
              { label: 'رایحه آغازین', value: product.notes.top },
              { label: 'قلب رایحه', value: product.notes.heart },
              { label: 'رایحه پایه', value: product.notes.base },
            ].map((note) => (
              <div key={note.label} className="flex items-start justify-between gap-4 border-b border-brown/8 pb-3 last:border-0 last:pb-0">
                <dt className="shrink-0 text-xs text-brown/45">{note.label}</dt>
                <dd className="text-end text-[0.85rem] text-brown/80">{note.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <QuantityStepper
              value={Math.min(quantity, Math.max(1, product.stock))}
              onChange={setQuantity}
              max={Math.max(1, Math.min(10, product.stock))}
            />
            <Button
              size="lg"
              onClick={() => void addItem(product.id, quantity)}
              disabled={!product.inStock}
              className="flex-1 sm:flex-none"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.7} />
              {product.inStock ? 'افزودن به سبد خرید' : 'ناموجود'}
            </Button>
            <Button to="/cart" size="lg" variant="outline">
              مشاهده سبد
              <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
            </Button>
          </div>

          <ul className="mt-8 grid gap-3 border-t border-brown/10 pt-6 text-[0.78rem] text-brown/60 sm:grid-cols-2">
            {[
              { icon: Truck, text: 'ارسال رایگان برای سفارش‌های بالای ۱٫۵ میلیون تومان' },
              { icon: Package, text: 'بسته‌بندی هدیه با کارت دست‌نویس' },
              { icon: ShieldCheck, text: 'ضمانت اصالت و کیفیت مواد اولیه' },
              { icon: RefreshCw, text: 'امکان مرجوعی تا ۷ روز پس از دریافت' },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-2.5">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.5} />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-brown/10 bg-porcelain">
        <div className="shell py-12">
          <div role="tablist" aria-label="اطلاعات محصول" className="flex gap-6 border-b border-brown/10">
            {TABS.map((item) => (
              <button
                key={item.id}
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={tab === item.id}
                aria-controls={`panel-${item.id}`}
                onClick={() => setTab(item.id)}
                className={cn(
                  'relative -mb-px pb-3 text-sm transition-colors',
                  tab === item.id ? 'font-medium text-brown' : 'text-brown/50 hover:text-brown/80',
                )}
              >
                {item.label}
                {tab === item.id ? <span aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 bg-gold" /> : null}
              </button>
            ))}
          </div>

          <div className="pt-8">
            {tab === 'description' ? (
              <div id="panel-description" role="tabpanel" aria-labelledby="tab-description" className="max-w-3xl space-y-4 text-[0.92rem] leading-[2.05] text-brown/70">
                <p>{product.description}</p>
                <p>
                  برای بهترین نتیجه، پیش از هر بار روشن‌کردن فتیله را تا حدود نیم سانتی‌متر کوتاه کنید و اجازه دهید
                  سطح موم در اولین بار به‌طور کامل ذوب شود. هر بار بیش از چهار ساعت روشن نگه‌نداشتن شمع، عمر آن را
                  بیشتر می‌کند.
                </p>
                <p className="flex items-center gap-2 text-xs text-brown/50">
                  <Flame className="h-4 w-4 text-ember" strokeWidth={1.5} />
                  زمان تقریبی سوخت: {toPersianDigits(product.burnTime)} ساعت
                </p>
              </div>
            ) : null}

            {tab === 'specs' ? (
              <dl id="panel-specs" role="tabpanel" aria-labelledby="tab-specs" className="grid max-w-3xl gap-x-12 gap-y-4 sm:grid-cols-2">
                {[
                  { label: 'وزن', value: `${toPersianDigits(product.weight)} گرم` },
                  { label: 'زمان سوخت', value: `${toPersianDigits(product.burnTime)} ساعت` },
                  { label: 'نوع موم', value: product.wax },
                  { label: 'فتیله', value: product.wick },
                  { label: 'دسته‌بندی', value: product.category },
                  { label: 'کشور ساخت', value: 'ایران — تهران' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 border-b border-brown/8 pb-3">
                    <dt className="text-xs text-brown/45">{row.label}</dt>
                    <dd className="text-[0.85rem] text-brown/80">{row.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            {tab === 'reviews' ? (
              <div id="panel-reviews" role="tabpanel" aria-labelledby="tab-reviews">
                <EmptyState
                  title="هنوز نظری برای این محصول ثبت نشده است"
                  description="لومیه نظرات ساختگی نمایش نمی‌دهد. پس از اتصال حساب کاربری، می‌توانید تجربه خود را از این شمع ثبت کنید."
                  action={
                    <Button to="/login" size="sm" variant="outline">
                      ورود برای ثبت نظر
                    </Button>
                  }
                  className="max-w-2xl"
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="shell py-16 sm:py-20">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-[clamp(1.4rem,3vw,2rem)] font-semibold text-brown">پیشنهادهای مشابه</h2>
            <Link to="/shop" className="link-underline inline-flex items-center gap-2 text-sm text-brown/65 hover:text-brown">
              همه محصولات
              <ArrowUpLeft className="h-4 w-4" strokeWidth={1.6} />
            </Link>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
