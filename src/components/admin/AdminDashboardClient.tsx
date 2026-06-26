'use client'

import { motion } from 'framer-motion'
import {
  ShoppingBag, Users, Package, TrendingUp, AlertTriangle,
  Clock, CheckCircle, ArrowUpRight, Eye
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import Link from 'next/link'

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'text-yellow-600 bg-yellow-50',
  CONFIRMED: 'text-blue-600 bg-blue-50',
  PACKED: 'text-purple-600 bg-purple-50',
  SHIPPED: 'text-indigo-600 bg-indigo-50',
  OUT_FOR_DELIVERY: 'text-orange-600 bg-orange-50',
  DELIVERED: 'text-green-600 bg-green-50',
  CANCELLED: 'text-red-600 bg-red-50',
}

const PIE_COLORS = ['#2D6A4F', '#52B788', '#95D5B2', '#40916C', '#D8F3DC', '#74D49C', '#B7E4C7']

export function AdminDashboardClient({ data }: { data: any }) {
  const { stats, recentOrders, lowStockProducts, ordersByStatus, monthlySales } = data

  const salesData = [...(monthlySales || [])].reverse().map((m: any) => ({
    month: m.month,
    revenue: Number(m.revenue) || 0,
    orders: Number(m.orders) || 0,
  }))

  const pieData = (ordersByStatus || []).map((s: any) => ({
    name: s.status,
    value: s._count._all,
  }))

  const statCards = [
    {
      label: 'Total Revenue',
      value: `₹${(stats.totalRevenue || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`,
      icon: TrendingUp,
      color: 'bg-green-100 text-green-600',
      change: '+12% this month',
      href: '/admin/reports',
    },
    {
      label: 'Total Orders',
      value: stats.totalOrders?.toLocaleString(),
      icon: ShoppingBag,
      color: 'bg-blue-100 text-blue-600',
      change: '+8% this month',
      href: '/admin/orders',
    },
    {
      label: 'Total Customers',
      value: stats.totalCustomers?.toLocaleString(),
      icon: Users,
      color: 'bg-purple-100 text-purple-600',
      change: '+5% this month',
      href: '/admin/customers',
    },
    {
      label: 'Active Products',
      value: stats.totalProducts?.toLocaleString(),
      icon: Package,
      color: 'bg-orange-100 text-orange-600',
      change: 'Total listings',
      href: '/admin/products',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-farm-dark">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Admin! Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/products/new" className="btn-farm text-sm px-4 py-2.5">
            + Add Product
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link href={card.href} className="stats-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all block">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-xl ${card.color} flex items-center justify-center`}>
                  <card.icon className="w-6 h-6" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-farm-dark">{card.value}</p>
                <p className="text-sm text-muted-foreground">{card.label}</p>
              </div>
              <p className="text-xs font-medium text-green-600">{card.change}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-card">
          <h3 className="font-display font-semibold text-farm-dark mb-6">Monthly Revenue</h3>
          {salesData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => [`₹${v.toLocaleString()}`, 'Revenue']} />
                <Bar dataKey="revenue" fill="#2D6A4F" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-muted-foreground text-sm">
              No sales data yet. Make some sales to see charts!
            </div>
          )}
        </div>

        {/* Orders by Status */}
        <div className="bg-white rounded-2xl p-6 shadow-card">
          <h3 className="font-display font-semibold text-farm-dark mb-6">Orders by Status</h3>
          {pieData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" outerRadius={70} dataKey="value">
                    {pieData.map((_: any, index: number) => (
                      <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-4">
                {pieData.map((item: any, i: number) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                      <span className="text-gray-600">{item.name}</span>
                    </div>
                    <span className="font-semibold text-farm-dark">{item.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="h-[200px] flex items-center justify-center text-muted-foreground text-sm">No orders yet</div>
          )}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h3 className="font-display font-semibold text-farm-dark">Recent Orders</h3>
            <Link href="/admin/orders" className="text-primary-600 text-sm font-medium hover:underline flex items-center gap-1">
              View All <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {recentOrders.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground text-sm">No orders yet</div>
            ) : (
              recentOrders.slice(0, 6).map((order: any) => (
                <div key={order.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-primary-100 rounded-xl flex items-center justify-center">
                      <ShoppingBag className="w-4 h-4 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-farm-dark text-sm">#{order.orderNumber}</p>
                      <p className="text-xs text-muted-foreground">{order.user?.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-farm-dark text-sm">₹{order.total.toLocaleString()}</p>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${STATUS_COLORS[order.status]}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white rounded-2xl shadow-card overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h3 className="font-display font-semibold text-farm-dark flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Low Stock Alerts
            </h3>
            <Link href="/admin/inventory" className="text-primary-600 text-sm font-medium hover:underline">Manage</Link>
          </div>
          <div className="divide-y divide-border">
            {lowStockProducts.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground text-sm">
                <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                All products are well-stocked!
              </div>
            ) : (
              lowStockProducts.map((product: any) => (
                <div key={product.id} className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center">
                      <Package className="w-4 h-4 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium text-farm-dark text-sm line-clamp-1">{product.name}</p>
                      <p className="text-xs text-muted-foreground">Alert at: {product.lowStockAlert} units</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`font-bold text-sm ${product.stock === 0 ? 'text-red-600' : 'text-orange-600'}`}>
                      {product.stock} left
                    </span>
                    {product.stock === 0 && <p className="text-xs text-red-500">OUT OF STOCK</p>}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
