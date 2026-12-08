import { ArrowUpLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '@/components/ui/Reveal'
import { toPersianDigits } from '@/lib/utils'

const facts = [
  { value: `${toPersianDigits(2019)}`, label: 'سال آغاز' },
  { value: `${toPersianDigits(100)}٪`, label: 'موم سویای طبیعی' },
  { value: `${toPersianDigits(38)}`, label: 'رایحه دست‌ساز' },
]

export function BrandStory() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 sm:py-24 lg:py-32">
      <div className="shell">
        <div className="grid items-center gap-10 sm:gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="relative overflow-hidden rounded-[1.6rem]">
                <img
                  src="/images/story-1.jpg"
                  alt="شمع لومیه در کنار کتاب، در نور گرم"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <span aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-brown/10" />
              </div>

              <div className="absolute -bottom-8 end-0 hidden w-[46%] overflow-hidden rounded-[1.2rem] border-4 border-cream shadow-glow sm:block">
                <img
                  src="/images/story-2.jpg"
                  alt="گوشه‌ای از فضای خانه با شمع روشن"
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div className="absolute -top-5 -start-5 hidden h-24 w-24 items-center justify-center rounded-full border border-gold/50 bg-cream/85 backdrop-blur sm:flex">
                <span className="text-center text-[0.6rem] leading-tight tracking-[0.2em] text-gold-deep">
                  EST.
                  <br />
                  {toPersianDigits(2019)}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="max-w-xl">
              <span className="eyebrow">
                <span aria-hidden className="h-px w-8 bg-gold/70" />
                داستان لومیه
              </span>
              <h2 className="mt-5 text-[clamp(1.8rem,3.8vw,2.8rem)] font-semibold leading-[1.45] text-brown">
                از یک کارگاه کوچک،
                <br />
                تا خانه‌ای برای نور
              </h2>
              <div className="mt-6 space-y-5 text-[0.95rem] leading-[2.05] text-brown/70">
                <p>
                  لومیه با یک قابلمه موم و یک میز چوبی در تهران شروع شد. باورمان این بود که نور، فقط روشنایی نیست؛
                  یک دعوت است به آرام‌شدن. امروز هم هر شمع را با همان وسواس دست‌ساز می‌سازیم: موم سویا، فتیله پنبه‌ای
                  و رایحه‌هایی که از گیاهان واقعی گرفته می‌شوند.
                </p>
                <p>
                  هیچ شمعی در لومیه دو بار تکرار نمی‌شود. قالب‌های سفالی، لبه‌های طلاکوب و بسته‌بندی‌های مخملی، همه
                  نشانه‌ای از یک چیزند: احترام به لحظه‌ای که آن شمع روشن می‌شود.
                </p>
              </div>

              <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-5 border-y border-brown/10 py-6">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[0.7rem] tracking-wide text-brown/45">{fact.label}</dt>
                    <dd className="mt-1 text-xl font-semibold text-brown">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brown transition-colors hover:text-gold-deep"
              >
                بیشتر درباره لومیه بخوانید
                <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
