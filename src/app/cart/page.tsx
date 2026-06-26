'use client'

import { useEffect } from 'react'
import { useCartStore } from '@/store/cartStore'
import { CartContent } from '@/components/cart/CartContent'

export default function CartPage() {
  useEffect(() => {
    useCartStore.persist.rehydrate()
  }, [])

  return (
    <div className="min-h-screen bg-farm-bg py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-display font-bold text-farm-dark mb-8">Your Cart 🛒</h1>
        <CartContent />
      </div>
    </div>
  )
}
