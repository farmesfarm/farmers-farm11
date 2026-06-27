'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Star, Minus, Plus, ArrowLeft, Package, Truck, Shield, Leaf } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { ProductCard } from '@/components/product/ProductCard'
import toast from 'react-hot-toast'

export default function ProductPage() {
  const params = useParams()
  const slug = params?.slug as string

  const [product, setProduct] = useState<any>(null)
  const [related, setRelated] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  const addItem = useCartStore((s) => s.addItem)
  const { toggleItem, isInWishlist } = useWishlistStore()

  useEffect(() => {
    if (!slug) return
    fetch(`/api/products/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        setProduct(data.product)
        setRelated(data.related || [])
      })
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen bg-farm-bg py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="skeleton aspect-square rounded-2xl" />
            <div className="space-y-4">
              <div className="skeleton h-6 w-1/4 rounded" />
              <div className="skeleton h-8 w-3/4 rounded" />
              <div className="skeleton h-4 w-full rounded" />
              <div className="skeleton h-4 w-2/3 rounded" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-farm-bg flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🌿</div>
          <h1 className="text-2xl font-bold text-farm-dark mb-2">Product Not Found</h1>
          <Link href="/shop" className="btn-farm mt-4 inline-flex">Back to Shop</Link>
        </div>
      </div>
    )
  }

  const images: string[] = (() => {
    try {
      const parsed = JSON.parse(product.images)
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : [product.thumbnailImage || '']
    } catch {
      return [product.thumbnailImage || '']
    }
  })()

  const currentImage = images[selectedImage] || images[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600'
  const discountPercent = product.discountPrice ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : 0
  const finalPrice = product.discountPrice ?? product.price
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      discountPrice: product.discountPrice,
      image: currentImage,
      weight: product.weight,
      unit: product.unit,
      stock: product.stock,
      categoryName: product.category?.name,
    })
    // addItem already shows toast
  }

  const handleWishlist = () => {
    toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      discountPrice: product.discountPrice,
      image: currentImage,
      categoryName: product.category?.name,
      rating: product.rating,
      slug: product.slug,
    })
    toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist! ❤️')
  }

  return (
    <div className="min-h-screen bg-farm-bg py-6">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-primary-600">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-primary-600">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category?.slug}`} className="hover:text-primary-600">{product.category?.name}</Link>
          <span>/</span>
          <span className="text-farm-dark font-medium line-clamp-1">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          {/* Images */}
          <div className="space-y-3">
            <motion.div
              className="relative aspect-square rounded-2xl overflow-hidden bg-white shadow-card"
              layoutId={`product-${product.id}`}
            >
              <Image
                src={currentImage}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {discountPercent > 0 && (
                <span className="absolute top-4 left-4 badge-discount text-sm px-3 py-1">{discountPercent}% OFF</span>
              )}
              {product.isOrganic && (
                <span className="absolute top-4 right-4 badge-organic text-xs px-2.5 py-1">🌿 Organic</span>
              )}
            </motion.div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-primary-500 scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <Image src={img} alt={`View ${i + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-5">
            <div>
              <p className="text-sm text-primary-500 font-semibold uppercase tracking-wide mb-1">{product.category?.name}</p>
              <h1 className="text-3xl font-display font-bold text-farm-dark leading-tight">{product.name}</h1>
              {product.shortDesc && (
                <p className="text-muted-foreground mt-2">{product.shortDesc}</p>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-primary-600">₹{finalPrice.toFixed(0)}</span>
              {product.discountPrice && (
                <>
                  <span className="price-original text-lg">₹{product.price.toFixed(0)}</span>
                  <span className="badge-discount px-2.5 py-1">Save ₹{(product.price - product.discountPrice).toFixed(0)}</span>
                </>
              )}
            </div>

            {/* Weight / Unit */}
            {product.weight && (
              <div className="inline-flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-full text-sm font-medium text-gray-700">
                <Package className="w-3.5 h-3.5" />
                {product.weight} {product.unit}
              </div>
            )}

            {/* Stock status */}
            <div>
              {product.stock === 0 ? (
                <span className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-xl text-sm font-medium">
                  Out of Stock
                </span>
              ) : product.stock <= 10 ? (
                <span className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-xl text-sm font-medium">
                  Only {product.stock} left in stock — Order soon!
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-xl text-sm font-medium">
                  <div className="w-2 h-2 rounded-full bg-green-500" /> In Stock
                </span>
              )}
            </div>

            {/* Quantity + Add to Cart */}
            {product.stock > 0 && (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 border border-border rounded-xl p-1">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-all">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-bold">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-all">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 btn-farm text-base py-3"
                >
                  <ShoppingCart className="w-5 h-5" /> Add to Cart
                </button>
                <button
                  onClick={handleWishlist}
                  className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${inWishlist ? 'border-red-300 bg-red-50 text-red-500' : 'border-border hover:border-red-300 hover:bg-red-50 hover:text-red-500 text-gray-500'}`}
                >
                  <Heart className={`w-5 h-5 ${inWishlist ? 'fill-red-500' : ''}`} />
                </button>
              </div>
            )}

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: <Truck className="w-4 h-4" />, label: 'Free delivery above ₹500' },
                { icon: <Shield className="w-4 h-4" />, label: '100% quality guarantee' },
                { icon: <Leaf className="w-4 h-4" />, label: 'Farm fresh, no chemicals' },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-center gap-1.5 text-center bg-primary-50 rounded-xl p-3">
                  <div className="text-primary-500">{b.icon}</div>
                  <p className="text-[10px] text-primary-700 font-medium leading-tight">{b.label}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl shadow-card p-5">
              <h3 className="font-display font-semibold text-farm-dark mb-3">About this product</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
            </div>
          </div>
        </div>

        {/* Reviews */}
        {product.reviews && product.reviews.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-display font-bold text-farm-dark mb-6">Customer Reviews</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.reviews.map((review: any) => (
                <div key={review.id} className="bg-white rounded-2xl shadow-card p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center font-bold text-primary-700 text-sm">
                      {review.user?.name?.[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-farm-dark text-sm">{review.user?.name}</p>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                  {review.title && <p className="font-semibold text-farm-dark text-sm mb-1">{review.title}</p>}
                  <p className="text-muted-foreground text-sm">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className="text-2xl font-display font-bold text-farm-dark mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p: any) => (
                <ProductCard
                  key={p.id}
                  id={p.id}
                  slug={p.slug}
                  name={p.name}
                  price={p.price}
                  discountPrice={p.discountPrice}
                  image={p.thumbnailImage || ((() => { try { return JSON.parse(p.images)[0] } catch { return '' } })())}
                  category={p.category?.name}
                  rating={p.rating}
                  reviewCount={p.reviewCount}
                  weight={p.weight}
                  unit={p.unit}
                  stock={p.stock}
                  isOrganic={p.isOrganic}
                  isBestSeller={p.isBestSeller}
                  isNewArrival={p.isNewArrival}
                  isFeatured={p.isFeatured}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
