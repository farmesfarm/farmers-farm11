'use client'

import Link from 'next/link'
import Image from 'next/image'
import { format } from 'date-fns'
import { Package, MapPin, ShoppingBag, TrendingUp, User, ChevronRight } from 'lucide-react'

interface DashboardClientProps {
  user: any
  recentOrders: any[]
  stats: {
    totalOrders: number
    totalSpent: number
    addressCount: number
  }
}

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'status-pending',
  CONFIRMED: 'status-confirmed',
  PACKED: 'status-packed',
  SHIPPED: 'status-shipped',
  OUT_FOR_DELIVERY: 'status-out_for_delivery',
  DELIVERED: 'status-delivered',
  CANCELLED: 'status-cancelled',
}

export function DashboardClient({ user, recentOrders, stats }: DashboardClientProps) {
  return (
    <div className="min-h-screen bg-farm-bg py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center text-3xl font-bold text-primary-700 flex-shrink-0">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-farm-dark">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
            <p className="text-muted-foreground text-sm">{user?.email}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="stats-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-farm-dark">{stats.totalOrders}</p>
                <p className="text-sm text-muted-foreground">Total Orders</p>
              </div>
            </div>
          </div>
          <div className="stats-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-farm-dark">₹{stats.totalSpent.toFixed(0)}</p>
                <p className="text-sm text-muted-foreground">Total Spent</p>
              </div>
            </div>
          </div>
          <div className="stats-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <MapPin className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-farm-dark">{stats.addressCount}</p>
                <p className="text-sm text-muted-foreground">Saved Addresses</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[
            { href: '/dashboard/orders', icon: <Package className="w-5 h-5" />, label: 'My Orders', color: 'bg-blue-50 text-blue-600' },
            { href: '/shop', icon: <ShoppingBag className="w-5 h-5" />, label: 'Shop Now', color: 'bg-green-50 text-green-600' },
            { href: '/dashboard/profile', icon: <User className="w-5 h-5" />, label: 'My Profile', color: 'bg-purple-50 text-purple-600' },
            { href: '/dashboard/addresses', icon: <MapPin className="w-5 h-5" />, label: 'Addresses', color: 'bg-orange-50 text-orange-600' },
          ].map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="bg-white rounded-2xl shadow-card p-4 flex flex-col items-center gap-2 hover:-translate-y-1 transition-all hover:shadow-card-hover"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.color}`}>
                {action.icon}
              </div>
              <span className="text-sm font-semibold text-farm-dark">{action.label}</span>
            </Link>
          ))}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <h2 className="font-display font-bold text-farm-dark flex items-center gap-2">
              <Package className="w-5 h-5 text-primary-500" /> Recent Orders
            </h2>
            <Link href="/dashboard/orders" className="text-sm text-primary-600 hover:underline flex items-center gap-1">
              View All <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">📦</div>
              <p className="text-muted-foreground">No orders yet. Start shopping!</p>
              <Link href="/shop" className="btn-farm mt-4 inline-flex">Browse Products</Link>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {recentOrders.map((order) => (
                <div key={order.id} className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    {order.items[0]?.product?.thumbnailImage ? (
                      <div className="w-12 h-12 relative rounded-xl overflow-hidden flex-shrink-0 bg-farm-bg">
                        <Image src={order.items[0].product.thumbnailImage} alt={order.items[0].product.name} fill className="object-cover" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                        <Package className="w-6 h-6 text-primary-400" />
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-farm-dark text-sm">Order #{order.orderNumber}</p>
                      <p className="text-xs text-muted-foreground">
                        {order.items.length} item{order.items.length > 1 ? 's' : ''} •{' '}
                        {format(new Date(order.createdAt), 'dd MMM yyyy')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLORS[order.status] || ''}`}>
                      {order.status.replace(/_/g, ' ')}
                    </span>
                    <span className="font-bold text-farm-dark">₹{order.total.toFixed(0)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
