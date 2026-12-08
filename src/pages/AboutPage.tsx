import { ArrowUpLeft } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { toPersianDigits } from '@/lib/utils'

const values = [
  {
    title: 'موم سویای طبیعی',
    body: 'هیچ پارافین یا رنگ مصنوعی در ترکیب شمع‌های لومیه استفاده نمی‌شود؛ موم سویا با روغن‌های ضروری ترکیب می‌شود.',
  },
  {
    title: 'فتیله پنبه‌ای',
    body: 'فتیله‌های پنبه‌ای بدون سرب، شعله‌ای آرام و یکدست می‌سازند و دوده کمتری تولید می‌کنند.',
  },
  {
    title: 'ظرف‌های ماندگار',
    body: 'قالب‌های سفالی و بتنی پس از پایان شمع هم قابل استفاده‌اند؛ لومیه ظرفی می‌سازد که دور ریخته نشود.',
  },
  {
    title: 'بسته‌بندی دست‌ساز',
    body: 'هر سفارش در جعبه‌ای با کاغذ کتان، کارت دست‌نویس و برچسب موم بسته‌بندی می‌شود.',
  },
]

const process = [
  { step: '۰۱', title: 'انتخاب رایحه', body: 'رایحه‌ها از گیاهان و رزین‌های طبیعی انتخاب و در آزمایشگاه کوچک کارگاه ترکیب می‌شوند.' },
  { step: '۰۲', title: 'ریختن موم', body: 'موم در دمای دقیق ذوب و در قالب‌های سفالی یا شیشه‌ای دست‌ساز ریخته می‌شود.' },
  { step: '۰۳', title: 'استراحت و پرداخت', body: 'هر شمع چند روز استراحت می‌کند تا عطر یکدست شود؛ سپس لبه‌ها پرداخت می‌شوند.' },
  { step: '۰۴', title: 'بسته‌بندی', body: 'شمع در جعبه مخملی یا چوبی قرار می‌گیرد و با کارت دست‌نویس ارسال می‌شود.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="درباره ما"
        title="لومیه، خانه‌ای برای نور"
        description="ما شمع نمی‌سازیم تا فقط روشنایی بفروشیم؛ شمع می‌سازیم تا لحظه‌ای آرام در روز شما بسازیم."
      />

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.8rem]">
              <img src="/images/story-1.jpg" alt="شمع لومیه در کنار کتاب، در نور گرم" loading="lazy" className="aspect-[5/4] w-full object-cover" />
              <span aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-brown/10" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="max-w-xl">
              <span className="eyebrow">
                <span aria-hidden className="h-px w-8 bg-gold/70" />
                داستان ما
              </span>
              <h2 className="mt-5 text-[clamp(1.7rem,3.6vw,2.5rem)] font-semibold leading-[1.5] text-brown">
                از {toPersianDigits(2019)}، با یک قابلمه موم
              </h2>
              <div className="mt-6 space-y-5 text-[0.95rem] leading-[2.05] text-brown/70">
                <p>
                  لومیه با یک کارگاه کوچک در تهران شروع شد؛ با این ایده که عطر و نور می‌توانند آیین روزانه بسازند.
                  اولین مجموعه ما چهار رایحه بود که همه در آشپزخانه یک خانه ریخته شد.
                </p>
                <p>
                  امروز همان وسواس را حفظ کرده‌ایم: موم سویا، فتیله پنبه‌ای، رایحه‌های طبیعی و قالب‌هایی که دست‌ساز
                  شکل می‌گیرند. هر مجموعه محدود است، چون معتقدیم کیفیت با تولید انبوه نمی‌سازد.
                </p>
                <p>
                  اگر روزی شمع لومیه را روشن کنید، امیدواریم حس کنید چیزی بیشتر از یک محصول خریده‌اید: چند دقیقه
                  آرامش که فقط مال شماست.
                </p>
              </div>
              <Button to="/shop" variant="outline" className="mt-8">
                مشاهده مجموعه
                <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-porcelain py-16 sm:py-20">
        <div className="shell">
          <Reveal>
            <h2 className="text-center text-[clamp(1.5rem,3vw,2.1rem)] font-semibold text-brown">اصول لومیه</h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-[0.9rem] leading-[2] text-brown/60">
              چهار تصمیم ساده که در هر شمع تکرار می‌شوند.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <div className="h-full rounded-2xl border border-brown/10 bg-cream/60 p-6">
                  <span className="font-display text-2xl text-gold-deep">{toPersianDigits(`0${index + 1}`)}</span>
                  <h3 className="mt-4 text-[1rem] font-semibold text-brown">{value.title}</h3>
                  <p className="mt-2 text-[0.85rem] leading-[2] text-brown/60">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div className="overflow-hidden rounded-[1.8rem]">
              <img
                src="/images/about-process.jpg"
                alt="مراحل ساخت شمع دست‌ساز در کارگاه"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <span className="eyebrow">
                <span aria-hidden className="h-px w-8 bg-gold/70" />
                فرآیند ساخت
              </span>
              <h2 className="mt-5 text-[clamp(1.6rem,3.4vw,2.3rem)] font-semibold leading-[1.5] text-brown">
                چهار مرحله، از موم تا نور
              </h2>
              <ol className="mt-8 space-y-6 border-s border-gold/30 ps-6">
                {process.map((item) => (
                  <li key={item.step} className="relative">
                    <span className="absolute -start-[1.9rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-gold/50 bg-cream text-[0.55rem] text-gold-deep">
                      {item.step}
                    </span>
                    <h3 className="text-[0.95rem] font-semibold text-brown">{item.title}</h3>
                    <p className="mt-1.5 text-[0.85rem] leading-[2] text-brown/60">{item.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brown py-16 text-cream sm:py-20">
        <div className="shell max-w-3xl text-center">
          <p className="font-display text-[clamp(1.4rem,3vw,2rem)] leading-[1.9] tracking-wide text-cream/90">
            «نور را نمی‌فروشیم؛ فرصتی می‌سازیم تا آدم‌ها چند دقیقه، فقط با خودشان باشند.»
          </p>
          <p className="mt-6 text-[0.75rem] tracking-[0.28em] text-gold-light">بنیان‌گذار لومیه</p>
        </div>
      </section>
    </>
  )
}
