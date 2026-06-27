import { prisma } from '@/lib/prisma'
import { AdminOrdersClient } from '@/components/admin/AdminOrdersClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Orders — Admin' }

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: { status?: string; page?: string }
}) {
  const page = parseInt(searchParams.page || '1')
  const status = searchParams.status || ''
  const limit = 20
  const skip = (page - 1) * limit

  const where: any = {}
  if (status) where.status = status

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        user: { select: { name: true, email: true, phone: true } },
        items: { include: { product: { select: { name: true, thumbnailImage: true } } } },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.order.count({ where }),
  ])

  return <AdminOrdersClient orders={orders} total={total} page={page} status={status} />
}
