// Noon SA Connector — Type A (Affiliate Link)
import type { SearchResult, ConnectorStatus } from '@/types'
import { buildSearchResult } from './base'

const AFFILIATE_ID = process.env.NOON_AFFILIATE_ID ?? 'YOUR_ID_HERE'
const BASE_URL = 'https://www.noon.com/saudi-ar'

export const noonConnector = {
  platform_id: 'noon_sa',

  isEnabled: () => true,

  buildRedirectUrl(query: string): string {
    return `${BASE_URL}/?q=${encodeURIComponent(query)}&ref=${AFFILIATE_ID}`
  },

  async search(query: string, _category: string, _city: string): Promise<SearchResult[]> {
    return [
      buildSearchResult({
        id: `noon_sa_${Date.now()}`,
        platform_id: 'noon_sa',
        platform_name_ar: 'نون السعودية',
        platform_name_en: 'Noon Saudi Arabia',
        product_name_ar: `نتائج "${query}" على نون`,
        product_name_en: `"${query}" results on Noon`,
        redirect_url: noonConnector.buildRedirectUrl(query),
        is_affiliate: true,
        confidence_score: 90,
        is_redirect_only: false,
        delivery_time_text: '1-2 أيام',
        delivery_fee: 0,
      }),
    ]
  },

  getStatus: (): ConnectorStatus => 'active',
}
