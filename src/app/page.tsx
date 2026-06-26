import { HeroSection } from '@/components/home/HeroSection'
import { CategoriesSection } from '@/components/home/CategoriesSection'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { BestSellers } from '@/components/home/BestSellers'
import { NewArrivals } from '@/components/home/NewArrivals'
import { OrganicSection } from '@/components/home/OrganicSection'
import { DiscountBanner } from '@/components/home/DiscountBanner'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { Testimonials } from '@/components/home/Testimonials'
import { DeliveryFeatures } from '@/components/home/DeliveryFeatures'
import { NewsletterSection } from '@/components/home/NewsletterSection'
import { prisma } from '@/lib/prisma'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Farmers Farm — Fresh from Farm to Your Door',
  description: 'Shop fresh vegetables, fruits, grains, dairy, spices and organic products. Farm-fresh quality delivered fast.',
}

async function getHomeData() {
  const [
    categories,
    featuredProducts,
    bestSellers,
    newArrivals,
    organicProducts,
  ] = await Promise.all([
    prisma.category.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' }, take: 8 }),
    prisma.product.findMany({ where: { isFeatured: true, isActive: true }, include: { category: true }, take: 8 }),
    prisma.product.findMany({ where: { isBestSeller: true, isActive: true }, include: { category: true }, take: 8 }),
    prisma.product.findMany({ where: { isNewArrival: true, isActive: true }, include: { category: true }, take: 8 }),
    prisma.product.findMany({ where: { isOrganic: true, isActive: true }, include: { category: true }, take: 8 }),
  ])

  return { categories, featuredProducts, bestSellers, newArrivals, organicProducts }
}

export default async function HomePage() {
  const { categories, featuredProducts, bestSellers, newArrivals, organicProducts } = await getHomeData()

  return (
    <div className="min-h-screen">
      <HeroSection />
      <DeliveryFeatures />
      <CategoriesSection categories={categories} />
      <FeaturedProducts products={featuredProducts} />
      <DiscountBanner />
      <BestSellers products={bestSellers} />
      <WhyChooseUs />
      <NewArrivals products={newArrivals} />
      <OrganicSection products={organicProducts} />
      <Testimonials />
      <NewsletterSection />
    </div>
  )
}
