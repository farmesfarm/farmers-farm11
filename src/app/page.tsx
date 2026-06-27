import { HeroSection } from '@/components/home/HeroSection'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { DiscountBanner } from '@/components/home/DiscountBanner'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { Testimonials } from '@/components/home/Testimonials'
import { DeliveryFeatures } from '@/components/home/DeliveryFeatures'
import { NewsletterSection } from '@/components/home/NewsletterSection'
import { prisma } from '@/lib/prisma'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Farmer Farms — 7 AM Premium Gud Chai',
  description: 'Shop 7 AM Premium Gud Chai. No boiling, no sugar, ready in 10 seconds. Authentic taste without the hassle.',
}

async function getHomeData() {
  const [
    featuredProducts,
  ] = await Promise.all([
    prisma.product.findMany({ where: { isFeatured: true, isActive: true }, include: { category: true }, take: 8 }),
  ])

  return { featuredProducts }
}

export default async function HomePage() {
  const { featuredProducts } = await getHomeData()

  return (
    <div className="min-h-screen">
      <HeroSection />
      <DeliveryFeatures />
      <FeaturedProducts products={featuredProducts} />
      <DiscountBanner />
      <WhyChooseUs />
      <Testimonials />
      <NewsletterSection />
    </div>
  )
}
