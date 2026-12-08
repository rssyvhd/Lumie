import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

export function FlameMark({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex h-9 w-9 items-center justify-center', className)} aria-hidden>
      <span className="absolute inset-0 rounded-full bg-ember/20 blur-md animate-soft-pulse" />
      <svg viewBox="0 0 32 32" className="relative h-7 w-7" fill="none">
        <path
          d="M16 3c4 5.6 7.2 8.4 7.2 13.6A7.2 7.2 0 0 1 8.8 16.6C8.8 11.4 12 8.6 16 3Z"
          fill="url(#flameGradient)"
          className="animate-flicker origin-bottom"
        />
        <path d="M16 11.6c1.9 2.6 3.3 3.9 3.3 6.2a3.3 3.3 0 0 1-6.6 0c0-2.3 1.4-3.6 3.3-6.2Z" fill="#FFFDF9" opacity="0.9" />
        <defs>
          <linearGradient id="flameGradient" x1="16" y1="3" x2="16" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E7A15C" />
            <stop offset="1" stopColor="#B99A68" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  )
}

interface LogoProps {
  tone?: 'dark' | 'light'
  compact?: boolean
  className?: string
}

export function Logo({ tone = 'dark', compact = false, className }: LogoProps) {
  const isLight = tone === 'light'
  return (
    <Link
      to="/"
      className={cn('group inline-flex items-center gap-2.5 rounded-full', className)}
      aria-label="لومیه — صفحه اصلی"
    >
      <FlameMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.55rem] font-medium tracking-[0.34em] transition-colors duration-500',
            isLight ? 'text-cream' : 'text-brown',
          )}
          style={{ paddingInlineStart: '0.1em' }}
        >
          LUMIÉ
        </span>
        {!compact ? (
          <span
            className={cn(
              'mt-1.5 text-[0.55rem] tracking-[0.42em] transition-colors duration-500',
              isLight ? 'text-cream/60' : 'text-brown/50',
            )}
          >
            شمع دست‌ساز
          </span>
        ) : null}
      </span>
    </Link>
  )
}
