import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { DashboardClient } from '@/components/dashboard/DashboardClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'My Dashboard' }

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/login?callbackUrl=/dashboard')

  const [user, recentOrders, addressCount] = await Promise.all([
    prisma.user.findUnique({
      where: { id: session.user.id },
      select: { id: true, name: true, email: true, phone: true, avatar: true, createdAt: true },
    }),
    prisma.order.findMany({
      where: { userId: session.user.id },
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { items: { take: 1, include: { product: { select: { name: true, thumbnailImage: true } } } } },
    }),
    prisma.address.count({ where: { userId: session.user.id } }),
  ])

  const totalOrders = await prisma.order.count({ where: { userId: session.user.id } })
  const totalSpent = await prisma.order.aggregate({
    where: { userId: session.user.id, paymentStatus: 'PAID' },
    _sum: { total: true },
  })

  return (
    <DashboardClient
      user={user}
      recentOrders={recentOrders}
      stats={{
        totalOrders,
        totalSpent: totalSpent._sum.total || 0,
        addressCount,
      }}
    />
  )
}
