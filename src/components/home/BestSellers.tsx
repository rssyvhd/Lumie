import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpLeft } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { ProductCard } from '@/features/shop/ProductCard'
import { fetchBestSellers } from '@/features/shop/productRepository'
import type { Product } from '@/types'

export function BestSellers() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    let active = true
    fetchBestSellers(4).then((result) => {
      if (active) setProducts(result)
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <section className="relative bg-porcelain py-20 sm:py-24 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-gold/40 to-transparent" />
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="پرفروش‌ترین‌ها"
            title="انتخاب‌های محبوب مهمانان لومیه"
            description="رایحه‌هایی که بیشتر از همه در خانه‌ها روشن می‌شوند."
            action={
              <Link
                to="/shop"
                className="link-underline inline-flex items-center gap-2 text-sm text-brown/70 hover:text-brown"
              >
                همه محصولات
                <ArrowUpLeft className="h-4 w-4" strokeWidth={1.6} />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:mt-12 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4">
          {products.length === 0
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="space-y-4">
                  <div className="aspect-[4/5] animate-pulse rounded-[1.4rem] bg-brown/[0.06]" />
                  <div className="h-3 w-2/3 animate-pulse rounded bg-brown/[0.08]" />
                  <div className="h-3 w-1/3 animate-pulse rounded bg-brown/[0.06]" />
                </div>
              ))
            : products.map((product, index) => (
                <Reveal key={product.id} delay={index * 80}>
                  <ProductCard product={product} priority={index < 2} />
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  )
}
