import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const categories = [
  { name: 'Vegetables', slug: 'vegetables', icon: '🥦', description: 'Fresh farm vegetables harvested daily', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400' },
  { name: 'Fruits', slug: 'fruits', icon: '🍎', description: 'Sweet and juicy seasonal fruits', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400' },
  { name: 'Grains & Pulses', slug: 'grains-pulses', icon: '🌾', description: 'Wholesome grains, lentils and legumes', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400' },
  { name: 'Dairy Products', slug: 'dairy', icon: '🥛', description: 'Fresh milk, paneer, curd and ghee', image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400' },
  { name: 'Spices', slug: 'spices', icon: '🌶️', description: 'Pure and aromatic Indian spices', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400' },
  { name: 'Oils', slug: 'oils', icon: '🫙', description: 'Cold-pressed and refined cooking oils', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400' },
  { name: 'Organic Products', slug: 'organic', icon: '🌿', description: 'Certified organic and chemical-free products', image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400' },
  { name: 'Grocery', slug: 'grocery', icon: '🛒', description: 'Daily essentials and grocery items', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400' },
]

const products = [
  // Vegetables
  { name: 'Fresh Farm Tomatoes', slug: 'fresh-farm-tomatoes', categorySlug: 'vegetables', price: 80, discountPrice: 65, stock: 200, weight: 1, unit: 'kg', description: 'Juicy, ripe tomatoes freshly picked from our farm. Rich in lycopene and perfect for curries, salads and chutneys.', thumbnailImage: 'https://images.unsplash.com/photo-1561136594-7f68813d8aly?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600', 'https://images.unsplash.com/photo-1546094096-0df4bcabd337?w=600']), isFeatured: true, isBestSeller: true, rating: 4.5, reviewCount: 128, soldCount: 500 },
  { name: 'Organic Baby Spinach', slug: 'organic-baby-spinach', categorySlug: 'vegetables', price: 60, discountPrice: 50, stock: 150, weight: 500, unit: 'g', description: 'Tender baby spinach leaves, organically grown without any pesticides. Rich in iron, vitamins and minerals.', thumbnailImage: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600']), isOrganic: true, isFeatured: true, rating: 4.7, reviewCount: 89, soldCount: 300 },
  { name: 'Green Capsicum', slug: 'green-capsicum', categorySlug: 'vegetables', price: 70, discountPrice: 58, stock: 120, weight: 500, unit: 'g', description: 'Crispy and fresh green capsicum, great for stir fry, pizza toppings and salads.', thumbnailImage: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600']), isNewArrival: true, rating: 4.3, reviewCount: 45, soldCount: 200 },
  { name: 'Farm Fresh Potatoes', slug: 'farm-fresh-potatoes', categorySlug: 'vegetables', price: 40, discountPrice: 32, stock: 500, weight: 1, unit: 'kg', description: 'Freshly harvested potatoes, perfect for all Indian cooking. Clean and grade sorted.', thumbnailImage: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600']), isBestSeller: true, rating: 4.4, reviewCount: 210, soldCount: 800 },
  { name: 'Broccoli Crown', slug: 'broccoli-crown', categorySlug: 'vegetables', price: 120, discountPrice: 95, stock: 80, weight: 500, unit: 'g', description: 'Premium broccoli crown packed with vitamins C and K. Perfect for healthy stir fries and soups.', thumbnailImage: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600']), isSeasonal: true, rating: 4.6, reviewCount: 67, soldCount: 150 },

  // Fruits
  { name: 'Alphonso Mangoes', slug: 'alphonso-mangoes', categorySlug: 'fruits', price: 350, discountPrice: 299, stock: 100, weight: 1, unit: 'kg', description: 'The king of mangoes! Premium Alphonso mangoes from Ratnagiri, naturally ripened, sweet and aromatic.', thumbnailImage: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600', 'https://images.unsplash.com/photo-1605027990121-cbae9e0642df?w=600']), isFeatured: true, isSeasonal: true, isBestSeller: true, rating: 4.9, reviewCount: 345, soldCount: 1200 },
  { name: 'Organic Bananas', slug: 'organic-bananas', categorySlug: 'fruits', price: 60, discountPrice: 48, stock: 300, weight: 1, unit: 'dozen', description: 'Sweet and ripe organic bananas. High in potassium and natural energy. Perfect breakfast fruit.', thumbnailImage: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600']), isOrganic: true, isBestSeller: true, rating: 4.6, reviewCount: 189, soldCount: 900 },
  { name: 'Red Apples (Kashmir)', slug: 'red-apples-kashmir', categorySlug: 'fruits', price: 240, discountPrice: 199, stock: 120, weight: 1, unit: 'kg', description: 'Premium Kashmir red apples, crisp and sweet. Individually waxed for freshness.', thumbnailImage: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=600']), isFeatured: true, rating: 4.7, reviewCount: 156, soldCount: 600 },
  { name: 'Fresh Pomegranate', slug: 'fresh-pomegranate', categorySlug: 'fruits', price: 180, discountPrice: 150, stock: 80, weight: 1, unit: 'kg', description: 'Juicy pomegranates bursting with antioxidants. Great for juices and salads.', thumbnailImage: 'https://images.unsplash.com/photo-1615485500834-bc10199bc727?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1615485500834-bc10199bc727?w=600']), isNewArrival: true, rating: 4.5, reviewCount: 78, soldCount: 250 },

  // Grains & Pulses
  { name: 'Basmati Rice (Premium)', slug: 'basmati-rice-premium', categorySlug: 'grains-pulses', price: 220, discountPrice: 185, stock: 200, weight: 5, unit: 'kg', description: 'Aged premium basmati rice with long, aromatic grains. Perfect for biryani, pulao and special occasions.', thumbnailImage: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600']), isFeatured: true, isBestSeller: true, rating: 4.8, reviewCount: 412, soldCount: 1500 },
  { name: 'Masoor Dal (Red Lentils)', slug: 'masoor-dal', categorySlug: 'grains-pulses', price: 130, discountPrice: 110, stock: 300, weight: 1, unit: 'kg', description: 'Wholesome red lentils, rich in protein and fibre. Quick cooking and highly nutritious.', thumbnailImage: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600']), isBestSeller: true, rating: 4.5, reviewCount: 234, soldCount: 800 },
  { name: 'Moong Dal (Split Yellow)', slug: 'moong-dal-split', categorySlug: 'grains-pulses', price: 140, discountPrice: 118, stock: 250, weight: 1, unit: 'kg', description: 'Easily digestible split moong dal. High in protein, perfect for khichdi and soups.', thumbnailImage: 'https://images.unsplash.com/photo-1599677946289-53ad0068ab82?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1599677946289-53ad0068ab82?w=600']), rating: 4.4, reviewCount: 167, soldCount: 500 },
  { name: 'Whole Wheat Atta', slug: 'whole-wheat-atta', categorySlug: 'grains-pulses', price: 85, discountPrice: 72, stock: 400, weight: 5, unit: 'kg', description: 'Stone-ground whole wheat atta, retains natural bran and germ. Makes soft rotis and breads.', thumbnailImage: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600']), isBestSeller: true, rating: 4.6, reviewCount: 289, soldCount: 1100 },

  // Dairy
  { name: 'Farm Fresh Paneer', slug: 'farm-fresh-paneer', categorySlug: 'dairy', price: 120, discountPrice: 100, stock: 100, weight: 200, unit: 'g', description: 'Soft and fresh paneer made from pure cow milk on our farm daily. Ideal for all Indian dishes.', thumbnailImage: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=600']), isFeatured: true, isBestSeller: true, rating: 4.7, reviewCount: 198, soldCount: 700 },
  { name: 'Pure Desi Ghee', slug: 'pure-desi-ghee', categorySlug: 'dairy', price: 580, discountPrice: 499, stock: 80, weight: 500, unit: 'g', description: 'Traditional bilona method desi cow ghee. Pure, aromatic and nutrient-rich. No additives.', thumbnailImage: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600']), isFeatured: true, isOrganic: true, rating: 4.9, reviewCount: 312, soldCount: 600 },
  { name: 'Fresh Curd (Dahi)', slug: 'fresh-curd-dahi', categorySlug: 'dairy', price: 60, discountPrice: 50, stock: 150, weight: 500, unit: 'g', description: 'Thick, creamy homestyle curd made from full-fat cow milk. Rich in probiotics.', thumbnailImage: 'https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=600']), isBestSeller: true, rating: 4.5, reviewCount: 145, soldCount: 400 },

  // Spices
  { name: 'Turmeric Powder (Haldi)', slug: 'turmeric-powder', categorySlug: 'spices', price: 120, discountPrice: 95, stock: 200, weight: 200, unit: 'g', description: 'Premium Erode turmeric with high curcumin content. Vibrant color, strong aroma and medicinal properties.', thumbnailImage: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600']), isFeatured: true, rating: 4.7, reviewCount: 267, soldCount: 900 },
  { name: 'Red Chilli Powder', slug: 'red-chilli-powder', categorySlug: 'spices', price: 110, discountPrice: 89, stock: 180, weight: 200, unit: 'g', description: 'Hot and aromatic Kashmiri red chilli powder. Deep red color, moderate heat. Perfect for curries.', thumbnailImage: 'https://images.unsplash.com/photo-1548043487-33f99b7c8de1?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1548043487-33f99b7c8de1?w=600']), isBestSeller: true, rating: 4.6, reviewCount: 189, soldCount: 700 },
  { name: 'Garam Masala Blend', slug: 'garam-masala-blend', categorySlug: 'spices', price: 150, discountPrice: 125, stock: 150, weight: 100, unit: 'g', description: 'Authentic blend of 12 whole spices including cardamom, cloves, cinnamon and black pepper. Freshly ground.', thumbnailImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600']), isFeatured: true, rating: 4.8, reviewCount: 234, soldCount: 600 },

  // Oils
  { name: 'Cold Pressed Coconut Oil', slug: 'cold-pressed-coconut-oil', categorySlug: 'oils', price: 450, discountPrice: 380, stock: 100, weight: 1, unit: 'L', description: 'Virgin cold-pressed coconut oil, unrefined and unprocessed. Retains all natural nutrients and coconut aroma.', thumbnailImage: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600']), isFeatured: true, isOrganic: true, rating: 4.8, reviewCount: 198, soldCount: 400 },
  { name: 'Groundnut Oil (Cold Pressed)', slug: 'groundnut-oil-cold-pressed', categorySlug: 'oils', price: 280, discountPrice: 240, stock: 150, weight: 1, unit: 'L', description: 'Traditional wood-pressed peanut oil. High smoke point, rich nutty flavor perfect for Indian cooking.', thumbnailImage: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600']), isBestSeller: true, rating: 4.6, reviewCount: 156, soldCount: 500 },

  // Organic
  { name: 'Organic Honey (Wild Forest)', slug: 'organic-honey-wild-forest', categorySlug: 'organic', price: 450, discountPrice: 380, stock: 80, weight: 500, unit: 'g', description: 'Raw, unprocessed wild forest honey collected by tribal beekeepers. No added sugar or preservatives.', thumbnailImage: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600']), isFeatured: true, isOrganic: true, isBestSeller: true, rating: 4.9, reviewCount: 423, soldCount: 800 },
  { name: 'Organic Black Pepper', slug: 'organic-black-pepper', categorySlug: 'organic', price: 280, discountPrice: 240, stock: 100, weight: 100, unit: 'g', description: 'Certified organic black peppercorns from Kerala. Piperine-rich, intense flavor. Freshly ground for maximum aroma.', thumbnailImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600']), isOrganic: true, isNewArrival: true, rating: 4.7, reviewCount: 89, soldCount: 200 },

  // Grocery
  { name: 'Rock Salt (Sendha Namak)', slug: 'rock-salt-sendha-namak', categorySlug: 'grocery', price: 80, discountPrice: 65, stock: 300, weight: 1, unit: 'kg', description: 'Pure Himalayan pink rock salt, naturally mineral rich. Unrefined and chemical free.', thumbnailImage: 'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=600']), rating: 4.4, reviewCount: 112, soldCount: 400 },
  { name: 'Jaggery (Organic Gud)', slug: 'jaggery-organic-gud', categorySlug: 'grocery', price: 120, discountPrice: 99, stock: 200, weight: 1, unit: 'kg', description: 'Traditional sugarcane jaggery made without chemicals. Rich in iron and minerals. Natural sweetener.', thumbnailImage: 'https://images.unsplash.com/photo-1614859324543-5685f5657b6a?w=400', images: JSON.stringify(['https://images.unsplash.com/photo-1614859324543-5685f5657b6a?w=600']), isOrganic: true, isBestSeller: true, rating: 4.6, reviewCount: 178, soldCount: 600 },
]

async function main() {
  console.log('🌱 Starting seed...')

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
      description: '20% off on organic products',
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
