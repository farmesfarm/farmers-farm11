import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { DashboardOrdersClient } from '@/components/dashboard/DashboardOrdersClient'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'My Orders' }

export default async function DashboardOrdersPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/login?callbackUrl=/dashboard/orders')

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      items: {
        include: {
          product: { select: { name: true, thumbnailImage: true, images: true } },
        },
      },
    },
  })

  return <DashboardOrdersClient orders={orders} />
}
