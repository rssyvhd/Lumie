import { useState } from 'react'
import { ArrowUpLeft, Mail } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { isValidEmail } from '@/lib/utils'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'invalid' | 'valid'>('idle')

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setStatus(isValidEmail(email) ? 'valid' : 'invalid')
  }

  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-porcelain px-6 py-12 sm:px-12 sm:py-16">
            <div aria-hidden className="pointer-events-none absolute -top-24 start-1/3 h-56 w-56 rounded-full bg-ember/10 blur-[80px]" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
              <div>
                <span className="eyebrow">
                  <span aria-hidden className="h-px w-8 bg-gold/70" />
                  خبرنامه لومیه
                </span>
                <h2 className="mt-5 text-[clamp(1.6rem,3.4vw,2.4rem)] font-semibold leading-[1.45] text-brown">
                  اولین نفر از مجموعه‌های تازه باخبر شوید
                </h2>
                <p className="mt-4 max-w-md text-[0.9rem] leading-[2] text-brown/65">
                  ماهی یک نامه کوتاه: رایحه‌های تازه، یادداشت‌های کارگاه و دعوت به پیش‌فروش مجموعه‌های محدود.
                </p>
              </div>

              <form onSubmit={submit} noValidate className="w-full">
                <label htmlFor="newsletter-email" className="field-label">
                  ایمیل شما
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail
                      aria-hidden
                      className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-brown/35 end-4"
                      strokeWidth={1.5}
                    />
                    <input
                      id="newsletter-email"
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value)
                        setStatus('idle')
                      }}
                      placeholder="you@example.com"
                      aria-invalid={status === 'invalid' || undefined}
                      aria-describedby="newsletter-note"
                      className="field-control pe-11 text-start"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-brown px-6 py-3 text-sm font-medium text-cream transition-colors duration-500 hover:bg-brown-soft"
                  >
                    عضویت
                    <ArrowUpLeft className="h-4 w-4" strokeWidth={1.7} />
                  </button>
                </div>

                <div id="newsletter-note" aria-live="polite" className="mt-3 min-h-5 text-xs leading-relaxed">
                  {status === 'invalid' ? (
                    <span className="font-medium text-rose">ایمیل وارد شده معتبر نیست. نمونه درست: name@example.com</span>
                  ) : status === 'valid' ? (
                    <span className="text-brown/60">
                      ایمیل شما معتبر است. ارسال واقعی خبرنامه پس از اتصال سرویس ایمیل در مرحله بعد فعال می‌شود.
                    </span>
                  ) : (
                    <span className="text-brown/45">هیچ‌وقت ایمیل شما را با کسی به اشتراک نمی‌گذاریم.</span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
