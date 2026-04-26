import { NextRequest, NextResponse } from 'next/server'
import { normalizeArabic } from '@/lib/arabic-normalizer'
import { ALL_CATALOG } from '@/lib/price-cache-loader'

let keywordCache: string[] | null = null

function getKeywords(): string[] {
  if (keywordCache) return keywordCache
  const set = new Set<string>()
  for (const product of ALL_CATALOG) {
    for (const kw of product.search_keywords) set.add(kw)
    set.add(product.product_name_ar)
    set.add(product.product_name_en)
  }
  keywordCache = Array.from(set)
  return keywordCache
}

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q') ?? ''
  if (q.length < 1) return NextResponse.json([])
  const norm = normalizeArabic(q)
  const matches = getKeywords()
    .filter(kw => normalizeArabic(kw).includes(norm))
    .slice(0, 6)
  return NextResponse.json(matches, {
    headers: { 'Cache-Control': 'public, max-age=3600' }
  })
}
