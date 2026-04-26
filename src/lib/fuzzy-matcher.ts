import { normalizeArabic, tokenize } from './arabic-normalizer'
import type { SearchResult } from '@/types'

export interface CachedOffer {
  platform_id: string
  platform_name_ar: string
  platform_name_en: string
  price: number
  delivery_fee: number
  total_price: number
  product_url: string
  affiliate_url: string
  last_verified: string
  verified_by: 'manual' | 'user_report'
  confidence: 'high' | 'medium' | 'low'
  in_stock?: boolean
  image_url?: string
}

export interface CachedProduct {
  id: string
  product_name_ar: string
  product_name_en: string
  search_keywords: string[]
  category: string
  brand?: string
  offers: CachedOffer[]
}

export interface FuzzyResult {
  product: CachedProduct
  offer: CachedOffer
  score: number
  match_type: 'exact' | 'full_token' | 'partial_token' | 'brand' | 'none'
}

// Common Arabic loan-word → English equivalents
const AR_EN_MAP: Record<string, string[]> = {
  'برو': ['pro'],
  'اير': ['air'],
  'ماكس': ['max'],
  'الترا': ['ultra'],
  'ميني': ['mini'],
  'بلس': ['plus'],
  'بلاي ستيشن': ['playstation', 'ps5', 'ps4'],
  'بلايستيشن': ['playstation'],
  'اكس بوكس': ['xbox'],
  'ايفون': ['iphone'],
  'سامسونج': ['samsung'],
  'جالكسي': ['galaxy'],
  'ماك بوك': ['macbook'],
  'ايباد': ['ipad'],
  'ايربود': ['airpod', 'airpods'],
  'لابتوب': ['laptop'],
  'شاشه': ['tv', 'screen', 'monitor'],
  'واي': ['whey'],
  'نسكافيه': ['nescafe'],
  'بامبرز': ['pampers'],
  'ليبتون': ['lipton'],
  'ديتول': ['dettol'],
  'سنتروم': ['centrum'],
  'اوميجا': ['omega'],
  'دايسون': ['dyson'],
  'نايكي': ['nike'],
  'اديداس': ['adidas'],
  'ليفايز': ['levis', "levi's"],
  'كانون': ['canon'],
  'سوني': ['sony'],
  'دايل': ['dell'],
  'جرير': ['jarir'],
}

/** Expand Arabic tokens to also include English equivalents */
function expandTokens(tokens: string[]): string[] {
  const expanded = [...tokens]
  for (const token of tokens) {
    for (const [ar, ens] of Object.entries(AR_EN_MAP)) {
      if (token === ar || ar.includes(token)) {
        expanded.push(...ens)
      }
    }
  }
  return expanded
}

/**
 * Score a single product against a query string.
 * Returns 0–100.
 */
export function scoreProduct(query: string, product: CachedProduct): number {
  const normQuery = normalizeArabic(query)
  const rawTokens = tokenize(query)
  // Expand with transliteration equivalents
  const queryTokens = expandTokens(rawTokens)

  // Collect all searchable text for this product
  const targets = [
    product.product_name_ar,
    product.product_name_en,
    ...product.search_keywords,
    product.brand ?? '',
  ].map(normalizeArabic)

  // Combined for broad checks
  const combinedTarget = targets.join(' ')

  // Exact match on any field
  if (targets.some((t) => t === normQuery)) return 100

  // Substring match on product name (both directions)
  if (targets.slice(0, 2).some((t) => t.includes(normQuery) || normQuery.includes(t))) return 95

  // Check expanded tokens against all targets
  const matchedTokens = queryTokens.filter((qt) =>
    qt.length >= 2 && targets.some((t) => t.includes(qt))
  )
  // Unique original tokens matched (to avoid counting expansions multiple times)
  const originalMatched = rawTokens.filter((rt) => {
    const expansions = [rt, ...(AR_EN_MAP[rt] ?? [])]
    return expansions.some((e) => combinedTarget.includes(e))
  })

  const ratio = rawTokens.length > 0 ? originalMatched.length / rawTokens.length : 0

  if (ratio === 1 && rawTokens.length > 0) return 90
  if (ratio >= 0.75) return Math.round(75 + ratio * 15)
  if (ratio >= 0.5) return Math.round(55 + ratio * 20)
  if (ratio >= 0.25) return Math.round(40 + ratio * 15)

  // Brand-only match
  const brandNorm = normalizeArabic(product.brand ?? '')
  if (brandNorm && (normQuery.includes(brandNorm) || combinedTarget.includes(rawTokens[0] ?? ''))) {
    return 35
  }

  return 0
}

/**
 * Fuzzy-search all cached products and return scored SearchResult[].
 * Only returns items with score >= minScore.
 */
export function fuzzySearch(
  query: string,
  catalog: CachedProduct[],
  minScore = 40
): Array<SearchResult & { _score: number; _match_type: string }> {
  const results: Array<SearchResult & { _score: number; _match_type: string }> = []

  for (const product of catalog) {
    const score = scoreProduct(query, product)
    if (score < minScore) continue

    for (const offer of product.offers) {
      const matchType =
        score >= 95 ? 'exact' :
        score >= 80 ? 'full_token' :
        score >= 55 ? 'partial_token' : 'brand'

      results.push({
        id: `${product.id}_${offer.platform_id}`,
        platform_id: offer.platform_id,
        platform_name_ar: offer.platform_name_ar,
        platform_name_en: offer.platform_name_en,
        platform_logo_url: `/platforms/${offer.platform_id}.svg`,
        product_name_ar: product.product_name_ar,
        product_name_en: product.product_name_en,
        product_image_url: offer.image_url,
        base_price: offer.price,
        delivery_fee: offer.delivery_fee,
        total_price: offer.total_price,
        currency: 'SAR',
        in_stock: offer.in_stock ?? true,
        delivery_time_text: undefined,
        rating: undefined,
        redirect_url: offer.affiliate_url || offer.product_url,
        is_affiliate: !!offer.affiliate_url,
        confidence_score: score,
        last_updated: offer.last_verified,
        is_redirect_only: false,
        redirect_label_ar: undefined,
        // extra
        _score: score,
        _match_type: matchType,
        _last_verified: offer.last_verified,
        _verified_by: offer.verified_by,
        _price_confidence: offer.confidence,
      } as SearchResult & { _score: number; _match_type: string })
    }
  }

  // Sort by score desc, then by total_price asc
  results.sort((a, b) => {
    if (b._score !== a._score) return b._score - a._score
    return (a.total_price ?? Infinity) - (b.total_price ?? Infinity)
  })

  return results
}

/**
 * Find alternative suggestions when no good match is found.
 */
export function findAlternatives(
  query: string,
  catalog: CachedProduct[],
  limit = 3
): CachedProduct[] {
  // Try to find by brand/category even if score is low
  const scored = catalog
    .map((p) => ({ product: p, score: scoreProduct(query, p) }))
    .filter((r) => r.score >= 20)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)

  return scored.map((r) => r.product)
}
