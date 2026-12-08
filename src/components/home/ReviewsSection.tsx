import { Star } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { EmptyState } from '@/components/ui/EmptyState'
import { toPersianDigits } from '@/lib/utils'

export interface Review {
  id: string
  author: string
  rating: number
  body: string
  date: string
  productName: string
}

/**
 * Reviews are only ever rendered from real, stored records. Until the
 * Supabase `reviews` table is connected the list stays empty on purpose —
 * no invented testimonials are shown.
 */
const reviews: Review[] = []

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`امتیاز ${toPersianDigits(rating)} از ۵`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={index < Math.round(rating) ? 'h-3.5 w-3.5 fill-gold text-gold' : 'h-3.5 w-3.5 text-brown/20'}
          strokeWidth={1.4}
        />
      ))}
    </div>
  )
}

export function ReviewsSection() {
  return (
    <section className="bg-porcelain py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="تجربه مهمانان"
            title="نور، از نگاه کسانی که روشنش کرده‌اند"
            description="نظرهای ثبت‌شده روی محصولات، پس از تأیید در این بخش نمایش داده می‌شوند."
            align="center"
          />
        </Reveal>

        <div className="mt-12">
          {reviews.length === 0 ? (
            <Reveal>
              <EmptyState
                className="mx-auto max-w-3xl"
                title="هنوز نظری ثبت نشده است"
                description="لومیه هیچ نظر ساختگی نمایش نمی‌دهد. به‌زودی می‌توانید تجربه‌تان از هر شمع را ثبت کنید و این فضا با روایت‌های واقعی پر شود."
                action={
                  <span className="inline-flex items-center gap-2 rounded-full border border-brown/15 px-4 py-2 text-xs text-brown/50">
                    ثبت نظر — پس از اتصال به حساب کاربری فعال می‌شود
                  </span>
                }
              />
            </Reveal>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review, index) => (
                <Reveal key={review.id} delay={index * 80}>
                  <article className="flex h-full flex-col rounded-2xl border border-brown/10 bg-cream/60 p-6">
                    <Stars rating={review.rating} />
                    <p className="mt-4 flex-1 text-[0.9rem] leading-[2] text-brown/75">{review.body}</p>
                    <div className="mt-6 border-t border-brown/10 pt-4">
                      <p className="text-sm font-medium text-brown">{review.author}</p>
                      <p className="mt-0.5 text-[0.7rem] text-brown/45">
                        {review.productName} · {review.date}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
