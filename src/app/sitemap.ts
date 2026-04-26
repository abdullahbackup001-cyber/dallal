import { getAllProductIds } from '@/lib/product-lookup'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const ids = getAllProductIds()
  const base = process.env.NEXT_PUBLIC_APP_URL ?? 'https://dalal.sa'
  const now = new Date()
  return [
    { url: base, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/search`, lastModified: now, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${base}/basket`, lastModified: now, changeFrequency: 'weekly', priority: 0.5 },
    ...ids.map(id => ({
      url: `${base}/product/${id}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ]
}
