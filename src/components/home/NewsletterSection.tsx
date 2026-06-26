'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, Leaf } from 'lucide-react'
import toast from 'react-hot-toast'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    toast.success('🌿 Subscribed! Check your inbox for 10% off!')
    setEmail('')
    setLoading(false)
  }

  return (
    <section className="py-16 bg-gradient-to-b from-farm-bg to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-primary-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-farm-dark mb-4">
            Stay Fresh & Save More 🌿
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Subscribe to our newsletter and get <strong className="text-primary-600">10% off your first order</strong>. Plus, exclusive deals, seasonal offers, and farm stories every week.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-5 py-4 rounded-xl border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary-300 text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-farm whitespace-nowrap disabled:opacity-70"
            >
              {loading ? 'Subscribing...' : (
                <><Leaf className="w-4 h-4" /> Subscribe <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>
          <p className="text-xs text-muted-foreground mt-4">
            No spam, ever. Unsubscribe anytime. We respect your privacy.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
