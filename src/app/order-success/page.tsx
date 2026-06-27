'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { CheckCircle, Package, Home } from 'lucide-react'
import { motion } from 'framer-motion'

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get('order')

  return (
    <div className="min-h-screen bg-farm-bg flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl shadow-xl max-w-lg w-full p-10 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-14 h-14 text-green-500" />
        </motion.div>

        <h1 className="text-3xl font-display font-bold text-farm-dark mb-2">Order Placed! 🎉</h1>
        <p className="text-muted-foreground mb-6">
          Thank you for your order. We'll deliver your fresh products soon!
        </p>

        {orderNumber && (
          <div className="bg-primary-50 border border-primary-200 rounded-2xl p-4 mb-8">
            <p className="text-sm text-primary-600 font-medium">Order Number</p>
            <p className="text-2xl font-bold text-primary-700 mt-1">#{orderNumber}</p>
          </div>
        )}

        <div className="grid grid-cols-3 gap-4 mb-8 text-center">
          {[
            { icon: '📦', label: 'Order Confirmed', desc: 'Right away' },
            { icon: '🚛', label: 'Processing', desc: '2-4 hours' },
            { icon: '🏠', label: 'Delivery', desc: '1-2 days' },
          ].map((step) => (
            <div key={step.label} className="bg-gray-50 rounded-xl p-3">
              <div className="text-2xl mb-1">{step.icon}</div>
              <p className="text-xs font-semibold text-farm-dark">{step.label}</p>
              <p className="text-[10px] text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <Link href="/dashboard/orders" className="flex-1 btn-farm-outline justify-center">
            <Package className="w-4 h-4" /> Track Order
          </Link>
          <Link href="/" className="flex-1 btn-farm justify-center">
            <Home className="w-4 h-4" /> Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-farm-bg flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  )
}
