import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const categories = [
  { name: 'Beverages', slug: 'beverages', icon: '☕', description: 'Premium teas, coffees and beverages', image: '/gud-chai.jpg' },
]

const products = [
  { 
    name: '7 AM Premium Gud Chai', 
    slug: '7-am-premium-gud-chai', 
    categorySlug: 'beverages', 
    price: 350, 
    discountPrice: 299, 
    stock: 500, 
    weight: 1, 
    unit: 'kg', 
    description: 'No Boiling. No Sugar. No Hassle. Simply add hot milk, and enjoy authentic Gud Chai. Made with Natural Gud. No Refined Sugar. Ready in 10 Seconds. Rich Tea Aroma. Easy to Prepare. Consistent Taste Every Cup. Saves Time & Labor. Ideal for Homes, Offices & Tea Stalls. Long Shelf Life. High Yield & Better Profit.', 
    thumbnailImage: '/gud-chai.jpg', 
    images: JSON.stringify(['/gud-chai.jpg']), 
    isFeatured: true, 
    isBestSeller: true, 
    isNewArrival: true,
    rating: 5.0, 
    reviewCount: 42, 
    soldCount: 150 
  },
]

async function main() {
  console.log('🌱 Starting seed...')

  // Clean up old data
  console.log('🧹 Cleaning old data...')
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.cartItem.deleteMany()
  await prisma.cart.deleteMany()
  await prisma.wishlist.deleteMany()
  await prisma.review.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()
  await prisma.user.deleteMany()

  // Create admin user
  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123456', 12)

  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@farmersfarm.com' },
    update: {},
    create: {
      name: 'Farmers Farm Admin',
      email: process.env.ADMIN_EMAIL || 'admin@farmersfarm.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })
  console.log(`✅ Admin created: ${admin.email}`)

  // Create demo customer
  const customerPassword = await bcrypt.hash('Customer@123', 12)
  const customer = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      name: 'Rahul Sharma',
      email: 'customer@example.com',
      password: customerPassword,
      phone: '+919876543210',
      role: 'CUSTOMER',
    },
  })
  console.log(`✅ Demo customer created: ${customer.email}`)

  // Create categories
  const categoryMap: Record<string, string> = {}
  for (const cat of categories) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        image: cat.image,
        icon: cat.icon,
      },
    })
    categoryMap[cat.slug] = created.id
    console.log(`  📁 Category: ${cat.name}`)
  }

  // Create products
  for (const prod of products) {
    const categoryId = categoryMap[prod.categorySlug]
    if (!categoryId) continue

    const { categorySlug, ...productData } = prod
    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: {},
      create: {
        ...productData,
        categoryId,
        shortDesc: productData.description.substring(0, 100) + '...',
        nutritionInfo: JSON.stringify({
          calories: Math.floor(Math.random() * 100) + 20,
          protein: (Math.random() * 5).toFixed(1) + 'g',
          carbs: (Math.random() * 20 + 5).toFixed(1) + 'g',
          fat: (Math.random() * 3).toFixed(1) + 'g',
          fiber: (Math.random() * 5).toFixed(1) + 'g',
        }),
      },
    })
    console.log(`  📦 Product: ${prod.name}`)
  }

  // Create coupons
  await prisma.coupon.upsert({
    where: { code: 'WELCOME10' },
    update: {},
    create: {
      code: 'WELCOME10',
      description: '10% off on your first order',
      type: 'PERCENT',
      value: 10,
      minOrder: 200,
      maxUses: 1000,
    },
  })

  await prisma.coupon.upsert({
    where: { code: 'FRESH50' },
    update: {},
    create: {
      code: 'FRESH50',
      description: '₹50 flat off on orders above ₹500',
      type: 'FLAT',
      value: 50,
      minOrder: 500,
      maxUses: 500,
    },
  })

  await prisma.coupon.upsert({
    where: { code: 'ORGANIC20' },
    update: {},
    create: {
      code: 'ORGANIC20',
      description: '50% off on organic products',
      type: 'PERCENT',
      value: 20,
      minOrder: 300,
      maxDiscount: 150,
      maxUses: 200,
    },
  })

  // Create site settings
  const settings = [
    { key: 'delivery_fee', value: '50' },
    { key: 'free_delivery_above', value: '500' },
    { key: 'min_order', value: '100' },
    { key: 'currency', value: 'INR' },
    { key: 'currency_symbol', value: '₹' },
    { key: 'site_name', value: 'Farmers Farm' },
    { key: 'tagline', value: 'Fresh from Farm to Your Door' },
    { key: 'whatsapp', value: '+919876543210' },
    { key: 'email', value: 'support@farmersfarm.com' },
    { key: 'phone', value: '+91 9876543210' },
    { key: 'address', value: '123 Farm Road, Green Valley, Maharashtra 400001' },
  ]

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    })
  }

  console.log('\n🎉 Seed completed successfully!')
  console.log('\n📋 Login Credentials:')
  console.log(`   Admin: ${process.env.ADMIN_EMAIL || 'admin@farmersfarm.com'} / ${process.env.ADMIN_PASSWORD || 'Admin@123456'}`)
  console.log('   Customer: customer@example.com / Customer@123')
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
