// LuLu Hypermarket Connector — Type C (Direct redirect)
import type { SearchResult, ConnectorStatus } from '@/types'
import { buildSearchResult } from './base'

export const luluConnector = {
  platform_id: 'lulu_sa',

  isEnabled: () => true,

  buildRedirectUrl(query: string): string {
    return `https://www.luluhypermarket.com/en-sa/search?q=${encodeURIComponent(query)}`
  },

  async search(query: string, _category: string, _city: string): Promise<SearchResult[]> {
    return [
      buildSearchResult({
        id: `lulu_sa_${Date.now()}`,
        platform_id: 'lulu_sa',
        platform_name_ar: 'لولو هايبرماركت',
        platform_name_en: 'LuLu Hypermarket',
        product_name_ar: `تسوق "${query}" في لولو`,
        product_name_en: `Shop "${query}" at LuLu`,
        redirect_url: luluConnector.buildRedirectUrl(query),
        is_affiliate: false,
        confidence_score: 80,
        is_redirect_only: true,
        delivery_time_text: '2-4 أيام',
        delivery_fee: null,
      }),
    ]
  },

  getStatus: (): ConnectorStatus => 'active',
}
