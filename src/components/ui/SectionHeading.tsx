import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'start' | 'center'
  tone?: 'light' | 'dark'
  action?: ReactNode
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'start',
  tone = 'light',
  action,
  className,
}: SectionHeadingProps) {
  const dark = tone === 'dark'
  return (
    <div
      className={cn(
        'flex flex-col gap-6',
        align === 'center' ? 'items-center text-center' : 'items-start',
        action && align !== 'center' ? 'md:flex-row md:items-end md:justify-between' : '',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow ? (
          <span className={cn('eyebrow', dark && 'text-gold-light')}>
            <span aria-hidden className={cn('h-px w-8', dark ? 'bg-gold-light/60' : 'bg-gold/70')} />
            {eyebrow}
          </span>
        ) : null}
        <h2
          className={cn(
            'mt-4 text-[clamp(1.65rem,3.4vw,2.6rem)] font-semibold leading-[1.4] tracking-tight',
            dark ? 'text-cream' : 'text-brown',
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              'mt-4 max-w-xl text-[0.95rem] leading-[1.9]',
              dark ? 'text-cream/70' : 'text-brown/65',
              align === 'center' && 'mx-auto',
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
