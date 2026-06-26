'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, ShoppingBag, ArrowRight, Leaf, Star } from 'lucide-react'

const slides = [
  {
    id: 1,
    badge: '🌿 100% Organic',
    title: 'Farm-Fresh\nVegetables',
    subtitle: 'Delivered to your doorstep',
    description: 'Handpicked daily from our certified organic farms. No pesticides, no preservatives — just pure nature.',
    cta: 'Shop Vegetables',
    ctaHref: '/shop?category=vegetables',
    bg: 'from-[#1B4332] via-[#2D6A4F] to-[#40916C]',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80',
    accent: '#95D5B2',
    stats: [{ value: '500+', label: 'Products' }, { value: '4.9★', label: 'Rating' }, { value: '24h', label: 'Delivery' }],
  },
  {
    id: 2,
    badge: '🍎 Season Special',
    title: 'Premium\nFresh Fruits',
    subtitle: 'Straight from the orchard',
    description: 'Alphonso mangoes, Kashmir apples, tropical fruits — sweetness guaranteed or money back.',
    cta: 'Shop Fruits',
    ctaHref: '/shop?category=fruits',
    bg: 'from-[#7B2D00] via-[#C1440E] to-[#F4845F]',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&q=80',
    accent: '#FFDDD2',
    stats: [{ value: '50+', label: 'Varieties' }, { value: 'Daily', label: 'Fresh Stock' }, { value: 'Free', label: 'Above ₹500' }],
  },
  {
    id: 3,
    badge: '⭐ Best Sellers',
    title: 'Pure Dairy\n& Spices',
    subtitle: 'Traditional flavors, modern quality',
    description: 'Farm-made paneer, desi ghee, and premium spices. Taste the difference of authentic quality.',
    cta: 'Explore Now',
    ctaHref: '/shop',
    bg: 'from-[#2c1654] via-[#3d2068] to-[#6B46C1]',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80',
    accent: '#D6BCFA',
    stats: [{ value: '100%', label: 'Pure' }, { value: 'No', label: 'Additives' }, { value: '₹0', label: 'Min ₹500' }],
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

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/20 backdrop-blur hover:bg-white/30 text-white flex items-center justify-center transition-all border border-white/30 z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/20 backdrop-blur hover:bg-white/30 text-white flex items-center justify-center transition-all border border-white/30 z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrent(i); setAutoPlay(false) }}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? 'w-8 bg-white' : 'w-2 bg-white/40'
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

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
