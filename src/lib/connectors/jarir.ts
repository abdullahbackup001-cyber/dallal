// Jarir Connector — Type C (Manual redirect via ArabClicks)
import type { SearchResult, ConnectorStatus } from '@/types'
import { buildSearchResult } from './base'

const ARABCLICKS_ID = process.env.ARABCLICKS_ID ?? 'YOUR_ID_HERE'

export const jarirConnector = {
  platform_id: 'jarir',

  isEnabled: () => true,

  buildRedirectUrl(query: string): string {
    // Via ArabClicks deep link when registered; fallback to direct search
    if (ARABCLICKS_ID !== 'YOUR_ID_HERE') {
      return `https://arabclicks.com/track?pid=${ARABCLICKS_ID}&url=${encodeURIComponent(`https://www.jarir.com/sa-en/catalogsearch/result/?q=${encodeURIComponent(query)}`)}`
    }
    return `https://www.jarir.com/sa-en/catalogsearch/result/?q=${encodeURIComponent(query)}`
  },

  async search(query: string, _category: string, _city: string): Promise<SearchResult[]> {
    return [
      buildSearchResult({
        id: `jarir_${Date.now()}`,
        platform_id: 'jarir',
        platform_name_ar: 'مكتبة جرير',
        platform_name_en: 'Jarir Bookstore',
        product_name_ar: `نتائج "${query}" في جرير`,
        product_name_en: `"${query}" results at Jarir`,
        redirect_url: jarirConnector.buildRedirectUrl(query),
        is_affiliate: ARABCLICKS_ID !== 'YOUR_ID_HERE',
        confidence_score: 85,
        is_redirect_only: false,
        delivery_time_text: '2-4 أيام',
        delivery_fee: null,
      }),
    ]
  },

  getStatus: (): ConnectorStatus => 'active',
}
