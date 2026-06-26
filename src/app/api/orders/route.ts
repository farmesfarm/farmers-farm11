import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

// POST /api/orders — place new order
export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Please login to place order' }, { status: 401 })

  try {
    const body = await req.json()
    const { items, addressId, paymentMethod, couponCode, subtotal, discount, deliveryFee, total, address } = body

    if (!items || items.length === 0) return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })

    // Generate unique order number
    const orderNumber = `FF${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 100)}`

    // Verify stock for all items
    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.id } })
      if (!product || product.stock < item.quantity) {
        return NextResponse.json({ error: `"${item.name}" is out of stock` }, { status: 400 })
      }
    }

    // Create order
    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: session.user.id,
        addressId: addressId || null,
        status: 'PENDING',
        paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PENDING',
        paymentMethod: paymentMethod || 'COD',
        subtotal,
        discount: discount || 0,
        deliveryFee: deliveryFee || 0,
        total,
        couponCode: couponCode || null,
        addressName: address?.name,
        addressPhone: address?.phone,
        addressStreet: address?.street,
        addressCity: address?.city,
        addressState: address?.state,
        addressPincode: address?.pincode,
        items: {
          create: items.map((item: any) => ({
            productId: item.id,
            name: item.name,
            price: item.discountPrice || item.price,
            quantity: item.quantity,
            image: item.image,
          })),
        },
      },
    })

    // Reduce stock
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.id },
        data: {
          stock: { decrement: item.quantity },
          soldCount: { increment: item.quantity },
        },
      })
    }

    // Increment coupon usage
    if (couponCode) {
      await prisma.coupon.updateMany({
        where: { code: couponCode },
        data: { usedCount: { increment: 1 } },
      })
    }

    // Notify admin
    const adminUser = await prisma.user.findFirst({ where: { role: 'ADMIN' } })
    if (adminUser) {
      await prisma.notification.create({
        data: {
          userId: adminUser.id,
          title: 'New Order Received! 🛒',
          message: `Order #${orderNumber} for ₹${total} received from ${session.user.name}`,
          type: 'info',
          link: `/admin/orders/${order.id}`,
        },
      })
    }

    return NextResponse.json({ order, orderNumber }, { status: 201 })
  } catch (error) {
    console.error('[ORDERS_POST]', error)
    return NextResponse.json({ error: 'Failed to place order' }, { status: 500 })
  }
}

// GET /api/orders — customer's own orders
export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: {
      items: { include: { product: { select: { name: true, thumbnailImage: true, images: true } } } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json({ orders })
}
