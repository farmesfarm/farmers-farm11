'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface Category {
  id: string
  name: string
  slug: string
  image?: string | null
  icon?: string | null
  description?: string | null
}

export function CategoriesSection({ categories }: { categories: Category[] }) {
  return (
    <section className="py-16 bg-farm-bg">
      <div className="container mx-auto px-4">
        <div className="section-header">
          <span className="section-badge">🛒 Browse by Category</span>
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">
            From farm-fresh vegetables to pure organic products — everything you need
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-white border border-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all"
              >
                {/* Category Image */}
                <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden bg-farm-mint group-hover:scale-105 transition-transform">
                  {cat.image ? (
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      {cat.icon || '🥬'}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="font-display font-semibold text-farm-dark text-sm md:text-base group-hover:text-primary-600 transition-colors">
                    {cat.name}
                  </h3>
                  {cat.description && (
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1 hidden md:block">
                      {cat.description}
                    </p>
                  )}
                </div>

                <span className="text-xs font-medium text-primary-500 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Shop now <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link href="/shop" className="btn-farm-outline">
            View All Categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
