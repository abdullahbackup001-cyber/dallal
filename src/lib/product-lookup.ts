import { ALL_CATALOG } from './price-cache-loader'
import type { CachedProduct } from './fuzzy-matcher'

export function getProductById(id: string): CachedProduct | null {
  return ALL_CATALOG.find(p => p.id === id) ?? null
}

export function getAllProductIds(): string[] {
  return ALL_CATALOG.map(p => p.id)
}
