'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useCartStore } from '@/store/cartStore'
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag, Truck } from 'lucide-react'

export function CartContent() {
  const { items, removeItem, updateQuantity, getSubtotal, couponCode, couponDiscount, applyCoupon, removeCoupon, clearCart } = useCartStore()
  const [mounted, setMounted] = useState(false)
  const [couponInput, setCouponInput] = useState('')

  useEffect(() => {
    useCartStore.persist.rehydrate()
    setMounted(true)
  }, [])

  const subtotal = getSubtotal()
  const deliveryFee = subtotal >= 500 ? 0 : 50
  const total = Math.max(0, subtotal - couponDiscount + deliveryFee)

  const applyCouponCode = async () => {
    if (!couponInput.trim()) return
    try {
      const res = await fetch(`/api/coupons?code=${couponInput}&subtotal=${subtotal}`)
      const data = await res.json()
      if (data.valid) {
        applyCoupon(data.code, data.discount)
        setCouponInput('')
      } else {
        alert(data.error || 'Invalid coupon')
      }
    } catch {
      alert('Failed to apply coupon')
    }
  }

  if (!mounted) return null

  if (items.length === 0) {
    return (
      <div className="text-center py-24">
        <div className="text-8xl mb-6">🛒</div>
        <h2 className="text-2xl font-display font-bold text-farm-dark mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-8">Add fresh products from our shop!</p>
        <Link href="/shop" className="btn-farm">
          <ShoppingBag className="w-4 h-4" /> Shop Now
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Cart Items */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <h2 className="font-display font-bold text-farm-dark">{items.length} Items in Cart</h2>
            <button onClick={clearCart} className="text-sm text-red-500 hover:underline">Clear All</button>
          </div>
          <div className="divide-y divide-border">
            {items.map((item) => (
              <div key={item.id} className="p-5 flex gap-4">
                <Link href={`/product/${item.id}`} className="w-20 h-20 relative rounded-xl overflow-hidden flex-shrink-0 bg-farm-bg">
                  <Image
                    src={item.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200'}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.id}`} className="font-semibold text-farm-dark hover:text-primary-600 transition-colors line-clamp-1">
                    {item.name}
                  </Link>
                  {item.categoryName && (
                    <p className="text-xs text-primary-500 font-medium mt-0.5">{item.categoryName}</p>
                  )}
                  {item.weight && (
                    <p className="text-xs text-muted-foreground">{item.weight} {item.unit}</p>
                  )}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-lg border border-border flex items-center justify-center hover:bg-gray-50 transition-all"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center font-semibold text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-lg border border-border flex items-center justify-center hover:bg-gray-50 transition-all"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-farm-green-600">
                        ₹{((item.discountPrice ?? item.price) * item.quantity).toFixed(0)}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Coupon */}
        <div className="bg-white rounded-2xl shadow-card p-5 mt-4">
          <h3 className="font-display font-semibold text-farm-dark mb-3 flex items-center gap-2">
            <Tag className="w-4 h-4 text-primary-500" /> Have a coupon?
          </h3>
          {couponCode ? (
            <div className="flex items-center gap-3 bg-green-50 p-3 rounded-xl">
              <span className="text-green-700 font-medium text-sm flex-1">"{couponCode}" applied — ₹{couponDiscount} off!</span>
              <button onClick={removeCoupon} className="text-xs text-red-500 hover:underline">Remove</button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                placeholder="Enter coupon code"
                className="form-input flex-1 text-sm py-2.5"
              />
              <button onClick={applyCouponCode} className="px-5 py-2.5 bg-primary-500 text-white rounded-xl text-sm font-semibold hover:bg-primary-600 transition-all">
                Apply
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Order Summary */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-2xl shadow-card p-6 sticky top-24">
          <h2 className="text-lg font-display font-bold text-farm-dark mb-5">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(0)}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between text-green-600 font-medium">
                <span>Discount</span>
                <span>-₹{couponDiscount.toFixed(0)}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-600">
              <span className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5" /> Delivery
              </span>
              {deliveryFee === 0
                ? <span className="text-green-600 font-medium">FREE</span>
                : <span>₹{deliveryFee}</span>
              }
            </div>
            {subtotal < 500 && (
              <p className="text-xs text-primary-600 bg-primary-50 p-2.5 rounded-lg">
                Add ₹{(500 - subtotal).toFixed(0)} more for free delivery!
              </p>
            )}
            <div className="border-t border-border pt-3 flex justify-between font-bold text-farm-dark text-base">
              <span>Total</span>
              <span>₹{total.toFixed(0)}</span>
            </div>
          </div>

          <Link href="/checkout" className="btn-farm w-full mt-5 justify-center">
            Proceed to Checkout <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/shop" className="block text-center text-sm text-primary-600 hover:underline mt-3">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
