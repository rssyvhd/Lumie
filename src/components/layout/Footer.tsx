import { Link } from 'react-router-dom'
import { Instagram, Mail, MapPin, Phone, Send } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { toPersianDigits } from '@/lib/utils'

const shopLinks = [
  { to: '/shop', label: 'همه محصولات' },
  { to: '/shop?category=scented', label: 'شمع‌های معطر' },
  { to: '/shop?category=handmade', label: 'دست‌ساز' },
  { to: '/shop?category=decorative', label: 'دکوراتیو' },
  { to: '/shop?category=gift', label: 'ست هدیه' },
]

const supportLinks = [
  { to: '/contact', label: 'تماس با ما' },
  { to: '/about', label: 'درباره لومیه' },
  { to: '/contact#faq', label: 'سوالات متداول' },
  { to: '/contact#shipping', label: 'ارسال و مرجوعی' },
]

const socialLinks = [
  { href: 'https://instagram.com', label: 'اینستاگرام', icon: Instagram },
  { href: 'https://t.me', label: 'تلگرام', icon: Send },
  { href: 'mailto:hello@lumie.ir', label: 'ایمیل', icon: Mail },
]

export function Footer() {
  const year = toPersianDigits(new Date().getFullYear())

  return (
    <footer className="relative overflow-hidden bg-brown text-cream">
      <div aria-hidden className="pointer-events-none absolute -top-40 start-1/4 h-80 w-80 rounded-full bg-ember/10 blur-[120px]" />
      <div className="shell relative">
        <div className="grid gap-12 border-b border-cream/10 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-10">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-[0.85rem] leading-[2] text-cream/60">
              لومیه خانه شمع‌های دست‌ساز است؛ جایی که موم سویا، روغن‌های ضروری و نور، به یک تجربه آرام و آیینی تبدیل
              می‌شوند.
            </p>
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-all duration-500 hover:border-gold hover:text-gold-light"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="لینک‌های فروشگاه">
            <h3 className="text-[0.72rem] font-medium tracking-[0.28em] text-gold-light">فروشگاه</h3>
            <ul className="mt-5 space-y-3">
              {shopLinks.map((link) => (
                <li key={link.to + link.label}>
                  <Link to={link.to} className="text-[0.85rem] text-cream/65 transition-colors hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="پشتیبانی">
            <h3 className="text-[0.72rem] font-medium tracking-[0.28em] text-gold-light">پشتیبانی</h3>
            <ul className="mt-5 space-y-3">
              {supportLinks.map((link) => (
                <li key={link.to + link.label}>
                  <Link to={link.to} className="text-[0.85rem] text-cream/65 transition-colors hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[0.72rem] font-medium tracking-[0.28em] text-gold-light">تماس با لومیه</h3>
            <ul className="mt-5 space-y-4 text-[0.85rem] text-cream/65">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold/70" strokeWidth={1.5} />
                تهران، خیابان ولیعصر، کوچه بهار، پلاک {toPersianDigits(12)}
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold/70" strokeWidth={1.5} />
                <a href="tel:+982100000000" className="transition-colors hover:text-cream" dir="ltr">
                  {toPersianDigits('021-0000 0000')}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold/70" strokeWidth={1.5} />
                <a href="mailto:hello@lumie.ir" className="transition-colors hover:text-cream" dir="ltr">
                  hello@lumie.ir
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-7 text-[0.72rem] text-cream/45 sm:flex-row">
          <p>© {year} لومیه — تمام حقوق محفوظ است.</p>
          <p className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-gold/60" />
            ساخته‌شده با نور و موم سویا
          </p>
        </div>
      </div>
    </footer>
  )
}
