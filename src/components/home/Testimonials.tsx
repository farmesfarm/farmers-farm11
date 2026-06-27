'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  { id: 1, name: 'Priya Sharma', location: 'Mumbai', avatar: 'PS', rating: 5, review: 'Absolutely love the quality! It literally takes 10 seconds to make the perfect cup of chai. No more hassle of boiling or adding sugar. Highly recommend!', product: '7 AM Premium Gud Chai', date: '2 days ago' },
  { id: 2, name: 'Rajesh Kumar', location: 'Pune', avatar: 'RK', rating: 5, review: 'Been ordering from Farmer Farms for 3 months now. The Gud Chai is exceptional quality — much better than regular tea. Great for a health-conscious family since there is no refined sugar!', product: '7 AM Premium Gud Chai', date: '1 week ago' },
  { id: 3, name: 'Anita Patel', location: 'Delhi', avatar: 'AP', rating: 4, review: 'The taste is pure gold! I\'ve tried many brands but this Gud Chai is genuinely different — rich, aromatic, and the sweetness from jaggery is just perfect. Will be ordering monthly.', product: '7 AM Premium Gud Chai', date: '3 days ago' },
  { id: 4, name: 'Mohammed Ali', location: 'Bangalore', avatar: 'MA', rating: 5, review: 'Superb chai! Made it for my guests and my entire family was impressed. The aroma is amazing and it saves so much time in the morning.', product: '7 AM Premium Gud Chai', date: '5 days ago' },
  { id: 5, name: 'Sneha Iyer', location: 'Chennai', avatar: 'SI', rating: 5, review: 'This Gud Chai is fantastic! Authentic taste, great packaging, and very easy to prepare. Customer support was very helpful when I had a query. 10/10!', product: '7 AM Premium Gud Chai', date: '1 day ago' },
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  const getVisible = () => {
    const indices = []
    for (let i = -1; i <= 1; i++) {
      indices.push((current + i + testimonials.length) % testimonials.length)
    }
    return indices
  }

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="section-header">
          <span className="section-badge">⭐ Customer Love</span>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Real reviews from our happy customers who love the taste of our authentic Gud Chai</p>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {[
            { value: '4.8/5', label: 'Average Rating' },
            { value: '50,000+', label: 'Happy Customers' },
            { value: '12,000+', label: 'Reviews' },
            { value: '98%', label: 'Satisfaction Rate' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="flex items-center gap-4">
            <button onClick={prev} className="p-3 rounded-full border border-border hover:bg-primary-50 hover:border-primary-300 transition-all">
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>

            <div className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.3 }}
                  className="bg-farm-bg border border-border rounded-3xl p-8 md:p-10 relative"
                >
                  <Quote className="w-12 h-12 text-primary-200 absolute top-6 right-8" />
                  
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-5 h-5 ${i < testimonials[current].rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`} />
                    ))}
                  </div>

                  <p className="text-farm-dark text-lg leading-relaxed mb-6 relative z-10">
                    "{testimonials[current].review}"
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold">
                        {testimonials[current].avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-farm-dark">{testimonials[current].name}</p>
                        <p className="text-muted-foreground text-sm">{testimonials[current].location} • {testimonials[current].date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Purchased</p>
                      <p className="text-sm font-semibold text-primary-600">{testimonials[current].product}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button onClick={next} className="p-3 rounded-full border border-border hover:bg-primary-50 hover:border-primary-300 transition-all">
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all ${i === current ? 'w-6 bg-primary-500' : 'w-2 bg-gray-200'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
