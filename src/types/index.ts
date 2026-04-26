// =============================================
// DALAL — Core TypeScript Types
// =============================================

export type Currency = 'SAR'

export type IntegrationType = 'affiliate_redirect' | 'manual_redirect' | 'api'

export type Category =
  | 'all'
  | 'electronics'
  | 'grocery'
  | 'food'
  | 'pharmacy'
  | 'fashion'
  | 'books'
  | 'home'

export type SortOption = 'cheapest' | 'fastest' | 'rated'

// ---- Platform ----
export interface Platform {
  platform_id: string
  name_ar: string
  name_en: string
  official_url: string
  app_store_url: string | null
  play_store_url: string | null
  categories: string[]
  affiliate_program: {
    exists: boolean | null
    program_name: string | null
    official_url: string | null
    network: string | null
    commission_range: string | null
    cookie_window_days: number | null
    deep_link_support: boolean
    verified_date: string
  }
  integration: {
    type: IntegrationType
    has_public_api: boolean
    search_method: string
    deep_link_format: string
    status: string
    difficulty?: string
    action_needed?: string
    redirect_label_ar?: string
    notes: string
  }
  legal: {
    tos_allows_redirect: boolean
    tos_allows_price_display: boolean
    risk_level: string
  }
  priority_score: number
}

// ---- Search Result ----
export interface SearchResult {
  id: string
  platform_id: string
  platform_name_ar: string
  platform_name_en: string
  platform_logo_url: string
  product_name_ar: string
  product_name_en?: string
  product_image_url?: string
  base_price: number | null
  delivery_fee: number | null
  total_price: number | null
  currency: Currency
  in_stock: boolean | null
  delivery_time_text?: string
  rating?: number
  redirect_url: string
  is_affiliate: boolean
  confidence_score: number
  last_updated: string
  is_redirect_only: boolean
  redirect_label_ar?: string
}

// ---- Search Params ----
export interface SearchParams {
  q: string
  cat?: Category
  city?: string
  sort?: SortOption
  page?: number
  limit?: number
}

// ---- City ----
export interface City {
  id: string
  name_ar: string
  name_en: string
  region: string
  coordinates: { lat: number; lng: number }
}

// ---- User (stub for Sprint 1) ----
export interface User {
  id: string
  phone?: string
  email?: string
  name?: string
  city?: string
}

// ---- Favorite ----
export interface Favorite {
  id: string
  platform_id: string
  product_name: string
  product_url: string
  last_price: number | null
  saved_at: string
}

// ---- Click Event ----
export interface ClickEvent {
  platform_id: string
  product_id?: string
  result_url: string
  query?: string
  user_id?: string
}

// ---- Connector ----
export type ConnectorStatus = 'active' | 'inactive' | 'error'

export interface PlatformConnector {
  platform_id: string
  isEnabled(): boolean
  search(query: string, category: string, city: string): Promise<SearchResult[]>
  buildRedirectUrl(query: string, product_id?: string): string
  getStatus(): ConnectorStatus
}
