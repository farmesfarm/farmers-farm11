'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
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

const benefits = ['No Pesticides or Chemicals', 'Certified Organic Farms', 'Sustainably Grown', 'Higher Nutritional Value', 'Better Taste & Freshness', 'Supports Local Farmers']

export function OrganicSection({ products }: { products: Product[] }) {
  return (
    <section className="py-16 bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-4">
        {/* Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-hero-gradient p-8 md:p-14 mb-14 text-white"
        >
          <div className="absolute inset-0 farm-pattern opacity-10" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                🌿 100% Certified Organic
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 leading-tight">
                Pure Organic,<br /><span className="text-farm-pale-green">Pure Health</span>
              </h2>
              <p className="text-white/80 mb-6 leading-relaxed">
                Grown without synthetic pesticides or fertilizers. Our organic products are certified and tested for your family's safety.
              </p>
              <div className="grid grid-cols-2 gap-2 mb-8">
                {benefits.map(b => (
                  <div key={b} className="flex items-center gap-2 text-sm text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-farm-pale-green flex-shrink-0" />
                    {b}
                  </div>
                ))}
              </div>
              <Link href="/shop?category=organic" className="inline-flex items-center gap-2 bg-white text-farm-dark font-bold px-7 py-3.5 rounded-xl hover:bg-green-50 transition-all shadow-xl">
                Shop Organic <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="hidden md:flex items-center justify-center">
              <div className="relative w-72 h-72">
                <Image src="https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=600" alt="Organic products" fill className="object-cover rounded-2xl" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Products */}
        <div className="section-header">
          <h2 className="section-title">Organic Products</h2>
          <p className="section-subtitle">Nature's finest, certified organic and chemical-free</p>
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
      </div>
    </section>
  )
}
