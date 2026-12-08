import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpLeft } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { fetchCategories } from '@/features/shop/productRepository'
import { toPersianDigits } from '@/lib/utils'
import type { Category } from '@/types'

type CategoryWithCount = Category & { count: number }

export function FeaturedCategories() {
  const [categories, setCategories] = useState<CategoryWithCount[]>([])

  useEffect(() => {
    let active = true
    fetchCategories().then((result) => {
      if (active) setCategories(result)
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <section id="featured-categories" className="relative bg-cream py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="دسته‌بندی‌ها"
            title="برای هر لحظه، یک رایحه"
            description="چهار مسیر برای رسیدن به فضایی که می‌خواهید؛ از عطرهای امضاشده تا قطعه‌های دکوراتیو و ست‌های هدیه."
            action={
              <Link
                to="/categories"
                className="link-underline inline-flex items-center gap-2 text-sm text-brown/70 hover:text-brown"
              >
                همه دسته‌بندی‌ها
                <ArrowUpLeft className="h-4 w-4" strokeWidth={1.6} />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.length === 0
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="aspect-[3/4] animate-pulse rounded-[1.4rem] bg-brown/[0.06]" />
              ))
            : categories.map((category, index) => (
                <Reveal key={category.slug} delay={index * 90}>
                  <Link
                    to={`/shop?category=${category.slug}`}
                    className="group relative block overflow-hidden rounded-[1.4rem] bg-brown"
                  >
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.title}
                        loading="lazy"
                        className="h-full w-full object-cover opacity-90 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07] group-hover:opacity-100"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-brown via-brown/25 to-transparent" />
                    <div className="absolute inset-x-4 bottom-4 text-cream sm:inset-x-5 sm:bottom-5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-semibold">{category.title}</h3>
                        <span className="rounded-full border border-cream/25 px-2 py-0.5 text-[0.65rem] text-cream/70">
                          {toPersianDigits(category.count)} محصول
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-cream/60">{category.subtitle}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-[0.72rem] text-gold-light opacity-0 transition-all duration-500 group-hover:opacity-100">
                        مشاهده مجموعه
                        <ArrowUpLeft className="h-3.5 w-3.5" strokeWidth={1.7} />
                      </span>
                    </div>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-[1.4rem] ring-1 ring-inset ring-transparent transition-all duration-500 group-hover:ring-gold/50"
                    />
                  </Link>
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  )
}
