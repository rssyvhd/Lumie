import { ArrowUpLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { formatToman, toPersianDigits } from '@/lib/utils'

const showcase = [
  { image: '/images/product-10.jpg', name: 'ستون طلایی', price: 540000 },
  { image: '/images/product-5.jpg', name: 'ماه و آینه', price: 620000 },
]

export function SpecialCollection() {
  return (
    <section className="bg-cream pb-20 sm:pb-24 lg:pb-28">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-brown">
            <img
              src="/images/collection.jpg"
              alt="مجموعه ویژه شمع‌های لومیه در بسته‌بندی مشکی"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-brown/95 via-brown/80 to-brown/35" />
            <div aria-hidden className="absolute -bottom-24 end-1/4 h-64 w-64 rounded-full bg-ember/20 blur-[110px]" />

            <div className="relative grid gap-8 p-6 sm:gap-10 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:p-16">
              <div className="max-w-lg text-cream">
                <span className="eyebrow text-gold-light">
                  <span aria-hidden className="h-px w-8 bg-gold-light/60" />
                  مجموعه ویژه
                </span>
                <h2 className="mt-5 text-[clamp(1.8rem,4vw,2.9rem)] font-semibold leading-[1.4]">
                  شب‌های مخملی
                  <br />
                  <span className="text-gold-light">لبه‌طلا، بوی عود</span>
                </h2>
                <p className="mt-5 text-[0.9rem] leading-[2] text-cream/70">
                  مجموعه‌ای محدود از شمع‌های دکوراتیو با لبه طلاکوب و رایحه عود و عنبر. هر قطعه در جعبه‌ای مخملی و با
                  شماره سریال دست‌نویس ارسال می‌شود.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button to="/shop?category=decorative" variant="light">
                    مشاهده مجموعه
                    <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
                  </Button>
                  <span className="text-[0.72rem] tracking-wide text-cream/50">
                    {toPersianDigits(24)} قطعه محدود
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {showcase.map((item) => (
                  <div
                    key={item.name}
                    className="group overflow-hidden rounded-2xl border border-cream/15 bg-cream/5 backdrop-blur-sm"
                  >
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-105"
                      />
                    </div>
                    <div className="px-3 py-3 text-cream">
                      <p className="text-[0.78rem] font-medium">{item.name}</p>
                      <p className="mt-0.5 text-[0.68rem] text-cream/55">{formatToman(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
