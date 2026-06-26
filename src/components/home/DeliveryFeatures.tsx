'use client'

import { motion } from 'framer-motion'
import { Truck, Clock, Shield, Leaf, RefreshCw, Phone } from 'lucide-react'

const features = [
  { icon: Truck, label: 'Free Delivery', desc: 'Above ₹500', color: 'text-green-600 bg-green-50' },
  { icon: Clock, label: 'Same Day', desc: 'Order by 12 PM', color: 'text-blue-600 bg-blue-50' },
  { icon: Shield, label: '100% Fresh', desc: 'Quality Guaranteed', color: 'text-purple-600 bg-purple-50' },
  { icon: Leaf, label: 'Farm Direct', desc: 'No Middlemen', color: 'text-emerald-600 bg-emerald-50' },
  { icon: RefreshCw, label: 'Easy Returns', desc: '7-Day Policy', color: 'text-orange-600 bg-orange-50' },
  { icon: Phone, label: '24/7 Support', desc: 'WhatsApp & Call', color: 'text-pink-600 bg-pink-50' },
]

export function DeliveryFeatures() {
  return (
    <section className="py-6 bg-white border-b border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 transition-all group cursor-default"
            >
              <div className={`w-10 h-10 rounded-xl ${f.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <f.icon className="w-5 h-5" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-farm-dark text-xs md:text-sm">{f.label}</p>
                <p className="text-muted-foreground text-[10px] md:text-xs">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
