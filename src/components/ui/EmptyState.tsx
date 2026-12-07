import type { ReactNode } from 'react'
import { Flame } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  title: string
  description?: ReactNode
  action?: ReactNode
  className?: string
  icon?: ReactNode
}

export function EmptyState({ title, description, action, className, icon }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'relative flex flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl border border-dashed border-gold/40 bg-porcelain/60 px-6 py-14 text-center',
        className,
      )}
    >
      <span aria-hidden className="absolute -top-16 h-40 w-40 rounded-full bg-ember/10 blur-3xl" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-cream text-gold-deep">
        {icon ?? <Flame className="h-5 w-5" strokeWidth={1.4} />}
      </span>
      <div className="relative max-w-md">
        <p className="text-[1.05rem] font-semibold text-brown">{title}</p>
        {description ? <p className="mt-2 text-sm leading-[1.9] text-brown/60">{description}</p> : null}
      </div>
      {action ? <div className="relative mt-1">{action}</div> : null}
    </div>
  )
}
