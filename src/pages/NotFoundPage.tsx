import { Flame } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { toPersianDigits } from '@/lib/utils'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-cream px-5 pt-24">
      <div className="text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-porcelain text-gold-deep">
          <Flame className="h-6 w-6 animate-flicker" strokeWidth={1.4} />
        </span>
        <p className="mt-6 font-display text-[4rem] leading-none tracking-[0.2em] text-brown/20">
          {toPersianDigits(404)}
        </p>
        <h1 className="mt-2 text-xl font-semibold text-brown">این صفحه روشن نیست</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-[1.95] text-brown/55">
          نشانی وارد شده وجود ندارد یا صفحه جابه‌جا شده است. از خانه یا فروشگاه ادامه دهید.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/" size="md">
            صفحه اصلی
          </Button>
          <Button to="/shop" size="md" variant="outline">
            فروشگاه
          </Button>
        </div>
      </div>
    </div>
  )
}
