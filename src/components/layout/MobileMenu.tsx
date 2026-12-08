import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpLeft, LogOut, User, X } from 'lucide-react'
import { NAV_LINKS } from './Header'
import { Logo } from '@/components/ui/Logo'
import { useAuth } from '@/features/auth/AuthProvider'
import { cn } from '@/lib/utils'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { user, profile, signOut } = useAuth()

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <div
      className={cn('fixed inset-0 z-[80] lg:hidden', open ? 'pointer-events-auto' : 'pointer-events-none')}
      aria-hidden={!open}
    >
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label="بستن منو"
        onClick={onClose}
        className={cn(
          'absolute inset-0 cursor-default bg-brown/50 backdrop-blur-sm transition-opacity duration-500',
          open ? 'opacity-100' : 'opacity-0',
        )}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="منوی اصلی"
        className={cn(
          'absolute inset-y-0 start-0 flex w-[86%] max-w-sm flex-col bg-cream shadow-glow-lg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex items-center justify-between border-b border-gold/20 px-6 py-5">
          <Logo compact />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brown/60 transition-colors hover:bg-brown/5 hover:text-brown"
            aria-label="بستن"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        <nav aria-label="ناوبری موبایل" className="flex-1 overflow-y-auto px-6 py-6">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between rounded-2xl px-4 py-3.5 text-[0.95rem] transition-colors',
                      isActive ? 'bg-brown text-cream' : 'text-brown/80 hover:bg-brown/5',
                    )
                  }
                >
                  {link.label}
                  <ArrowUpLeft className="h-4 w-4 opacity-40" strokeWidth={1.6} />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-gold/25 bg-porcelain/70 p-5">
            {user ? (
              <>
                <p className="text-xs text-brown/50">خوش آمدید</p>
                <p className="mt-1 truncate text-sm font-semibold text-brown">
                  {profile?.full_name || user.email}
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    to="/profile"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 text-sm text-brown/75 hover:text-brown"
                  >
                    <User className="h-4 w-4" strokeWidth={1.6} />
                    پروفایل من
                  </Link>
                  <button
                    type="button"
                    onClick={async () => {
                      await signOut()
                      onClose()
                    }}
                    className="inline-flex items-center gap-2 text-sm text-brown/75 hover:text-brown"
                  >
                    <LogOut className="h-4 w-4" strokeWidth={1.6} />
                    خروج از حساب
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-brown">به حلقه لومیه بپیوندید</p>
                <p className="mt-1 text-xs leading-relaxed text-brown/55">
                  سفارش‌ها، علاقه‌مندی‌ها و پیشنهادهای ویژه در یک حساب.
                </p>
                <div className="mt-4 flex gap-2">
                  <Link
                    to="/login"
                    onClick={onClose}
                    className="flex-1 rounded-full bg-brown px-4 py-2.5 text-center text-xs text-cream"
                  >
                    ورود
                  </Link>
                  <Link
                    to="/register"
                    onClick={onClose}
                    className="flex-1 rounded-full border border-brown/20 px-4 py-2.5 text-center text-xs text-brown"
                  >
                    ثبت‌نام
                  </Link>
                </div>
              </>
            )}
          </div>
        </nav>
      </div>
    </div>
  )
}
