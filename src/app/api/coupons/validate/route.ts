import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

// Validate coupon
export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Login required' }, { status: 401 })

  const { code, subtotal } = await req.json()
  if (!code) return NextResponse.json({ error: 'Coupon code required' }, { status: 400 })

  const coupon = await prisma.coupon.findUnique({ where: { code: code.toUpperCase() } })

  if (!coupon || !coupon.isActive) {
    return NextResponse.json({ error: 'Invalid or expired coupon' }, { status: 404 })
  }

  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
    return NextResponse.json({ error: 'Coupon has expired' }, { status: 400 })
  }

  if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) {
    return NextResponse.json({ error: 'Coupon usage limit reached' }, { status: 400 })
  }

  if (subtotal < coupon.minOrder) {
    return NextResponse.json({ error: `Minimum order ₹${coupon.minOrder} required` }, { status: 400 })
  }

  let discount = 0
  if (coupon.type === 'PERCENT') {
    discount = (subtotal * coupon.value) / 100
    if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount)
  } else {
    discount = coupon.value
  }

  return NextResponse.json({
    valid: true,
    discount: Math.round(discount),
    code: coupon.code,
    description: coupon.description,
  })
}
