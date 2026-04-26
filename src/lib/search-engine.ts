import type { SearchResult, Category, SortOption } from '@/types'
import { fuzzySearch, findAlternatives } from './fuzzy-matcher'
import { getCatalogForCategory, ALL_CATALOG } from './price-cache-loader'
// Connector fallbacks for platforms not covered by cache
import { amazonSAConnector } from './connectors/amazon-sa'
import { noonConnector } from './connectors/noon'
import { hungerStationConnector } from './connectors/hunger-station'

const REDIRECT_ONLY_CONNECTORS = [hungerStationConnector]

export interface SearchEngineOptions {
  query: string
  category: Category
  city: string
  sort: SortOption
  page?: number
  limit?: number
}

export interface SearchEngineResult {
  results: SearchResult[]
  alternatives: SearchResult[]
  match_quality: 'exact' | 'fuzzy' | 'redirect_only' | 'none'
  total: number
}

export async function runSearch(options: SearchEngineOptions): Promise<SearchEngineResult> {
  const { query, category, city, sort, page = 1, limit = 20 } = options

  // --- Layer 1: Fuzzy search against price cache ---
  const catalog = getCatalogForCategory(category)
  const fuzzyResults = fuzzySearch(query, catalog, 40)

  // Determine match quality
  const topScore = fuzzyResults[0]?._score ?? 0
  let matchQuality: SearchEngineResult['match_quality'] =
    topScore >= 90 ? 'exact' :
    topScore >= 40 ? 'fuzzy' : 'none'

  // --- Layer 2: Redirect-only connectors (food etc.) ---
  const redirectResults: SearchResult[] = []
  if (category === 'food' || category === 'all') {
    for (const conn of REDIRECT_ONLY_CONNECTORS) {
      if (conn.isEnabled()) {
        const r = await conn.search(query, category, city).catch(() => [])
        redirectResults.push(...r)
      }
    }
    if (redirectResults.length > 0 && matchQuality === 'none') {
      matchQuality = 'redirect_only'
    }
  }

  // --- Layer 3: Connector fallback when cache has NO results ---
  const connectorFallback: SearchResult[] = []
  if (fuzzyResults.length === 0 && category !== 'food') {
    const connectors = [amazonSAConnector, noonConnector]
    const settled = await Promise.allSettled(
      connectors.map((c) => c.search(query, category, city))
    )
    for (const r of settled) {
      if (r.status === 'fulfilled') connectorFallback.push(...r.value)
    }
  }

  // --- Merge and deduplicate ---
  const merged = [
    ...fuzzyResults,
    ...redirectResults,
    ...connectorFallback,
  ]

  // --- Sort ---
  const sorted = sortResults(merged, sort, topScore)

  // --- Find alternatives if no good cache match ---
  let alternatives: SearchResult[] = []
  if (topScore < 40 && category !== 'food') {
    const altProducts = findAlternatives(query, ALL_CATALOG, 3)
    for (const p of altProducts) {
      const altOffers = fuzzySearch(p.search_keywords[0] ?? p.product_name_en, [p], 0)
      alternatives.push(...altOffers.slice(0, 2))
    }
  }

  const start = (page - 1) * limit
  const paged = sorted.slice(start, start + limit)

  return {
    results: paged,
    alternatives,
    match_quality: matchQuality,
    total: sorted.length,
  }
}

function sortResults(
  results: SearchResult[],
  sort: SortOption,
  _topScore: number
): SearchResult[] {
  return [...results].sort((a, b) => {
    // Always prioritize higher confidence score first
    const scoreDiff = b.confidence_score - a.confidence_score
    if (scoreDiff !== 0) return scoreDiff

    // Within same score, apply user's sort
    if (sort === 'cheapest') {
      if (a.total_price === null && b.total_price === null) return 0
      if (a.total_price === null) return 1
      if (b.total_price === null) return -1
      return a.total_price - b.total_price
    }
    if (sort === 'rated') return (b.rating ?? 0) - (a.rating ?? 0)
    return 0
  })
}
