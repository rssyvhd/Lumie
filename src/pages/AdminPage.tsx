import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Boxes,
  CircleAlert,
  LayoutDashboard,
  Package,
  ShieldCheck,
  ShoppingCart,
  Tags,
  Users,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/features/auth/AuthProvider'
import { fetchCategories, fetchProducts } from '@/features/shop/productRepository'
import { formatToman, toPersianDigits } from '@/lib/utils'
import type { Category, Product } from '@/types'

const CATEGORY_LABEL: Record<string, string> = {
  scented: 'معطر',
  handmade: 'دست‌ساز',
  decorative: 'دکوراتیو',
  gift: 'هدیه',
}

export default function AdminPage() {
  const { profile, initialising } = useAuth()
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<(Category & { count: number })[]>([])

  useEffect(() => {
    fetchProducts({ perPage: 100 }).then((page) => setProducts(page.items))
    fetchCategories().then(setCategories)
  }, [])

  const stats = useMemo(() => {
    const inStock = products.filter((product) => product.inStock).length
    return [
      { label: 'محصولات', value: products.length, icon: Package },
      { label: 'دسته‌بندی‌ها', value: categories.length, icon: Tags },
      { label: 'موجود در انبار', value: inStock, icon: Boxes },
      { label: 'ناموجود', value: products.length - inStock, icon: CircleAlert },
    ]
  }, [products, categories])

  if (initialising) {
    return <div className="shell py-40 text-center text-sm text-brown/50">در حال بررسی دسترسی…</div>
  }

  if (profile?.role !== 'admin') {
    return (
      <div className="bg-cream pb-24 pt-32">
        <div className="shell">
          <div className="mx-auto max-w-xl rounded-[1.6rem] border border-gold/40 bg-porcelain p-8 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-cream text-gold-deep">
              <ShieldCheck className="h-6 w-6" strokeWidth={1.5} />
            </span>
            <h1 className="mt-5 text-xl font-semibold text-brown">دسترسی محدود</h1>
            <p className="mt-3 text-sm leading-[1.95] text-brown/60">
              پنل مدیریت فقط برای حساب‌هایی با نقش «مدیر» باز می‌شود. برای فعال‌سازی، مقدار ستون{' '}
              <code className="rounded bg-brown/5 px-1.5 py-0.5 text-[0.75rem]" dir="ltr">
                role
              </code>{' '}
              را در جدول{' '}
              <code className="rounded bg-brown/5 px-1.5 py-0.5 text-[0.75rem]" dir="ltr">
                profiles
              </code>{' '}
              روی{' '}
              <code className="rounded bg-brown/5 px-1.5 py-0.5 text-[0.75rem]" dir="ltr">
                admin
              </code>{' '}
              قرار دهید.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Button to="/profile" size="sm" variant="outline">
                بازگشت به پروفایل
              </Button>
              <Button to="/" size="sm">
                صفحه اصلی
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-cream pb-24 pt-28">
      <div className="shell">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">
              <span aria-hidden className="h-px w-8 bg-gold/70" />
              پنل مدیریت
            </span>
            <h1 className="mt-4 text-[clamp(1.6rem,3.4vw,2.3rem)] font-semibold text-brown">نمای کلی لومیه</h1>
            <p className="mt-2 text-sm text-brown/55">
              خوش آمدید {profile.full_name ?? ''} — وضعیت کاتالوگ و دسترسی‌های حساب.
            </p>
          </div>
          <Badge tone="gold">نقش: مدیر</Badge>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-[1.2rem] border border-brown/10 bg-porcelain p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-brown/50">{label}</span>
                <Icon className="h-4 w-4 text-gold-deep" strokeWidth={1.5} />
              </div>
              <p className="mt-3 text-2xl font-semibold text-brown">{toPersianDigits(value)}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
          <section className="overflow-hidden rounded-[1.2rem] border border-brown/10 bg-porcelain">
            <div className="flex items-center justify-between gap-3 border-b border-brown/10 px-5 py-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-brown">
                <LayoutDashboard className="h-4 w-4 text-gold-deep" strokeWidth={1.6} />
                کاتالوگ محصولات
              </h2>
              <Link to="/shop" className="text-[0.7rem] text-brown/50 transition-colors hover:text-brown">
                مشاهده فروشگاه
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[34rem] text-start text-sm">
                <thead className="bg-cream/60 text-[0.7rem] text-brown/45">
                  <tr>
                    <th scope="col" className="px-5 py-3 text-start font-medium">
                      محصول
                    </th>
                    <th scope="col" className="px-5 py-3 text-start font-medium">
                      دسته
                    </th>
                    <th scope="col" className="px-5 py-3 text-start font-medium">
                      قیمت
                    </th>
                    <th scope="col" className="px-5 py-3 text-start font-medium">
                      وضعیت
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brown/8">
                  {products.map((product) => (
                    <tr key={product.id} className="transition-colors hover:bg-cream/40">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <img src={product.images[0]} alt="" className="h-10 w-10 rounded-lg object-cover" />
                          <div className="min-w-0">
                            <Link to={`/product/${product.id}`} className="block truncate font-medium text-brown hover:text-gold-deep">
                              {product.name}
                            </Link>
                            <span dir="ltr" className="block text-[0.65rem] text-brown/40">
                              {product.id}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-xs text-brown/60">{CATEGORY_LABEL[product.category]}</td>
                      <td className="px-5 py-3 text-xs text-brown/80">{formatToman(product.price)}</td>
                      <td className="px-5 py-3">
                        {product.inStock ? <Badge tone="gold">موجود</Badge> : <Badge tone="muted">ناموجود</Badge>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="space-y-4">
            {[
              { title: 'سفارش‌ها', body: 'پس از اتصال درگاه پرداخت و جدول orders، سفارش‌ها اینجا مدیریت می‌شوند.', icon: ShoppingCart },
              { title: 'کاربران', body: 'لیست کاربران از جدول profiles خوانده می‌شود؛ ویرایش نقش نیز از همان‌جا انجام می‌شود.', icon: Users },
            ].map(({ title, body, icon: Icon }) => (
              <div key={title} className="rounded-[1.2rem] border border-dashed border-gold/40 bg-porcelain/60 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-brown">
                    <Icon className="h-4 w-4 text-gold-deep" strokeWidth={1.6} />
                    {title}
                  </h3>
                  <span className="rounded-full bg-brown/5 px-2 py-0.5 text-[0.62rem] text-brown/45">به‌زودی</span>
                </div>
                <p className="mt-2 text-[0.78rem] leading-[1.9] text-brown/55">{body}</p>
              </div>
            ))}

            <div className="rounded-[1.2rem] border border-brown/10 bg-brown p-5 text-cream">
              <h3 className="text-sm font-semibold">اتصال Supabase</h3>
              <p className="mt-2 text-[0.75rem] leading-[1.9] text-cream/65">
                احراز هویت و پروفایل‌ها روی Supabase Auth اجرا می‌شوند. برای مدیریت داده‌های فروش، جدول‌های products و
                orders را در همان پروژه بسازید.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
