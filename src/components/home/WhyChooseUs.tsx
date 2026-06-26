'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Leaf, Award, Users, Truck, Microscope, Heart, Shield } from 'lucide-react'

const reasons = [
  { icon: Leaf, title: 'Farm-to-Door Fresh', desc: 'Products go from our farms to your door within 24 hours, ensuring maximum freshness and nutrition.', color: 'bg-green-100 text-green-600' },
  { icon: Award, title: 'Certified Quality', desc: 'All products are quality-tested and certified. We follow strict hygiene and safety standards.', color: 'bg-blue-100 text-blue-600' },
  { icon: Users, title: '50,000+ Happy Customers', desc: 'Join our growing family of satisfied customers across India who trust our farm for daily needs.', color: 'bg-purple-100 text-purple-600' },
  { icon: Truck, title: 'Fast & Reliable Delivery', desc: 'Same-day delivery for orders placed before noon. Free delivery on orders above ₹500.', color: 'bg-orange-100 text-orange-600' },
  { icon: Microscope, title: 'Lab Tested Products', desc: 'All our organic products are lab-tested for pesticide residues and heavy metals for your safety.', color: 'bg-pink-100 text-pink-600' },
  { icon: Heart, title: 'Farmer-First Mission', desc: 'We work directly with farmers, giving them fair prices and supporting sustainable agriculture.', color: 'bg-red-100 text-red-600' },
  { icon: Shield, title: 'Secure Payments', desc: 'Your payments are protected with bank-grade security via Razorpay. Multiple payment options.', color: 'bg-indigo-100 text-indigo-600' },
  { icon: CheckCircle2, title: 'Easy Returns', desc: 'Not satisfied? Get a full refund or replacement within 7 days, no questions asked.', color: 'bg-teal-100 text-teal-600' },
]

export function WhyChooseUs() {
  return (
    <section className="py-16 bg-farm-bg">
      <div className="container mx-auto px-4">
        <div className="section-header">
          <span className="section-badge">❤️ Why We're Different</span>
          <h2 className="section-title">Why Choose Farmers Farm?</h2>
          <p className="section-subtitle">
            We're not just a grocery store. We're a movement towards fresher, healthier, and more sustainable food.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 group"
            >
              <div className={`w-12 h-12 rounded-xl ${reason.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <reason.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-farm-dark mb-2">{reason.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
