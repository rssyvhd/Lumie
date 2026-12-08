import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { toPersianDigits } from '@/lib/utils'

interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label?: string
  className?: string
}

export function QuantityStepper({ value, onChange, min = 1, max = 10, label = 'تعداد', className }: QuantityStepperProps) {
  return (
    <div className={cn('inline-flex items-center gap-1 rounded-full border border-brown/15 bg-porcelain p-1', className)}>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`افزایش ${label}`}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-brown/70 transition-colors hover:bg-brown/5 hover:text-brown disabled:opacity-40"
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
      </button>
      <span aria-live="polite" className="min-w-8 text-center text-sm font-medium tabular-nums text-brown">
        {toPersianDigits(value)}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`کاهش ${label}`}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-brown/70 transition-colors hover:bg-brown/5 hover:text-brown disabled:opacity-40"
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={1.8} />
      </button>
    </div>
  )
}
