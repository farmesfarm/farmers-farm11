import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth()
  if (session?.user?.role !== 'ADMIN') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { status } = await req.json()
  const validStatuses = ['PENDING', 'CONFIRMED', 'PACKED', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED']
  if (!validStatuses.includes(status)) return NextResponse.json({ error: 'Invalid status' }, { status: 400 })

  const order = await prisma.order.update({
    where: { id: params.id },
    data: { status, updatedAt: new Date() },
    include: { user: { select: { name: true, email: true } } },
  })

  // Create notification for customer
  await prisma.notification.create({
    data: {
      userId: order.userId,
      title: `Order ${status.toLowerCase()}`,
      message: `Your order #${order.orderNumber} has been ${status.toLowerCase().replace('_', ' ')}.`,
      type: status === 'DELIVERED' ? 'success' : status === 'CANCELLED' ? 'error' : 'info',
      link: `/dashboard/orders/${order.id}`,
    },
  })

  return NextResponse.json({ order })
}
