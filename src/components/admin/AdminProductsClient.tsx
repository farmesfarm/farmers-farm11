'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Plus, Search, Edit, Trash2, Eye, Package, Filter } from 'lucide-react'
import toast from 'react-hot-toast'

interface Product {
  id: string
  name: string
  price: number
  discountPrice: number | null
  stock: number
  isActive: boolean
  isFeatured: boolean
  isOrganic: boolean
  thumbnailImage: string | null
  images: string
  category: { name: string }
  rating: number
  soldCount: number
}

interface Props {
  products: Product[]
  total: number
  page: number
  search: string
}

export function AdminProductsClient({ products, total, page, search: initialSearch }: Props) {
  const router = useRouter()
  const [search, setSearch] = useState(initialSearch)
  const [deleting, setDeleting] = useState<string | null>(null)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    router.push(`/admin/products?search=${encodeURIComponent(search)}`)
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This action cannot be undone.`)) return
    setDeleting(id)
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Product deleted')
        router.refresh()
      } else {
        toast.error('Failed to delete product')
      }
    } catch {
      toast.error('Something went wrong')
    }
    setDeleting(null)
  }

  const getFirstImage = (images: string, thumbnail?: string | null) => {
    if (thumbnail) return thumbnail
    try { const p = JSON.parse(images); return p[0] || '' } catch { return '' }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-farm-dark">Products</h1>
          <p className="text-muted-foreground text-sm">{total} total products</p>
        </div>
        <Link href="/admin/products/new" className="btn-farm text-sm px-5 py-2.5">
          <Plus className="w-4 h-4" /> Add Product
        </Link>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl shadow-card p-4 flex flex-wrap gap-3">
        <form onSubmit={handleSearch} className="flex-1 min-w-[240px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
          />
        </form>
        <Link href="/admin/products/new" className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-primary-300 text-primary-600 text-sm font-medium hover:bg-primary-50">
          <Filter className="w-4 h-4" /> Filter
        </Link>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-gray-50">
                <th className="text-left p-4 text-sm font-semibold text-gray-600">Product</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-600 hidden md:table-cell">Category</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-600">Price</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-600 hidden sm:table-cell">Stock</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-600 hidden lg:table-cell">Status</th>
                <th className="text-right p-4 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center">
                    <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-muted-foreground">No products found</p>
                    <Link href="/admin/products/new" className="btn-farm mt-4 inline-flex text-sm">Add your first product</Link>
                  </td>
                </tr>
              ) : products.map((product) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-farm-bg flex-shrink-0">
                        {getFirstImage(product.images, product.thumbnailImage) ? (
                          <Image
                            src={getFirstImage(product.images, product.thumbnailImage)}
                            alt={product.name}
                            width={48} height={48}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-2xl">📦</div>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-farm-dark text-sm line-clamp-1">{product.name}</p>
                        <div className="flex gap-1 mt-0.5">
                          {product.isFeatured && <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full">Featured</span>}
                          {product.isOrganic && <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">Organic</span>}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    <span className="text-sm text-muted-foreground">{product.category.name}</span>
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="font-semibold text-farm-dark text-sm">₹{(product.discountPrice || product.price).toFixed(0)}</p>
                      {product.discountPrice && <p className="text-xs text-muted-foreground line-through">₹{product.price.toFixed(0)}</p>}
                    </div>
                  </td>
                  <td className="p-4 hidden sm:table-cell">
                    <span className={`text-sm font-medium ${product.stock === 0 ? 'text-red-600' : product.stock <= 10 ? 'text-orange-600' : 'text-green-600'}`}>
                      {product.stock === 0 ? 'Out of Stock' : `${product.stock} units`}
                    </span>
                  </td>
                  <td className="p-4 hidden lg:table-cell">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${product.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {product.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/product/${product.id}`} target="_blank"
                        className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-all" title="View">
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link href={`/admin/products/${product.id}/edit`}
                        className="p-2 rounded-lg text-blue-500 hover:bg-blue-50 transition-all" title="Edit">
                        <Edit className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id, product.name)}
                        disabled={deleting === product.id}
                        className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-all disabled:opacity-50" title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {total > 15 && (
          <div className="p-4 border-t border-border flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {Math.min((page - 1) * 15 + 1, total)}–{Math.min(page * 15, total)} of {total}
            </p>
            <div className="flex gap-2">
              {page > 1 && (
                <Link href={`/admin/products?page=${page - 1}&search=${search}`}
                  className="px-3 py-1.5 rounded-lg border border-border text-sm hover:bg-gray-50">← Prev</Link>
              )}
              {page * 15 < total && (
                <Link href={`/admin/products?page=${page + 1}&search=${search}`}
                  className="px-3 py-1.5 rounded-lg border border-border text-sm hover:bg-gray-50">Next →</Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
