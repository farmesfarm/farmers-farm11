import { prisma } from '@/lib/prisma'
import { AdminProductsClient } from '@/components/admin/AdminProductsClient'

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: { page?: string; search?: string }
}) {
  const page = parseInt(searchParams.page || '1')
  const search = searchParams.search || ''
  const limit = 15
  const skip = (page - 1) * limit

  const where: any = {}
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { category: { name: { contains: search } } },
    ]
  }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.product.count({ where }),
  ])

  return <AdminProductsClient products={products} total={total} page={page} search={search} />
}
