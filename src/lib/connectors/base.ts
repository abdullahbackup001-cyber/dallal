import type { SearchResult, PlatformConnector, ConnectorStatus } from '@/types'

export type { PlatformConnector, ConnectorStatus }

export function buildSearchResult(
  overrides: Partial<SearchResult> & {
    id: string
    platform_id: string
    platform_name_ar: string
    platform_name_en: string
    redirect_url: string
  }
): SearchResult {
  return {
    platform_logo_url: `/platforms/${overrides.platform_id}.png`,
    product_name_ar: overrides.product_name_ar ?? '',
    product_name_en: overrides.product_name_en,
    product_image_url: overrides.product_image_url,
    base_price: null,
    delivery_fee: null,
    total_price: null,
    currency: 'SAR',
    in_stock: null,
    delivery_time_text: undefined,
    rating: undefined,
    is_affiliate: false,
    confidence_score: 100,
    last_updated: new Date().toISOString(),
    is_redirect_only: false,
    redirect_label_ar: undefined,
    ...overrides,
  }
}
