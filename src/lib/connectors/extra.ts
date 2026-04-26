// eXtra Connector — Type C (Manual redirect via ArabClicks)
import type { SearchResult, ConnectorStatus } from '@/types'
import { buildSearchResult } from './base'

const ARABCLICKS_ID = process.env.ARABCLICKS_ID ?? 'YOUR_ID_HERE'

export const extraConnector = {
  platform_id: 'extra',

  isEnabled: () => true,

  buildRedirectUrl(query: string): string {
    if (ARABCLICKS_ID !== 'YOUR_ID_HERE') {
      return `https://arabclicks.com/track?pid=${ARABCLICKS_ID}&url=${encodeURIComponent(`https://www.extra.com/en-sa/search?q=${encodeURIComponent(query)}`)}`
    }
    return `https://www.extra.com/en-sa/search?q=${encodeURIComponent(query)}`
  },

  async search(query: string, _category: string, _city: string): Promise<SearchResult[]> {
    return [
      buildSearchResult({
        id: `extra_${Date.now()}`,
        platform_id: 'extra',
        platform_name_ar: 'إكسترا',
        platform_name_en: 'eXtra Electronics',
        product_name_ar: `نتائج "${query}" في إكسترا`,
        product_name_en: `"${query}" results at eXtra`,
        redirect_url: extraConnector.buildRedirectUrl(query),
        is_affiliate: ARABCLICKS_ID !== 'YOUR_ID_HERE',
        confidence_score: 85,
        is_redirect_only: false,
        delivery_time_text: '2-5 أيام',
        delivery_fee: null,
      }),
    ]
  },

  getStatus: (): ConnectorStatus => 'active',
}
