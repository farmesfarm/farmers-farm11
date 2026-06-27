'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart, Star, Zap, Eye } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'

interface ProductCardProps {
  id: string
  slug: string
  name: string
  price: number
  discountPrice?: number | null
  image: string
  category: string
  rating: number
  reviewCount: number
  weight?: number | null
  unit: string
  stock: number
  isOrganic?: boolean
  isBestSeller?: boolean
  isNewArrival?: boolean
  isFeatured?: boolean
}

export function ProductCard(props: ProductCardProps) {
  const {
    id, slug, name, price, discountPrice, image, category,
    rating, reviewCount, weight, unit, stock,
    isOrganic, isBestSeller, isNewArrival
  } = props

  const [imgError, setImgError] = useState(false)
  const addItem = useCartStore((s) => s.addItem)
  const toggleItem = useWishlistStore((s) => s.toggleItem)
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(id))

  const discountPercent = discountPrice
    ? Math.round(((price - discountPrice) / price) * 100)
    : 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id, name, price, discountPrice, stock,
      image: image || '/placeholder.jpg',
      weight: weight ?? null,
      unit,
      categoryName: category,
    })
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    toggleItem({ id, name, price, discountPrice, image, categoryName: category, rating, slug })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="product-card relative group"
    >
      <div className="block h-full flex flex-col">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-farm-bg">
          <Link href={`/product/${slug}`} className="absolute inset-0 z-0">
            <Image
            src={imgError ? 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400' : (image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400')}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
          </Link>

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1.5 pointer-events-none z-10">
            {discountPercent > 0 && (
              <span className="badge-discount">{discountPercent}% OFF</span>
            )}
            {isOrganic && (
              <span className="badge-organic">🌿 Organic</span>
            )}
            {isNewArrival && (
              <span className="badge-new">✨ New</span>
            )}
            {isBestSeller && (
              <span className="badge-bestseller">🔥 Best Seller</span>
            )}
          </div>

          {/* Stock badge */}
          {stock <= 10 && stock > 0 && (
            <div className="absolute top-2 right-2 bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              Only {stock} left
            </div>
          )}
          {stock === 0 && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">Out of Stock</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="absolute bottom-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 z-20">
            <button
              onClick={handleWishlist}
              className={`w-8 h-8 rounded-full shadow-md flex items-center justify-center transition-all ${
                isInWishlist ? 'bg-red-500 text-white' : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-500'
              }`}
              aria-label="Add to wishlist"
            >
              <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-white' : ''}`} />
            </button>
            <Link
              href={`/product/${slug}`}
              className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:bg-primary-50 hover:text-primary-600 transition-all"
              aria-label="Quick view"
              onClick={(e) => e.stopPropagation()}
            >
              <Eye className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col relative z-10">
          <p className="text-xs text-primary-500 font-semibold uppercase tracking-wide mb-1">{category}</p>
          <Link href={`/product/${slug}`} className="hover:text-primary-600 transition-colors">
            <h3 className="font-display font-semibold text-farm-dark text-sm leading-tight mb-2 line-clamp-2">
              {name}
            </h3>
          </Link>

          {/* Weight */}
          {weight && (
            <p className="text-xs text-muted-foreground mb-2">
              {weight} {unit}
            </p>
          )}

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">({reviewCount})</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-lg font-bold text-farm-green-600">
              ₹{(discountPrice ?? price).toFixed(0)}
            </span>
            {discountPrice && (
              <span className="price-original">₹{price.toFixed(0)}</span>
            )}
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            disabled={stock === 0}
            className={`w-full py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
              stock === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-primary-500 hover:bg-primary-600 text-white shadow-farm hover:shadow-farm-lg active:scale-95'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            {stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </motion.div>
  )
}
