// HungerStation Connector — Type C (App redirect only, food delivery)
import type { SearchResult, ConnectorStatus } from '@/types'
import { buildSearchResult } from './base'

export const hungerStationConnector = {
  platform_id: 'hungerstation_sa',

  isEnabled: () => true,

  buildRedirectUrl(_query: string): string {
    return 'https://hungerstation.com/sa-ar/'
  },

  async search(query: string, category: string, _city: string): Promise<SearchResult[]> {
    // Only return for food category
    if (category !== 'food' && category !== 'all') return []
    return [
      buildSearchResult({
        id: `hungerstation_${Date.now()}`,
        platform_id: 'hungerstation_sa',
        platform_name_ar: 'هنقرستيشن',
        platform_name_en: 'HungerStation',
        product_name_ar: `اطلب "${query}" من هنقرستيشن`,
        product_name_en: `Order "${query}" on HungerStation`,
        redirect_url: hungerStationConnector.buildRedirectUrl(query),
        is_affiliate: false,
        confidence_score: 70,
        is_redirect_only: true,
        redirect_label_ar: 'يفتح التطبيق مباشرة',
        delivery_fee: null,
        delivery_time_text: '30-45 دقيقة',
      }),
    ]
  },

  getStatus: (): ConnectorStatus => 'active',
}
