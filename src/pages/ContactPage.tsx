import { useState } from 'react'
import { Clock, Instagram, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { isValidEmail, toPersianDigits } from '@/lib/utils'

const faqs = [
  {
    question: 'زمان ارسال سفارش‌ها چقدر است؟',
    answer: 'سفارش‌ها معمولاً تا ۴۸ ساعت کاری آماده و با پست پیشتاز ارسال می‌شوند. در تهران امکان ارسال پیک همان‌روز وجود دارد.',
  },
  {
    question: 'شمع‌ها چقدر می‌سوزند؟',
    answer: 'بسته به اندازه و تعداد فتیله، بین ۴۴ تا ۶۵ ساعت. زمان تقریبی هر محصول در صفحه آن درج شده است.',
  },
  {
    question: 'امکان مرجوعی وجود دارد؟',
    answer: 'بله، تا ۷ روز پس از دریافت، در صورتی که شمع روشن نشده باشد و بسته‌بندی سالم باشد، مرجوعی پذیرفته می‌شود.',
  },
  {
    question: 'سفارش‌های سازمانی و هدیه را چطور ثبت کنم؟',
    answer: 'برای سفارش‌های بالای ۱۰ عدد، از طریق فرم همین صفحه یا ایمیل hello@lumie.ir با ما در تماس باشید.',
  },
]

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [notice, setNotice] = useState<string | null>(null)

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = 'نام خود را وارد کنید.'
    if (!isValidEmail(email)) next.email = 'ایمیل وارد شده معتبر نیست.'
    if (message.trim().length < 10) next.message = 'پیام باید حداقل ۱۰ کاراکتر باشد.'
    setErrors(next)
    setNotice(null)
    if (Object.keys(next).length > 0) return
    setNotice(
      'اطلاعات پیام شما معتبر است. ارسال واقعی پیام پس از اتصال سرویس ایمیل/تیکت در مرحله بعد فعال می‌شود و پیامی ارسال نشد.',
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="تماس"
        title="با لومیه در تماس باشید"
        description="سوالی درباره رایحه‌ها، سفارش‌ها یا همکاری دارید؟ تیم ما در روزهای کاری پاسخ می‌دهد."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  title: 'نشانی کارگاه',
                  body: `تهران، خیابان ولیعصر، کوچه بهار، پلاک ${toPersianDigits(12)}`,
                },
                { icon: Phone, title: 'تلفن', body: toPersianDigits('021-0000 0000'), ltr: true },
                { icon: Mail, title: 'ایمیل', body: 'hello@lumie.ir', ltr: true },
                { icon: Clock, title: 'ساعات پاسخ‌گویی', body: 'شنبه تا چهارشنبه، ۱۰ تا ۱۸' },
              ].map(({ icon: Icon, title, body, ltr }) => (
                <div key={title} className="flex items-start gap-4 rounded-2xl border border-brown/10 bg-porcelain p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-gold-deep">
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-xs text-brown/45">{title}</p>
                    <p dir={ltr ? 'ltr' : undefined} className="mt-1 text-start text-[0.9rem] text-brown">
                      {body}
                    </p>
                  </div>
                </div>
              ))}

              <div className="flex items-center gap-3 rounded-2xl border border-gold/30 bg-porcelain p-5">
                <span className="text-xs text-brown/55">ما را در شبکه‌های اجتماعی دنبال کنید:</span>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="اینستاگرام لومیه"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brown/15 text-brown/70 transition-colors hover:border-gold hover:text-brown"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.6} />
                </a>
                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="تلگرام لومیه"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brown/15 text-brown/70 transition-colors hover:border-gold hover:text-brown"
                >
                  <Send className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={submit} noValidate className="rounded-[1.6rem] border border-gold/30 bg-porcelain p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-base font-semibold text-brown">
                <MessageSquare className="h-4 w-4 text-gold-deep" strokeWidth={1.6} />
                ارسال پیام
              </h2>
              <p className="mt-1 text-xs text-brown/50">فرم زیر را پر کنید؛ در اولین فرصت پاسخ می‌دهیم.</p>

              <div className="mt-6 space-y-5">
                <Input
                  label="نام و نام خانوادگی"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value)
                    setErrors((current) => ({ ...current, name: '' }))
                  }}
                  error={errors.name}
                  placeholder="نام شما"
                />
                <Input
                  label="ایمیل"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setErrors((current) => ({ ...current, email: '' }))
                  }}
                  error={errors.email}
                  placeholder="you@example.com"
                  className="text-start"
                />
                <div>
                  <label htmlFor="contact-message" className="field-label">
                    پیام
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value)
                      setErrors((current) => ({ ...current, message: '' }))
                    }}
                    aria-invalid={errors.message ? true : undefined}
                    placeholder="چطور می‌توانیم کمک کنیم؟"
                    className="field-control resize-none"
                  />
                  {errors.message ? (
                    <p role="alert" className="mt-2 text-xs font-medium text-rose">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <Button type="submit" fullWidth size="lg">
                  ارسال پیام
                </Button>

                <div aria-live="polite" className="min-h-5 text-xs leading-relaxed">
                  {notice ? <p className="text-brown/60">{notice}</p> : null}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="border-t border-brown/10 bg-porcelain py-16 sm:py-20">
        <div className="shell max-w-3xl">
          <h2 className="text-[clamp(1.4rem,3vw,2rem)] font-semibold text-brown">سوالات متداول</h2>
          <div className="mt-8 divide-y divide-brown/10 border-y border-brown/10">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.92rem] font-medium text-brown">
                  {faq.question}
                  <span aria-hidden className="text-gold-deep transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[0.85rem] leading-[2] text-brown/60">{faq.answer}</p>
              </details>
            ))}
          </div>

          <div id="shipping" className="mt-12 rounded-2xl border border-gold/30 bg-cream/70 p-6">
            <h3 className="text-sm font-semibold text-brown">ارسال و مرجوعی</h3>
            <p className="mt-2 text-[0.85rem] leading-[2] text-brown/60">
              سفارش‌ها با بسته‌بندی مقاوم و کارت دست‌نویس ارسال می‌شوند. هزینه ارسال بر اساس وزن و مقصد در مرحله
              پرداخت محاسبه می‌شود. در صورت آسیب‌دیدگی بسته، تا ۴۸ ساعت پس از دریافت با پشتیبانی تماس بگیرید.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
