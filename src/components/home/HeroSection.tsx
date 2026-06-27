'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, ShoppingBag, ArrowRight, Leaf, Star } from 'lucide-react'

const slides = [
  {
    id: 1,
    badge: '🌿 Premium Quality',
    title: '7 AM\nGud Chai',
    subtitle: 'Authentic taste without the hassle',
    description: 'No Boiling. No Sugar. Simply add hot milk, and enjoy authentic Gud Chai ready in 10 Seconds.',
    cta: 'Shop Now',
    ctaHref: '/shop',
    bg: 'from-[#2c1654] via-[#3d2068] to-[#6B46C1]',
    image: '/gud-chai.jpg',
    accent: '#D6BCFA',
    stats: [{ value: '100%', label: 'Natural Gud' }, { value: '10s', label: 'Preparation Time' }, { value: 'No', label: 'Refined Sugar' }],
  },
]

export function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [autoPlay])

  const prev = () => { setCurrent((c) => (c - 1 + slides.length) % slides.length); setAutoPlay(false) }
  const next = () => { setCurrent((c) => (c + 1) % slides.length); setAutoPlay(false) }

  const slide = slides[current]

  return (
    <section className="relative overflow-hidden min-h-[85vh] md:min-h-[90vh] flex items-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className={`absolute inset-0 bg-gradient-to-br ${slide.bg}`}
        />
      </AnimatePresence>

      {/* Background image overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`img-${current}`}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.15, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      </AnimatePresence>

      {/* Farm pattern overlay */}
      <div className="absolute inset-0 farm-pattern opacity-30" />

      {/* Content */}
      <div className="relative container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-semibold mb-6 border border-white/30">
                {slide.badge}
              </div>

              {/* Title */}
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-4">
                {slide.title.split('\n').map((line, i) => (
                  <span key={i} className="block">
                    {i === 0 ? line : <span style={{ color: slide.accent }}>{line}</span>}
                  </span>
                ))}
              </h1>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl font-medium mb-3" style={{ color: slide.accent }}>
                {slide.subtitle}
              </p>

              {/* Description */}
              <p className="text-white/80 text-base md:text-lg mb-10 max-w-lg leading-relaxed">
                {slide.description}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 mb-12">
                <Link
                  href={slide.ctaHref}
                  className="inline-flex items-center gap-2.5 bg-white text-farm-dark font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-0.5 active:scale-95 text-base"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {slide.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-semibold px-7 py-4 rounded-2xl hover:bg-white/10 transition-all text-base"
                >
                  View All Products
                </Link>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-8">
                {slide.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-white/60 text-xs font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation arrows (Removed for single slide) */}

      {/* Dots (Removed for single slide) */}

      {/* Floating leaves decoration */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 right-10 text-6xl opacity-20 hidden lg:block"
      >
        🌿
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-20 right-20 text-5xl opacity-15 hidden lg:block"
      >
        🍃
      </motion.div>
    </section>
  )
}
