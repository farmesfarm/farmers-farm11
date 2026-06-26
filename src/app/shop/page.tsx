import { Suspense } from 'react'
import { ShopContent } from '@/components/shop/ShopContent'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shop Fresh Products',
  description: 'Browse all fresh vegetables, fruits, grains, dairy, spices and organic products at Farmers Farm.',
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined }
}) {
  return (
    <div className="min-h-screen bg-farm-bg">
      <div className="bg-hero-gradient text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-3">Our Products</h1>
          <p className="text-white/80 text-lg">Fresh from farm, delivered to your door</p>
        </div>
      </div>
      <Suspense fallback={<div className="container mx-auto px-4 py-8 text-center text-muted-foreground">Loading products...</div>}>
        <ShopContent searchParams={searchParams} />
      </Suspense>
    </div>
  )
}
