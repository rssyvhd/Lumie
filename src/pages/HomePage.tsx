import { Hero } from '@/components/home/Hero'
import { FeaturedCategories } from '@/components/home/FeaturedCategories'
import { BestSellers } from '@/components/home/BestSellers'
import { BrandStory } from '@/components/home/BrandStory'
import { SpecialCollection } from '@/components/home/SpecialCollection'
import { ReviewsSection } from '@/components/home/ReviewsSection'
import { Newsletter } from '@/components/home/Newsletter'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <BestSellers />
      <BrandStory />
      <SpecialCollection />
      <ReviewsSection />
      <Newsletter />
    </>
  )
}
