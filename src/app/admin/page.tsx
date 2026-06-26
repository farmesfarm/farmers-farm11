import { prisma } from '@/lib/prisma'
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin Dashboard' }

async function getDashboardData() {
  const [
    totalOrders, totalRevenue, totalCustomers, totalProducts,
    recentOrders, lowStockProducts, ordersByStatus,
    monthlySales,
  ] = await Promise.all([
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { total: true }, where: { paymentStatus: 'PAID' } }),
    prisma.user.count({ where: { role: 'CUSTOMER' } }),
    prisma.product.count({ where: { isActive: true } }),
    prisma.order.findMany({
      take: 8,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true, email: true } }, items: { take: 1, include: { product: { select: { name: true } } } } },
    }),
    prisma.product.findMany({
      where: { stock: { lte: 10 }, isActive: true },
      select: { id: true, name: true, stock: true, lowStockAlert: true },
      take: 5,
    }),
    prisma.order.groupBy({ by: ['status'], _count: { _all: true } }),
    // Get last 6 months sales
    prisma.$queryRaw`SELECT strftime('%Y-%m', createdAt) as month, SUM(total) as revenue, COUNT(*) as orders FROM "Order" WHERE paymentStatus = 'PAID' GROUP BY month ORDER BY month DESC LIMIT 6` as Promise<any[]>,
  ])

  return {
    stats: {
      totalOrders,
      totalRevenue: totalRevenue._sum.total || 0,
      totalCustomers,
      totalProducts,
    },
    recentOrders,
    lowStockProducts,
    ordersByStatus,
    monthlySales,
  }
}

export default async function AdminDashboardPage() {
  const data = await getDashboardData()
  return <AdminDashboardClient data={data} />
}
