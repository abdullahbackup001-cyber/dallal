// Amazon SA Connector — Type A (Affiliate Link)
import type { SearchResult, ConnectorStatus } from '@/types'
import { buildSearchResult } from './base'

const AFFILIATE_ID = process.env.AMAZON_SA_AFFILIATE_ID ?? 'YOUR_TAG_HERE'
const BASE_URL = 'https://www.amazon.sa'

export const amazonSAConnector = {
  platform_id: 'amazon_sa',

  isEnabled: () => true,

  buildRedirectUrl(query: string): string {
    return `${BASE_URL}/s?k=${encodeURIComponent(query)}&tag=${AFFILIATE_ID}&ref=sr_pg_1`
  },

  async search(query: string, _category: string, _city: string): Promise<SearchResult[]> {
    return [
      buildSearchResult({
        id: `amazon_sa_${Date.now()}`,
        platform_id: 'amazon_sa',
        platform_name_ar: 'أمازون السعودية',
        platform_name_en: 'Amazon Saudi Arabia',
        product_name_ar: `نتائج "${query}" على أمازون السعودية`,
        product_name_en: `"${query}" results on Amazon Saudi Arabia`,
        redirect_url: amazonSAConnector.buildRedirectUrl(query),
        is_affiliate: true,
        confidence_score: 95,
        is_redirect_only: false,
        delivery_time_text: '1-3 أيام',
        delivery_fee: 0,
        base_price: null,
        total_price: null,
      }),
    ]
  },

  getStatus: (): ConnectorStatus => 'active',
}
