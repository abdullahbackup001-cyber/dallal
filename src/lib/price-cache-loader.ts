import type { CachedProduct } from './fuzzy-matcher'
import electronicsRaw from '@/data/price-cache/electronics.json'
import groceryRaw from '@/data/price-cache/grocery.json'
import pharmacyRaw from '@/data/price-cache/pharmacy.json'
import fashionRaw from '@/data/price-cache/fashion.json'

export const CATALOG_BY_CATEGORY: Record<string, CachedProduct[]> = {
  electronics: electronicsRaw as CachedProduct[],
  grocery: groceryRaw as CachedProduct[],
  pharmacy: pharmacyRaw as CachedProduct[],
  fashion: fashionRaw as CachedProduct[],
}

export const ALL_CATALOG: CachedProduct[] = [
  ...electronicsRaw,
  ...groceryRaw,
  ...pharmacyRaw,
  ...fashionRaw,
] as CachedProduct[]

export function getCatalogForCategory(category: string): CachedProduct[] {
  if (category === 'all') return ALL_CATALOG
  return CATALOG_BY_CATEGORY[category] ?? ALL_CATALOG
}
