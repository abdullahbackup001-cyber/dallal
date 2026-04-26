import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Favorite } from '@/types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  favorites: Favorite[]
  searchHistory: { query: string; category: string; timestamp: string }[]

  setUser: (user: User | null) => void
  login: (user: User) => void
  logout: () => void
  addFavorite: (fav: Favorite) => void
  removeFavorite: (id: string) => void
  addToHistory: (query: string, category: string) => void
  clearHistory: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      favorites: [],
      searchHistory: [],

      setUser: (user) => set({ user, isAuthenticated: !!user }),
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),

      addFavorite: (fav) => {
        const existing = get().favorites.find((f) => f.id === fav.id)
        if (!existing) set({ favorites: [...get().favorites, fav] })
      },
      removeFavorite: (id) =>
        set({ favorites: get().favorites.filter((f) => f.id !== id) }),

      addToHistory: (query, category) => {
        const entry = { query, category, timestamp: new Date().toISOString() }
        const history = [entry, ...get().searchHistory.filter((h) => h.query !== query)].slice(0, 50)
        set({ searchHistory: history })
      },
      clearHistory: () => set({ searchHistory: [] }),
    }),
    { name: 'dalal-auth' }
  )
)
