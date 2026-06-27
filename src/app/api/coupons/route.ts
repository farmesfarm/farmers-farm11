import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

// GET /api/coupons?code=SAVE10&subtotal=500 — validate coupon
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const code = searchParams.get('code')?.toUpperCase()
    const subtotal = parseFloat(searchParams.get('subtotal') || '0')

    if (!code) return NextResponse.json({ error: 'Coupon code required' }, { status: 400 })

    const coupon = await prisma.coupon.findUnique({ where: { code } })

    if (!coupon) return NextResponse.json({ valid: false, error: 'Invalid coupon code' })
    if (!coupon.isActive) return NextResponse.json({ valid: false, error: 'Coupon is inactive' })
    if (coupon.expiresAt && coupon.expiresAt < new Date()) return NextResponse.json({ valid: false, error: 'Coupon has expired' })
    if (coupon.maxUses != null && coupon.usedCount >= coupon.maxUses) return NextResponse.json({ valid: false, error: 'Coupon usage limit reached' })
    if (coupon.minOrder && subtotal < coupon.minOrder) {
      return NextResponse.json({ valid: false, error: `Minimum order value ₹${coupon.minOrder} required` })
    }

    let discount = 0
    if (coupon.type === 'PERCENT') {
      discount = (subtotal * coupon.value) / 100
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount
      }
    } else {
      // FLAT discount
      discount = coupon.value
    }

    discount = Math.min(discount, subtotal)

    return NextResponse.json({
      valid: true,
      code: coupon.code,
      discount: Math.round(discount),
      description: coupon.description,
    })
  } catch (error) {
    console.error('[COUPONS_GET]', error)
    return NextResponse.json({ error: 'Failed to validate coupon' }, { status: 500 })
  }
}
