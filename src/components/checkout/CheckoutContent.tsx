'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useCartStore, CartItem } from '@/store/cartStore'
import { ShoppingBag, MapPin, CreditCard, Truck, ChevronRight, Tag, Minus, Plus, Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const DELIVERY_FEE = 50
const FREE_DELIVERY_ABOVE = 500

export function CheckoutContent() {
  const router = useRouter()
  const { data: session } = useSession()
  const { items, getSubtotal, couponDiscount, couponCode, clearCart } = useCartStore()

  const [step, setStep] = useState<'cart' | 'address' | 'payment'>('cart')
  const [address, setAddress] = useState({
    name: session?.user?.name || '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
  })
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'ONLINE'>('COD')
  const [couponInput, setCouponInput] = useState('')
  const [loading, setLoading] = useState(false)

  const subtotal = getSubtotal()
  const deliveryFee = subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE
  const total = Math.max(0, subtotal - couponDiscount + deliveryFee)

  const { applyCoupon, removeCoupon, updateQuantity, removeItem } = useCartStore()

  const applyCouponCode = async () => {
    if (!couponInput.trim()) return
    try {
      const res = await fetch(`/api/coupons?code=${couponInput}&subtotal=${subtotal}`)
      const data = await res.json()
      if (data.valid) {
        applyCoupon(data.code, data.discount)
        setCouponInput('')
      } else {
        alert(data.error || 'Invalid coupon code')
      }
    } catch {
      alert('Failed to apply coupon')
    }
  }

  const placeOrder = async () => {
    if (!session) { router.push('/login?callbackUrl=/checkout'); return }
    if (items.length === 0) return
    if (!address.street || !address.city || !address.pincode) {
      alert('Please fill in your delivery address')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({
            id: i.id, name: i.name, price: i.price,
            discountPrice: i.discountPrice, quantity: i.quantity,
            image: i.image,
          })),
          address,
          paymentMethod,
          couponCode: couponCode || null,
          subtotal,
          discount: couponDiscount,
          deliveryFee,
          total,
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      clearCart()
      router.push(`/order-success?order=${data.orderNumber}`)
    } catch (err: any) {
      alert(err.message || 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0 && step === 'cart') {
    return (
      <div className="text-center py-20">
        <div className="text-7xl mb-4">🛒</div>
        <h2 className="text-2xl font-display font-bold text-farm-dark mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6">Add some fresh products to get started!</p>
        <Link href="/shop" className="btn-farm">Browse Products</Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left - Steps */}
      <div className="lg:col-span-2 space-y-6">
        {/* Step 1 - Cart Items */}
        <div className="bg-white rounded-2xl shadow-card p-6">
          <h2 className="text-lg font-display font-bold text-farm-dark mb-4 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary-500" />
            Cart Items ({items.length})
          </h2>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-3 rounded-xl border border-border">
                <div className="w-16 h-16 relative rounded-xl overflow-hidden flex-shrink-0 bg-farm-bg">
                  <Image src={item.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200'} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-farm-dark text-sm line-clamp-1">{item.name}</p>
                  <p className="text-primary-600 font-bold text-sm">₹{(item.discountPrice ?? item.price).toFixed(0)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 rounded-lg border border-border flex items-center justify-center hover:bg-gray-50 transition-all">
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-6 text-center font-semibold text-sm">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-lg border border-border flex items-center justify-center hover:bg-gray-50 transition-all">
                    <Plus className="w-3 h-3" />
                  </button>
                  <button onClick={() => removeItem(item.id)} className="w-7 h-7 rounded-lg text-red-400 hover:bg-red-50 flex items-center justify-center ml-1 transition-all">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon */}
          <div className="mt-4 pt-4 border-t border-border">
            {couponCode ? (
              <div className="flex items-center gap-3 bg-green-50 p-3 rounded-xl">
                <Tag className="w-4 h-4 text-green-600" />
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
                <button onClick={applyCouponCode} className="px-4 py-2.5 bg-primary-500 text-white rounded-xl text-sm font-semibold hover:bg-primary-600 transition-all">
                  Apply
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Step 2 - Address */}
        <div className="bg-white rounded-2xl shadow-card p-6">
          <h2 className="text-lg font-display font-bold text-farm-dark mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary-500" />
            Delivery Address
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Full Name *</label>
              <input value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} className="form-input" placeholder="Your full name" />
            </div>
            <div>
              <label className="form-label">Phone *</label>
              <input value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} className="form-input" placeholder="10-digit mobile number" />
            </div>
            <div className="md:col-span-2">
              <label className="form-label">Street Address *</label>
              <input value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} className="form-input" placeholder="House no., street, landmark" />
            </div>
            <div>
              <label className="form-label">City *</label>
              <input value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className="form-input" placeholder="City" />
            </div>
            <div>
              <label className="form-label">State *</label>
              <input value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} className="form-input" placeholder="State" />
            </div>
            <div>
              <label className="form-label">Pincode *</label>
              <input value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} className="form-input" placeholder="6-digit pincode" maxLength={6} />
            </div>
          </div>
        </div>

        {/* Step 3 - Payment */}
        <div className="bg-white rounded-2xl shadow-card p-6">
          <h2 className="text-lg font-display font-bold text-farm-dark mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary-500" />
            Payment Method
          </h2>
          <div className="space-y-3">
            <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'COD' ? 'border-primary-400 bg-primary-50' : 'border-border'}`}>
              <input type="radio" name="payment" value="COD" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} className="accent-primary-500" />
              <div>
                <p className="font-semibold text-farm-dark">Cash on Delivery</p>
                <p className="text-xs text-muted-foreground">Pay when your order arrives</p>
              </div>
              <span className="ml-auto text-2xl">💵</span>
            </label>
            <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'ONLINE' ? 'border-primary-400 bg-primary-50' : 'border-border'}`}>
              <input type="radio" name="payment" value="ONLINE" checked={paymentMethod === 'ONLINE'} onChange={() => setPaymentMethod('ONLINE')} className="accent-primary-500" />
              <div>
                <p className="font-semibold text-farm-dark">Online Payment</p>
                <p className="text-xs text-muted-foreground">UPI, Cards, Net Banking via Razorpay</p>
              </div>
              <span className="ml-auto text-2xl">💳</span>
            </label>
          </div>
        </div>
      </div>

      {/* Right - Order Summary */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-2xl shadow-card p-6 sticky top-24">
          <h2 className="text-lg font-display font-bold text-farm-dark mb-4">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal ({items.length} items)</span>
              <span>₹{subtotal.toFixed(0)}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Coupon Discount</span>
                <span>-₹{couponDiscount.toFixed(0)}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-600">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5" /> Delivery
              </span>
              <span>{deliveryFee === 0 ? <span className="text-green-600 font-medium">FREE</span> : `₹${deliveryFee}`}</span>
            </div>
            {subtotal < FREE_DELIVERY_ABOVE && (
              <p className="text-xs text-primary-600 bg-primary-50 p-2.5 rounded-lg">
                🚚 Add ₹{(FREE_DELIVERY_ABOVE - subtotal).toFixed(0)} more for FREE delivery!
              </p>
            )}
            <div className="border-t border-border pt-3 flex justify-between font-bold text-farm-dark text-base">
              <span>Total</span>
              <span>₹{total.toFixed(0)}</span>
            </div>
          </div>

          <button
            onClick={placeOrder}
            disabled={loading || items.length === 0}
            className="w-full mt-6 btn-farm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Placing Order...
              </span>
            ) : (
              <>Place Order — ₹{total.toFixed(0)}</>
            )}
          </button>

          <p className="text-xs text-muted-foreground text-center mt-3">
            🔒 Secure checkout • 100% fresh guarantee
          </p>
        </div>
      </div>
    </div>
  )
}
