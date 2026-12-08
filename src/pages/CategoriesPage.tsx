import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpLeft } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { fetchCategories } from '@/features/shop/productRepository'
import { toPersianDigits } from '@/lib/utils'
import type { Category } from '@/types'

type CategoryWithCount = Category & { count: number }

export default function CategoriesPage() {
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
    <>
      <PageHeader
        eyebrow="مجموعه‌ها"
        title="دسته‌بندی محصولات"
        description="هر دسته، یک حال‌وهوای متفاوت. مسیر خودتان را انتخاب کنید و بگذارید رایحه، بقیه را بگوید."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="shell space-y-6">
          {categories.map((category, index) => (
            <Reveal key={category.slug} delay={index * 70}>
              <Link
                to={`/shop?category=${category.slug}`}
                className="group grid items-center gap-6 overflow-hidden rounded-[1.6rem] border border-brown/10 bg-porcelain p-4 transition-all duration-500 hover:border-gold/50 hover:shadow-glow sm:grid-cols-[15rem_1fr] sm:p-5"
              >
                <div className="overflow-hidden rounded-[1.2rem]">
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[1100ms] group-hover:scale-105 sm:aspect-square"
                  />
                </div>
                <div className="px-2 pb-3 sm:px-4 sm:pb-0">
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-semibold text-brown">{category.title}</h2>
                    <span className="rounded-full bg-brown/5 px-2.5 py-0.5 text-[0.68rem] text-brown/55">
                      {toPersianDigits(category.count)} محصول
                    </span>
                  </div>
                  <p className="mt-2 text-[0.72rem] tracking-[0.2em] text-gold-deep">{category.subtitle}</p>
                  <p className="mt-3 max-w-xl text-[0.9rem] leading-[2] text-brown/65">{category.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm text-brown/70 transition-colors group-hover:text-gold-deep">
                    مشاهده محصولات
                    <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
