import Link from 'next/link'
import { Leaf, Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin } from 'lucide-react'

const footerLinks = {
  shop: [
    { label: 'Vegetables', href: '/shop?category=vegetables' },
    { label: 'Fruits', href: '/shop?category=fruits' },
    { label: 'Grains & Pulses', href: '/shop?category=grains-pulses' },
    { label: 'Dairy Products', href: '/shop?category=dairy' },
    { label: 'Spices', href: '/shop?category=spices' },
    { label: 'Organic Products', href: '/shop?category=organic' },
  ],
  account: [
    { label: 'My Account', href: '/dashboard' },
    { label: 'My Orders', href: '/dashboard/orders' },
    { label: 'Wishlist', href: '/wishlist' },
    { label: 'Cart', href: '/cart' },
    { label: 'Track Order', href: '/dashboard/orders' },
  ],
  info: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Refund Policy', href: '/refund-policy' },
    { label: 'Shipping Policy', href: '/shipping-policy' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-farm-dark text-white mt-20">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-11 h-11 bg-white/10 backdrop-blur rounded-xl flex items-center justify-center border border-white/20">
                <Leaf className="w-6 h-6 text-farm-light-green" />
              </div>
              <div>
                <div className="text-xl font-display font-bold">Farmers Farm</div>
                <div className="text-xs text-farm-pale-green">Fresh • Organic • Pure</div>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              We bring fresh, farm-direct produce to your doorstep. From our farms to your family's table — pure, natural, and nutritious every time.
            </p>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-farm-light-green transition-colors">
                <Phone className="w-4 h-4" /> +91 9876 543210
              </a>
              <a href="mailto:support@farmersfarm.com" className="flex items-center gap-2 hover:text-farm-light-green transition-colors">
                <Mail className="w-4 h-4" /> support@farmersfarm.com
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>123 Farm Road, Green Valley<br />Maharashtra 400001, India</span>
              </div>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Youtube, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center hover:bg-farm-light-green hover:text-white transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Shop</h4>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-farm-light-green transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Account</h4>
            <ul className="space-y-2.5">
              {footerLinks.account.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-farm-light-green transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Information</h4>
            <ul className="space-y-2.5">
              {footerLinks.info.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-farm-light-green transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-display font-semibold text-white text-lg mb-1">Get fresh deals in your inbox 🌿</h4>
              <p className="text-gray-400 text-sm">Subscribe to get 10% off your first order!</p>
            </div>
            <form className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-72 px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-farm-light-green"
              />
              <button type="submit" className="px-5 py-2.5 bg-farm-light-green hover:bg-primary-400 text-white font-semibold rounded-xl transition-all text-sm whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© 2024 Farmers Farm. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Payment methods:</span>
            <div className="flex items-center gap-2">
              {['UPI', 'Visa', 'Mastercard', 'Razorpay', 'COD'].map(method => (
                <span key={method} className="px-2 py-0.5 bg-white/10 rounded text-xs font-medium">{method}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
