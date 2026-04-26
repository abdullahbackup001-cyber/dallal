import { notFound } from 'next/navigation'
import { getProductById } from '@/lib/product-lookup'
import type { Metadata } from 'next'
import ProductDetailClient from './ProductDetailClient'

interface Props { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const product = getProductById(id)
  if (!product) return { title: 'دلال | منتج غير موجود' }
  const best = product.offers.reduce((a, b) => a.total_price < b.total_price ? a : b)
  return {
    title: `${product.product_name_ar} — مقارنة الأسعار | دلال`,
    description: `قارن أسعار ${product.product_name_ar} عبر المنصات السعودية. أفضل سعر: ${best.total_price} ر.س`,
    openGraph: {
      title: `دلال — ${product.product_name_ar}`,
      locale: 'ar_SA',
    }
  }
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = getProductById(id)
  if (!product) notFound()
  return <ProductDetailClient product={product} />
}
