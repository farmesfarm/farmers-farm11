'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Tag, ArrowRight, Clock } from 'lucide-react'

export function DiscountBanner() {
  const [timeLeft, setTimeLeft] = useState({ h: 23, m: 59, s: 59 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 }
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 }
        if (prev.h > 0) return { h: prev.h - 1, m: 59, s: 59 }
        return { h: 23, m: 59, s: 59 }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const pad = (n: number) => n.toString().padStart(2, '0')

  return (
    <section className="py-10 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-red-500 to-pink-600 text-white p-8 md:p-12"
        >
          <div className="absolute inset-0 opacity-10 farm-pattern" />
          {/* Floating decorations */}
          <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-4 right-4 text-5xl opacity-20">🎉</motion.div>
          <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 3, repeat: Infinity }}
            className="absolute bottom-4 right-20 text-4xl opacity-20">💰</motion.div>

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                <Tag className="w-4 h-4" /> Limited Time Offer
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-3">
                Up to <span className="text-yellow-300">40% OFF</span>
              </h2>
              <p className="text-white/90 text-lg mb-2">on Fresh Vegetables, Fruits & Organic Products</p>
              <p className="text-white/70 text-sm">Use code: <span className="font-mono font-bold bg-white/20 px-2 py-0.5 rounded">FRESH50</span> for extra ₹50 off</p>
            </div>

            {/* Countdown */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-1 text-white/80 text-sm font-medium">
                <Clock className="w-4 h-4" /> Ends in:
              </div>
              <div className="flex items-center gap-2">
                {[
                  { value: pad(timeLeft.h), label: 'HRS' },
                  { value: pad(timeLeft.m), label: 'MIN' },
                  { value: pad(timeLeft.s), label: 'SEC' },
                ].map((item, i) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center text-2xl font-bold font-mono">
                        {item.value}
                      </div>
                      <span className="text-[10px] text-white/70 mt-1 font-medium">{item.label}</span>
                    </div>
                    {i < 2 && <span className="text-2xl font-bold text-white/60 mb-4">:</span>}
                  </div>
                ))}
              </div>
              <Link href="/shop" className="inline-flex items-center gap-2 bg-white text-red-600 font-bold px-8 py-3.5 rounded-xl hover:bg-red-50 transition-all shadow-xl">
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
