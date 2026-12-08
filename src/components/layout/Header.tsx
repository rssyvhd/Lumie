import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Search, ShoppingBag, User } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { SearchOverlay } from './SearchOverlay'
import { MobileMenu } from './MobileMenu'
import { useCart } from '@/features/cart/CartProvider'
import { useAuth } from '@/features/auth/AuthProvider'
import { useScrollY } from '@/hooks/useReveal'
import { cn, toPersianDigits } from '@/lib/utils'

export const NAV_LINKS = [
  { to: '/', label: 'خانه', end: true },
  { to: '/shop', label: 'فروشگاه' },
  { to: '/categories', label: 'دسته‌بندی‌ها' },
  { to: '/about', label: 'درباره ما' },
  { to: '/contact', label: 'تماس' },
]

export function Header() {
  const { pathname } = useLocation()
  const scrollY = useScrollY()
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { count, openCart } = useCart()
  const { user } = useAuth()

  const isHome = pathname === '/'
  const transparent = isHome && scrollY < 48 && !menuOpen
  const iconButton = cn(
    'inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors',
    transparent ? 'hover:bg-cream/15' : 'hover:bg-brown/5',
  )

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-700',
          transparent
            ? 'bg-transparent py-3'
            : 'border-b border-gold/20 bg-cream/92 py-1 shadow-[0_10px_40px_-30px_rgba(56,41,31,0.6)] backdrop-blur-xl',
        )}
      >
        <div className="shell">
          <div className="flex h-[4.5rem] items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className={cn(
                  'inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden',
                  transparent ? 'text-cream hover:bg-cream/10' : 'text-brown hover:bg-brown/5',
                )}
                aria-label="باز کردن منو"
                aria-expanded={menuOpen}
              >
                <Menu className="h-5 w-5" strokeWidth={1.6} />
              </button>
              <Logo tone={transparent ? 'light' : 'dark'} />
            </div>

            <nav aria-label="ناوبری اصلی" className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    cn(
                      'link-underline text-[0.85rem] font-medium transition-colors duration-300',
                      transparent
                        ? isActive
                          ? 'text-gold-light'
                          : 'text-cream/85 hover:text-cream'
                        : isActive
                          ? 'text-gold-deep'
                          : 'text-brown/70 hover:text-brown',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className={cn('flex items-center gap-1', transparent ? 'text-cream' : 'text-brown')}>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className={iconButton}
                aria-label="جستجو"
              >
                <Search className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.6} />
              </button>

              <Link
                to={user ? '/profile' : '/login'}
                className={iconButton}
                aria-label={user ? 'پروفایل کاربری' : 'ورود به حساب'}
              >
                <User className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.6} />
              </Link>

              <button
                type="button"
                onClick={openCart}
                className={cn(iconButton, 'relative')}
                aria-label={`سبد خرید، ${count} کالا`}
              >
                <ShoppingBag className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.6} />
                <span
                  aria-live="polite"
                  className={cn(
                    'absolute -top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[0.6rem] font-bold transition-all duration-500',
                    count > 0 ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                    transparent ? 'bg-gold-light text-brown' : 'bg-brown text-cream',
                    'end-0.5',
                  )}
                >
                  {toPersianDigits(count)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
