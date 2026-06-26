import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = body

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: 'Missing payment details' }, { status: 400 })
    }

    // Verify HMAC signature
    const secret = process.env.RAZORPAY_KEY_SECRET || ''
    const body_str = `${razorpay_order_id}|${razorpay_payment_id}`
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(body_str)
      .digest('hex')

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: 'Payment verification failed' }, { status: 400 })
    }

    // Update order payment status
    if (orderId) {
      await prisma.order.update({
        where: { id: orderId },
        data: {
          paymentStatus: 'PAID',
          paymentId: razorpay_payment_id,
          razorpayOrderId: razorpay_order_id,
          status: 'CONFIRMED',
        },
      })
    }

    return NextResponse.json({ success: true, paymentId: razorpay_payment_id })
  } catch (error) {
    console.error('[PAYMENT_VERIFY]', error)
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 })
  }
}
