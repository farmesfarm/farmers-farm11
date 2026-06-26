'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Filter, SlidersHorizontal, X, ChevronDown, Search, Grid3X3, List } from 'lucide-react'
import { ProductCard } from '@/components/product/ProductCard'
import { useDebounce } from '@/hooks/useDebounce'

interface Product {
  id: string; slug: string; name: string; price: number; discountPrice?: number | null
  thumbnailImage?: string | null; images: string; category: { id: string; name: string; slug: string }
  rating: number; reviewCount: number; weight?: number | null; unit: string; stock: number
  isOrganic: boolean; isBestSeller: boolean; isNewArrival: boolean; isFeatured: boolean
}

interface Category {
  id: string; name: string; slug: string; _count: { products: number }
}

interface ShopContentProps {
  searchParams: { [key: string]: string | undefined }
}

export function ShopContent({ searchParams }: ShopContentProps) {
  const router = useRouter()
  const params = useSearchParams()

  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const [search, setSearch] = useState(searchParams.search || '')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.category || '')
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [sortBy, setSortBy] = useState(searchParams.sort || 'createdAt')
  const [page, setPage] = useState(1)
  const [showOrganic, setShowOrganic] = useState(false)
  const [showBestSeller, setShowBestSeller] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const debouncedSearch = useDebounce(search, 400)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const qs = new URLSearchParams()
      if (debouncedSearch) qs.set('search', debouncedSearch)
      if (selectedCategory) qs.set('category', selectedCategory)
      if (sortBy) qs.set('sort', sortBy)
      if (showOrganic) qs.set('organic', 'true')
      if (showBestSeller) qs.set('bestseller', 'true')
      qs.set('page', page.toString())
      qs.set('limit', '12')

      const res = await fetch(`/api/products?${qs.toString()}`)
      const data = await res.json()
      setProducts(data.products || [])
      setTotal(data.total || 0)
    } catch {
      setProducts([])
    }
    setLoading(false)
  }, [debouncedSearch, selectedCategory, sortBy, showOrganic, showBestSeller, page])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch('/api/categories')
      const data = await res.json()
      setCategories(data.categories || [])
    }
    fetchCategories()
  }, [])

  const clearFilters = () => {
    setSearch(''); setSelectedCategory(''); setSortBy('createdAt')
    setShowOrganic(false); setShowBestSeller(false); setPage(1)
  }

  const hasFilters = search || selectedCategory || showOrganic || showBestSeller

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className={`lg:w-64 flex-shrink-0 ${filtersOpen ? 'block' : 'hidden lg:block'}`}>
          <div className="bg-white rounded-2xl shadow-card p-6 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display font-semibold text-farm-dark text-lg">Filters</h3>
              {hasFilters && (
                <button onClick={clearFilters} className="text-xs text-red-500 hover:underline flex items-center gap-1">
                  <X className="w-3 h-3" /> Clear All
                </button>
              )}
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h4 className="font-semibold text-sm text-farm-dark mb-3">Categories</h4>
              <div className="space-y-2">
                <button
                  onClick={() => { setSelectedCategory(''); setPage(1) }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${!selectedCategory ? 'bg-primary-100 text-primary-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  All Products
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => { setSelectedCategory(cat.slug); setPage(1) }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex justify-between items-center ${selectedCategory === cat.slug ? 'bg-primary-100 text-primary-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    {cat.name}
                    <span className="text-xs text-muted-foreground">({cat._count.products})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="mb-6 space-y-3">
              <h4 className="font-semibold text-sm text-farm-dark mb-3">Special</h4>
              {[
                { label: '🌿 Organic Only', value: showOrganic, setter: setShowOrganic },
                { label: '🔥 Best Sellers', value: showBestSeller, setter: setShowBestSeller },
              ].map(({ label, value, setter }) => (
                <label key={label} className="flex items-center gap-3 cursor-pointer">
                  <div
                    onClick={() => { setter(!value); setPage(1) }}
                    className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer ${value ? 'bg-primary-500' : 'bg-gray-200'}`}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${value ? 'left-5' : 'left-0.5'}`} />
                  </div>
                  <span className="text-sm text-gray-700">{label}</span>
                </label>
              ))}
            </div>

            {/* Price Range */}
            <div>
              <h4 className="font-semibold text-sm text-farm-dark mb-3">Price Range</h4>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>₹0</span>
                <div className="flex-1 h-1 bg-gray-200 rounded relative">
                  <div className="absolute inset-0 bg-primary-400 rounded" />
                </div>
                <span>₹2000</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">₹{priceRange[0]} – ₹{priceRange[1]}</p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="bg-white rounded-2xl shadow-card p-4 mb-6 flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1) }}
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={e => { setSortBy(e.target.value); setPage(1) }}
              className="px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 bg-white"
            >
              <option value="createdAt">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="soldCount">Most Popular</option>
            </select>

            {/* View Mode */}
            <div className="flex items-center gap-1 border border-border rounded-xl p-1">
              <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-lg ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-400'}`}>
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-lg ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-gray-400'}`}>
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-sm"
            >
              <Filter className="w-4 h-4" /> Filters
            </button>

            <p className="text-sm text-muted-foreground ml-auto">{total} products</p>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-card">
                  <div className="skeleton aspect-square" />
                  <div className="p-4 space-y-2">
                    <div className="skeleton h-3 w-1/3 rounded" />
                    <div className="skeleton h-4 w-3/4 rounded" />
                    <div className="skeleton h-3 w-1/2 rounded" />
                    <div className="skeleton h-10 rounded-xl" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🌱</div>
              <h3 className="text-xl font-semibold text-farm-dark mb-2">No products found</h3>
              <p className="text-muted-foreground mb-6">Try adjusting your filters or search term</p>
              <button onClick={clearFilters} className="btn-farm">Clear Filters</button>
            </div>
          ) : (
            <>
              <div className={`grid gap-4 md:gap-6 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    slug={product.slug}
                    name={product.name}
                    price={product.price}
                    discountPrice={product.discountPrice}
                    image={product.thumbnailImage || ((() => { try { return JSON.parse(product.images)[0] || '' } catch { return '' } })())}
                    category={product.category.name}
                    rating={product.rating}
                    reviewCount={product.reviewCount}
                    weight={product.weight}
                    unit={product.unit}
                    stock={product.stock}
                    isOrganic={product.isOrganic}
                    isBestSeller={product.isBestSeller}
                    isNewArrival={product.isNewArrival}
                    isFeatured={product.isFeatured}
                  />
                ))}
              </div>

              {/* Pagination */}
              {total > 12 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: Math.ceil(total / 12) }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`w-10 h-10 rounded-xl font-medium text-sm transition-all ${page === i + 1 ? 'bg-primary-500 text-white' : 'bg-white border border-border text-gray-600 hover:bg-primary-50'}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
