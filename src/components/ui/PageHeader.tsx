import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  eyebrow: string
  title: string
  description?: string
  children?: ReactNode
  className?: string
}

export function PageHeader({ eyebrow, title, description, children, className }: PageHeaderProps) {
  return (
    <header className={cn('border-b border-brown/10 bg-cream pt-32 pb-14 sm:pt-36 sm:pb-16', className)}>
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl animate-fade-up">
            <span className="eyebrow">
              <span aria-hidden className="h-px w-8 bg-gold/70" />
              {eyebrow}
            </span>
            <h1 className="mt-5 text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.35] tracking-tight text-brown">
              {title}
            </h1>
            {description ? (
              <p className="mt-4 max-w-xl text-[0.95rem] leading-[1.95] text-brown/65">{description}</p>
            ) : null}
          </div>
          {children ? <div className="shrink-0">{children}</div> : null}
        </div>
      </div>
    </header>
  )
}
