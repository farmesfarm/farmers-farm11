'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { useDropzone } from 'react-dropzone'
import Image from 'next/image'
import { Upload, X, Save, ArrowLeft, Plus, ImageIcon } from 'lucide-react'
import toast from 'react-hot-toast'

const productSchema = z.object({
  name: z.string().min(2, 'Name required'),
  slug: z.string().min(2, 'Slug required').regex(/^[a-z0-9-]+$/, 'Only lowercase letters, numbers, hyphens'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  shortDesc: z.string().optional(),
  categoryId: z.string().min(1, 'Category required'),
  price: z.coerce.number().min(1, 'Price required'),
  discountPrice: z.coerce.number().optional(),
  stock: z.coerce.number().min(0),
  lowStockAlert: z.coerce.number().min(1).default(10),
  weight: z.coerce.number().optional(),
  unit: z.string().default('kg'),
  isFeatured: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  isNewArrival: z.boolean().default(false),
  isOrganic: z.boolean().default(false),
  isSeasonal: z.boolean().default(false),
  isActive: z.boolean().default(true),
})

type ProductFormData = z.infer<typeof productSchema>

interface Category { id: string; name: string }
interface Props {
  categories: Category[]
  initialData?: any
}

export function ProductForm({ categories, initialData }: Props) {
  const router = useRouter()
  const [images, setImages] = useState<string[]>(
    initialData?.images ? (() => { try { return JSON.parse(initialData.images) } catch { return [] } })() : []
  )
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      ...initialData,
      isFeatured: initialData?.isFeatured || false,
      isBestSeller: initialData?.isBestSeller || false,
      isNewArrival: initialData?.isNewArrival || false,
      isOrganic: initialData?.isOrganic || false,
      isSeasonal: initialData?.isSeasonal || false,
      isActive: initialData?.isActive !== false,
    },
  })

  const name = watch('name')

  // Auto-generate slug from name
  const generateSlug = () => {
    const slug = name?.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim()
    setValue('slug', slug)
  }

  // Image upload via Cloudinary
  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return
    setUploading(true)
    
    for (const file of acceptedFiles) {
      try {
        const formData = new FormData()
        formData.append('file', file)
        
        const res = await fetch('/api/admin/upload', { method: 'POST', body: formData })
        if (res.ok) {
          const { url } = await res.json()
          setImages(prev => [...prev, url])
          toast.success('Image uploaded!')
        } else {
          // Fallback: use local URL for demo
          const url = URL.createObjectURL(file)
          setImages(prev => [...prev, url])
          toast.success('Image added (demo mode - connect Cloudinary for production)')
        }
      } catch {
        toast.error('Failed to upload image')
      }
    }
    setUploading(false)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 5,
    maxSize: 5 * 1024 * 1024,
  })

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
  }

  const onSubmit = async (data: ProductFormData) => {
    setSaving(true)
    try {
      const payload = {
        ...data,
        images: JSON.stringify(images),
        thumbnailImage: images[0] || null,
        nutritionInfo: JSON.stringify({}),
      }

      const url = initialData?.id ? `/api/admin/products/${initialData.id}` : '/api/admin/products'
      const method = initialData?.id ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        toast.success(initialData?.id ? 'Product updated!' : 'Product created!')
        router.push('/admin/products')
        router.refresh()
      } else {
        const err = await res.json()
        toast.error(err.error || 'Failed to save product')
      }
    } catch {
      toast.error('Something went wrong')
    }
    setSaving(false)
  }

  const toggleFields = [
    { name: 'isFeatured' as const, label: 'Featured', desc: 'Show on homepage featured section' },
    { name: 'isBestSeller' as const, label: 'Best Seller', desc: 'Show in best sellers' },
    { name: 'isNewArrival' as const, label: 'New Arrival', desc: 'Show in new arrivals' },
    { name: 'isOrganic' as const, label: 'Organic', desc: 'Certified organic product' },
    { name: 'isSeasonal' as const, label: 'Seasonal', desc: 'Seasonal product' },
    { name: 'isActive' as const, label: 'Active / Published', desc: 'Visible on store' },
  ]

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <button type="button" onClick={() => router.back()} className="p-2 rounded-xl border border-border hover:bg-gray-50">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1" />
        <button type="submit" disabled={saving} className="btn-farm text-sm px-6 py-2.5 disabled:opacity-70">
          {saving ? (
            <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</span>
          ) : (
            <span className="flex items-center gap-2"><Save className="w-4 h-4" /> Save Product</span>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Fields */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-2xl shadow-card p-6 space-y-4">
            <h2 className="font-display font-semibold text-farm-dark text-lg">Basic Information</h2>

            <div>
              <label className="form-label">Product Name *</label>
              <input {...register('name')} onBlur={generateSlug} className="form-input" placeholder="e.g. Fresh Farm Tomatoes" />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="form-label">URL Slug *</label>
              <div className="flex gap-2">
                <input {...register('slug')} className="form-input flex-1" placeholder="fresh-farm-tomatoes" />
                <button type="button" onClick={generateSlug} className="px-3 py-2 rounded-xl border border-border text-sm hover:bg-gray-50">
                  Auto
                </button>
              </div>
              {errors.slug && <p className="text-red-500 text-xs mt-1">{errors.slug.message}</p>}
            </div>

            <div>
              <label className="form-label">Short Description</label>
              <input {...register('shortDesc')} className="form-input" placeholder="Brief product summary" />
            </div>

            <div>
              <label className="form-label">Full Description *</label>
              <textarea {...register('description')} rows={4} className="form-input resize-none" placeholder="Detailed product description..." />
              {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
            </div>

            <div>
              <label className="form-label">Category *</label>
              <select {...register('categoryId')} className="form-input">
                <option value="">Select category...</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              {errors.categoryId && <p className="text-red-500 text-xs mt-1">{errors.categoryId.message}</p>}
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-white rounded-2xl shadow-card p-6 space-y-4">
            <h2 className="font-display font-semibold text-farm-dark text-lg">Pricing & Inventory</h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">Regular Price (₹) *</label>
                <input {...register('price')} type="number" step="0.01" className="form-input" placeholder="0.00" />
                {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
              </div>
              <div>
                <label className="form-label">Discount Price (₹)</label>
                <input {...register('discountPrice')} type="number" step="0.01" className="form-input" placeholder="0.00" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="form-label">Stock Quantity *</label>
                <input {...register('stock')} type="number" className="form-input" placeholder="0" />
              </div>
              <div>
                <label className="form-label">Low Stock Alert</label>
                <input {...register('lowStockAlert')} type="number" className="form-input" placeholder="10" />
              </div>
              <div>
                <label className="form-label">Unit</label>
                <select {...register('unit')} className="form-input">
                  <option value="kg">kg</option>
                  <option value="g">g</option>
                  <option value="L">L</option>
                  <option value="ml">ml</option>
                  <option value="piece">piece</option>
                  <option value="dozen">dozen</option>
                  <option value="pack">pack</option>
                </select>
              </div>
            </div>

            <div>
              <label className="form-label">Weight / Size</label>
              <div className="flex gap-2">
                <input {...register('weight')} type="number" step="0.1" className="form-input flex-1" placeholder="e.g. 500" />
                <span className="flex items-center px-3 py-2 bg-gray-50 border border-border rounded-xl text-sm text-muted-foreground">
                  {watch('unit')}
                </span>
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <h2 className="font-display font-semibold text-farm-dark text-lg mb-4">Product Images</h2>

            {/* Upload zone */}
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-300 hover:bg-gray-50'
              }`}
            >
              <input {...getInputProps()} />
              <Upload className={`w-10 h-10 mx-auto mb-3 ${isDragActive ? 'text-primary-500' : 'text-gray-400'}`} />
              <p className="font-medium text-gray-700 mb-1">
                {uploading ? 'Uploading...' : isDragActive ? 'Drop images here' : 'Drag & drop images, or click to select'}
              </p>
              <p className="text-sm text-muted-foreground">JPG, PNG, WebP up to 5MB each. Max 5 images.</p>
            </div>

            {/* Image previews */}
            {images.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mt-4">
                {images.map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-border group">
                    <Image src={img} alt={`Product ${i + 1}`} fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button type="button" onClick={() => removeImage(i)}
                        className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    {i === 0 && (
                      <span className="absolute top-1 left-1 bg-primary-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        Main
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status Toggles */}
          <div className="bg-white rounded-2xl shadow-card p-6 space-y-4">
            <h2 className="font-display font-semibold text-farm-dark text-lg">Product Status</h2>
            {toggleFields.map(({ name, label, desc }) => (
              <div key={name} className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-sm text-farm-dark">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    {...register(name)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-primary-500 peer-focus:ring-2 peer-focus:ring-primary-300 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                </label>
              </div>
            ))}
          </div>

          {/* Quick Tips */}
          <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
            <h4 className="font-semibold text-green-800 mb-3 text-sm">💡 Tips for Great Products</h4>
            <ul className="text-xs text-green-700 space-y-1.5">
              <li>• Add multiple high-quality images</li>
              <li>• Write detailed descriptions</li>
              <li>• Set competitive discount prices</li>
              <li>• Mark bestsellers to boost sales</li>
              <li>• Keep stock levels updated</li>
            </ul>
          </div>
        </div>
      </div>
    </form>
  )
}
