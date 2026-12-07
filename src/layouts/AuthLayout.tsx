import { Link, Outlet } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'

export function AuthLayout() {
  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-[1.05fr_1fr]">
      <div className="flex flex-col px-5 py-8 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between">
          <Logo />
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-brown/60 transition-colors hover:text-brown"
          >
            بازگشت به خانه
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-md animate-fade-up">
            <Outlet />
          </div>
        </div>

        <p className="text-center text-[0.7rem] text-brown/40">
          لومیه — ورود امن با Supabase Auth
        </p>
      </div>

      <div className="relative hidden overflow-hidden lg:block">
        <img
          src="/images/hero.jpg"
          alt="شمع روشن لومیه در نور گرم"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown via-brown/45 to-brown/20" />
        <div aria-hidden className="absolute bottom-1/3 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-ember/25 blur-[90px] animate-soft-pulse" />
        <div className="absolute inset-x-12 bottom-14 text-cream">
          <span className="eyebrow text-gold-light">
            <span aria-hidden className="h-px w-8 bg-gold-light/60" />
            حلقه لومیه
          </span>
          <p className="mt-5 font-display text-3xl leading-snug tracking-wide">
            A quiet ritual,
            <br />
            lit by hand.
          </p>
          <p className="mt-5 max-w-sm text-[0.85rem] leading-[2] text-cream/70">
            حساب کاربری لومیه، فضایی آرام برای پیگیری سفارش‌ها و نگه‌داشتن محصولات محبوب شماست.
          </p>
        </div>
      </div>
    </div>
  )
}
