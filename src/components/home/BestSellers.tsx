'use client'

import Link from 'next/link'
import { ArrowRight, Flame } from 'lucide-react'
import { ProductCard } from '@/components/product/ProductCard'

interface Product {
  id: string; slug: string; name: string; price: number; discountPrice?: number | null
  thumbnailImage?: string | null; images: string; category: { name: string }
  rating: number; reviewCount: number; weight?: number | null; unit: string; stock: number
  isOrganic: boolean; isBestSeller: boolean; isNewArrival: boolean; isFeatured: boolean
}

function getFirstImage(images: string, thumbnail?: string | null) {
  if (thumbnail) return thumbnail
  try { const parsed = JSON.parse(images); return parsed[0] || '' } catch { return '' }
}

export function BestSellers({ products }: { products: Product[] }) {
  return (
    <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
      <div className="container mx-auto px-4">
        <div className="section-header">
          <span className="section-badge"><Flame className="w-4 h-4 text-orange-500" /> Trending Now</span>
          <h2 className="section-title">Best Sellers</h2>
          <p className="section-subtitle">Our customers' absolute favorites. Try them today!</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} id={product.id} slug={product.slug} name={product.name}
              price={product.price} discountPrice={product.discountPrice}
              image={getFirstImage(product.images, product.thumbnailImage)}
              category={product.category.name} rating={product.rating} reviewCount={product.reviewCount}
              weight={product.weight} unit={product.unit} stock={product.stock}
              isOrganic={product.isOrganic} isBestSeller={product.isBestSeller}
              isNewArrival={product.isNewArrival} isFeatured={product.isFeatured} />
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <Link href="/shop?bestseller=true" className="btn-farm">View All Best Sellers <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </section>
  )
}
