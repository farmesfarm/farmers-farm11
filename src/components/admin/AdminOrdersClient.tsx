'use client'

import Link from 'next/link'
import Image from 'next/image'
import { format } from 'date-fns'
import { useState } from 'react'
import { Package, Search, Filter } from 'lucide-react'
import toast from 'react-hot-toast'

interface AdminOrdersClientProps {
  orders: any[]
  total: number
  page: number
  status: string
}

const STATUSES = ['', 'PENDING', 'CONFIRMED', 'PACKED', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED']

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'status-pending',
  CONFIRMED: 'status-confirmed',
  PACKED: 'status-packed',
  SHIPPED: 'status-shipped',
  OUT_FOR_DELIVERY: 'status-out_for_delivery',
  DELIVERED: 'status-delivered',
  CANCELLED: 'status-cancelled',
}

export function AdminOrdersClient({ orders, total, page, status }: AdminOrdersClientProps) {
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const updateStatus = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId)
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      if (res.ok) {
        toast.success('Order status updated!')
        window.location.reload()
      } else {
        toast.error('Failed to update status')
      }
    } catch {
      toast.error('Error updating status')
    }
    setUpdatingId(null)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-farm-dark">Orders</h1>
          <p className="text-muted-foreground text-sm">{total} total orders</p>
        </div>
      </div>

      {/* Status filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/orders${s ? `?status=${s}` : ''}`}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${status === s ? 'bg-primary-500 text-white' : 'bg-white border border-border text-gray-600 hover:bg-gray-50'}`}
          >
            {s || 'All Orders'}
          </Link>
        ))}
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-card text-center py-20">
          <div className="text-5xl mb-4">📦</div>
          <p className="text-muted-foreground">No orders found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl shadow-card p-5">
              <div className="flex flex-wrap items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <p className="font-bold text-farm-dark">#{order.orderNumber}</p>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLORS[order.status] || ''}`}>
                      {order.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {order.user?.name} · {order.user?.email}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {format(new Date(order.createdAt), 'dd MMM yyyy, hh:mm a')}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {order.items.slice(0, 3).map((item: any) => (
                      <span key={item.id} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                        {item.name} ×{item.quantity}
                      </span>
                    ))}
                    {order.items.length > 3 && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                        +{order.items.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <div className="text-right">
                    <p className="font-bold text-farm-dark">₹{order.total.toFixed(0)}</p>
                    <p className="text-xs text-muted-foreground">{order.paymentMethod}</p>
                    <p className={`text-xs font-medium ${order.paymentStatus === 'PAID' ? 'text-green-600' : 'text-orange-500'}`}>
                      {order.paymentStatus}
                    </p>
                  </div>
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    disabled={updatingId === order.id}
                    className="text-xs border border-border rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-300 bg-white cursor-pointer"
                  >
                    {STATUSES.filter(Boolean).map((s) => (
                      <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {total > 20 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: Math.ceil(total / 20) }).map((_, i) => (
            <Link
              key={i}
              href={`/admin/orders?page=${i + 1}${status ? `&status=${status}` : ''}`}
              className={`w-10 h-10 rounded-xl font-medium text-sm flex items-center justify-center transition-all ${page === i + 1 ? 'bg-primary-500 text-white' : 'bg-white border border-border text-gray-600 hover:bg-primary-50'}`}
            >
              {i + 1}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
