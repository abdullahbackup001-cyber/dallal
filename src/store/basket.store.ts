import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface BasketItem {
  id: string
  product_name_ar: string
  product_name_en?: string
  quantity: number
  platform_id: string
  platform_name_ar: string
  price: number
  delivery_fee: number
  total_price: number
  product_url: string
  image_url?: string
}

export interface PlatformTotal {
  platform_id: string
  platform_name_ar: string
  items_found: number
  items_total: number
  subtotal: number
  delivery_fee: number
  grand_total: number
  missing_items: string[]
  redirect_url: string
  coverage_percent: number
}

interface BasketStore {
  items: BasketItem[]
  isOpen: boolean
  addItem: (item: BasketItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, qty: number) => void
  clearBasket: () => void
  setOpen: (open: boolean) => void
  getPlatformTotals: () => PlatformTotal[]
}

const PLATFORM_URLS: Record<string, string> = {
  amazon_sa: 'https://www.amazon.sa',
  noon_sa: 'https://www.noon.com/saudi-ar',
  jarir: 'https://www.jarir.com/sa-en',
  extra: 'https://www.extra.com/en-sa',
  lulu_sa: 'https://www.luluhypermarket.com/en-sa',
}

export const useBasketStore = create<BasketStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (newItem) => {
        set((state) => {
          // If same product+platform exists, increase qty
          const existing = state.items.find((i) => i.id === newItem.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === newItem.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            }
          }
          return { items: [...state.items, newItem] }
        })
      },

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      updateQuantity: (id, qty) => {
        if (qty <= 0) {
          get().removeItem(id)
          return
        }
        set((state) => ({
          items: state.items.map((i) => i.id === id ? { ...i, quantity: qty } : i),
        }))
      },

      clearBasket: () => set({ items: [] }),
      setOpen: (isOpen) => set({ isOpen }),

      getPlatformTotals: (): PlatformTotal[] => {
        const { items } = get()
        if (items.length === 0) return []

        // Collect all unique platforms represented in the basket
        const platformIds = [...new Set(items.map((i) => i.platform_id))]

        // For each platform, compute totals
        return platformIds.map((pid) => {
          const platformItems = items.filter((i) => i.platform_id === pid)
          const platformName = platformItems[0]?.platform_name_ar ?? pid

          const subtotal = platformItems.reduce(
            (sum, i) => sum + i.price * i.quantity, 0
          )

          // Use highest delivery fee among items (platforms typically charge once)
          const delivery = platformItems.reduce(
            (max, i) => Math.max(max, i.delivery_fee), 0
          )

          // Find which basket items are NOT available on this platform
          const missingItems = items
            .filter((i) => i.platform_id !== pid)
            .map((i) => i.product_name_ar)
            // Deduplicate by product name
            .filter((name, idx, arr) => arr.indexOf(name) === idx)
            .slice(0, 3) // show up to 3

          const coverage = platformItems.length / items.length

          return {
            platform_id: pid,
            platform_name_ar: platformName,
            items_found: platformItems.length,
            items_total: items.length,
            subtotal,
            delivery_fee: delivery,
            grand_total: subtotal + delivery,
            missing_items: missingItems,
            redirect_url: PLATFORM_URLS[pid] ?? '#',
            coverage_percent: Math.round(coverage * 100),
          }
        }).sort((a, b) => a.grand_total - b.grand_total)
      },
    }),
    { name: 'dalal-basket' }
  )
)
