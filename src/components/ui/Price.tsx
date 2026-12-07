import { formatNumber, formatToman, discountPercent } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface PriceProps {
  price: number
  compareAtPrice?: number
  size?: 'sm' | 'md' | 'lg'
  tone?: 'light' | 'dark'
  className?: string
  showDiscountBadge?: boolean
}

export function Price({ price, compareAtPrice, size = 'md', tone = 'light', className, showDiscountBadge }: PriceProps) {
  const off = discountPercent(price, compareAtPrice)
  const dark = tone === 'dark'

  const amountClass =
    size === 'lg' ? 'text-xl font-semibold' : size === 'sm' ? 'text-[0.85rem] font-medium' : 'text-[1rem] font-semibold'

  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-3 gap-y-1', className)}>
      <span className={cn(amountClass, dark ? 'text-cream' : 'text-brown')}>{formatToman(price)}</span>
      {off ? (
        <>
          <span className={cn('text-xs line-through', dark ? 'text-cream/45' : 'text-brown/40')}>
            {formatNumber(compareAtPrice as number)}
          </span>
          {showDiscountBadge ? (
            <span className="rounded-full bg-ember/15 px-2 py-0.5 text-[0.7rem] font-medium text-ember">
              {formatNumber(off)}٪ تخفیف
            </span>
          ) : null}
        </>
      ) : null}
    </div>
  )
}
