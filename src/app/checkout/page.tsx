'use client'

import { useEffect, Suspense } from 'react'
import { useCartStore } from '@/store/cartStore'
import { CheckoutContent } from '@/components/checkout/CheckoutContent'
import type { Metadata } from 'next'

export default function CheckoutPage() {
  useEffect(() => {
    useCartStore.persist.rehydrate()
  }, [])

  return (
    <div className="min-h-screen bg-farm-bg py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-display font-bold text-farm-dark mb-8">Checkout</h1>
        <Suspense fallback={<div className="text-center text-muted-foreground py-20">Loading...</div>}>
          <CheckoutContent />
        </Suspense>
      </div>
    </div>
  )
}
