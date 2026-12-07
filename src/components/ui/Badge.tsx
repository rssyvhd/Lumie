import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: ReactNode
  tone?: 'gold' | 'ember' | 'brown' | 'cream' | 'muted'
  className?: string
}

const tones = {
  gold: 'bg-gold/15 text-gold-deep',
  ember: 'bg-ember/15 text-ember',
  brown: 'bg-brown text-cream',
  cream: 'bg-cream text-brown',
  muted: 'bg-brown/5 text-brown/60',
}

export function Badge({ children, tone = 'gold', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-[0.7rem] font-medium tracking-wide',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
