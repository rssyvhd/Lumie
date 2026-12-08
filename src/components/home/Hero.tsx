import { useRef, useState } from 'react'
import { ArrowUpLeft, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useScrollY } from '@/hooks/useReveal'
import { toPersianDigits } from '@/lib/utils'

const EMBERS = [
  { left: '18%', delay: '0s', duration: '7s', size: 4 },
  { left: '32%', delay: '1.6s', duration: '8.5s', size: 3 },
  { left: '47%', delay: '3.2s', duration: '6.4s', size: 5 },
  { left: '63%', delay: '0.8s', duration: '9s', size: 3 },
  { left: '76%', delay: '2.4s', duration: '7.6s', size: 4 },
]

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const scrollY = useScrollY()
  const [pointer, setPointer] = useState({ x: 50, y: 45, active: false })

  const handlePointer = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setPointer({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    })
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointer}
      onPointerLeave={() => setPointer((current) => ({ ...current, active: false }))}
      className="relative isolate flex min-h-[38rem] items-center overflow-hidden bg-brown pt-24 sm:min-h-[44rem] lg:min-h-[92vh]"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <img
          src="/images/hero.jpg"
          alt="شمع دست‌ساز لومیه در حال سوختن روی میز چوبی تاریک"
          className="h-[112%] w-full object-cover object-center will-change-transform"
          style={{ transform: `translate3d(0, ${Math.min(scrollY * 0.18, 140)}px, 0) scale(1.04)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown via-brown/55 to-brown/35" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_120%,rgba(217,140,74,0.28),transparent_60%)]" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: pointer.active ? 0.55 : 0,
            background: `radial-gradient(22rem 22rem at ${pointer.x}% ${pointer.y}%, rgba(231,161,92,0.35), transparent 70%)`,
            mixBlendMode: 'screen',
          }}
        />
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {EMBERS.map((ember, index) => (
          <span
            key={index}
            className="absolute bottom-24 rounded-full bg-ember/70 animate-ember-rise"
            style={{
              left: ember.left,
              width: ember.size,
              height: ember.size,
              animationDelay: ember.delay,
              animationDuration: ember.duration,
            }}
          />
        ))}
      </div>

      <div className="shell relative z-10 w-full">
        <div className="max-w-2xl animate-fade-up text-cream">
          <span className="eyebrow text-gold-light">
            <span aria-hidden className="h-px w-10 bg-gold-light/60" />
            مجموعه {toPersianDigits(1404)} — دست‌ساز در تهران
          </span>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(2.15rem,7vw,4.6rem)] font-bold leading-[1.3] tracking-tight text-shadow-warm sm:mt-7 sm:leading-[1.28]"
          >
            روشنایی،
            <br />
            <span className="text-gold-light">فراتر از تصور</span>
          </h1>

          <p className="mt-6 max-w-lg text-[0.98rem] leading-[2.1] text-cream/75 sm:text-[1.05rem]">
            لحظه‌هایت را با عطر و نور زیباتر کن
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
            <Button to="/shop" size="lg" variant="light">
              خرید از مجموعه
              <ArrowUpLeft className="h-4 w-4 transition-transform duration-500 group-hover:-translate-x-1" strokeWidth={1.7} />
            </Button>
            <Button to="/about" size="lg" variant="dark">
              داستان لومیه
            </Button>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-cream/15 pt-6 sm:mt-14 sm:gap-6">
            {[
              { value: `${toPersianDigits(50)}+`, label: 'ساعت سوخت' },
              { value: `${toPersianDigits(100)}٪`, label: 'موم سویا' },
              { value: toPersianDigits(12), label: 'رایحه امضا' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-[0.7rem] tracking-wide text-cream/50">{stat.label}</dt>
                <dd className="mt-1 text-lg font-semibold text-cream">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <a
        href="#featured-categories"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] tracking-[0.3em] text-cream/50 transition-colors hover:text-cream sm:flex"
        aria-label="اسکرول به بخش بعدی"
      >
        <span className="writing-vertical h-10 text-[0.6rem] tracking-[0.4em]">SCROLL</span>
        <ChevronDown className="h-4 w-4 animate-bounce" strokeWidth={1.4} />
      </a>
    </section>
  )
}
