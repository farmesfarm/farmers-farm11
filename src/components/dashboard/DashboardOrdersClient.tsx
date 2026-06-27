'use client'

import Link from 'next/link'
import Image from 'next/image'
import { format } from 'date-fns'
import { Package, ChevronLeft, ExternalLink } from 'lucide-react'

interface DashboardOrdersClientProps {
  orders: any[]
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

export function DashboardOrdersClient({ orders }: DashboardOrdersClientProps) {
  return (
    <div className="min-h-screen bg-farm-bg py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/dashboard" className="p-2 rounded-xl hover:bg-white hover:shadow-sm transition-all text-gray-500">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-display font-bold text-farm-dark">My Orders</h1>
            <p className="text-muted-foreground text-sm">{orders.length} total orders</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-card text-center py-20">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-xl font-display font-bold text-farm-dark mb-2">No orders yet</h2>
            <p className="text-muted-foreground mb-6">Start shopping to see your orders here!</p>
            <Link href="/shop" className="btn-farm">Browse Products</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl shadow-card overflow-hidden">
                {/* Order Header */}
                <div className="p-5 border-b border-border flex flex-wrap items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-farm-dark">Order #{order.orderNumber}</p>
                    <p className="text-xs text-muted-foreground">
                      Placed on {format(new Date(order.createdAt), 'dd MMM yyyy, hh:mm a')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${STATUS_COLORS[order.status] || ''}`}>
                      {order.status.replace(/_/g, ' ')}
                    </span>
                    <span className="font-bold text-farm-dark">₹{order.total.toFixed(0)}</span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-5">
                  <div className="space-y-3">
                    {order.items.map((item: any) => {
                      const imageUrl = item.product?.thumbnailImage ||
                        (() => { try { return JSON.parse(item.product?.images || '[]')[0] } catch { return '' } })() ||
                        item.image

                      return (
                        <div key={item.id} className="flex items-center gap-3">
                          <div className="w-14 h-14 relative rounded-xl overflow-hidden flex-shrink-0 bg-farm-bg">
                            {imageUrl ? (
                              <Image src={imageUrl} alt={item.name} fill className="object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Package className="w-6 h-6 text-gray-300" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-farm-dark text-sm line-clamp-1">{item.name}</p>
                            <p className="text-xs text-muted-foreground">Qty: {item.quantity} × ₹{item.price.toFixed(0)}</p>
                          </div>
                          <p className="font-semibold text-farm-dark text-sm">₹{(item.price * item.quantity).toFixed(0)}</p>
                        </div>
                      )
                    })}
                  </div>

                  {/* Order Footer */}
                  <div className="mt-4 pt-4 border-t border-border flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center gap-4 flex-1 text-muted-foreground">
                      <span>Payment: <span className="font-medium text-farm-dark">{order.paymentMethod}</span></span>
                      <span className={`font-medium ${order.paymentStatus === 'PAID' ? 'text-green-600' : 'text-orange-500'}`}>
                        {order.paymentStatus}
                      </span>
                    </div>
                    {order.addressCity && (
                      <p className="text-xs text-muted-foreground">
                        📍 {order.addressStreet}, {order.addressCity} - {order.addressPincode}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
