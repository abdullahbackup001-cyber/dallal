import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { SearchResult, SearchParams, SortOption, Category } from '@/types'

interface SearchState {
  query: string
  category: Category
  city: string
  sort: SortOption
  results: SearchResult[]
  isLoading: boolean
  error: string | null
  totalResults: number

  setQuery: (q: string) => void
  setCategory: (cat: Category) => void
  setCity: (city: string) => void
  setSort: (sort: SortOption) => void
  setResults: (results: SearchResult[]) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  reset: () => void
}

export const useSearchStore = create<SearchState>((set) => ({
  query: '',
  category: 'all',
  city: 'riyadh',
  sort: 'cheapest',
  results: [],
  isLoading: false,
  error: null,
  totalResults: 0,

  setQuery: (q) => set({ query: q }),
  setCategory: (cat) => set({ category: cat }),
  setCity: (city) => set({ city }),
  setSort: (sort) => set({ sort }),
  setResults: (results) => set({ results, totalResults: results.length }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  reset: () => set({ query: '', results: [], error: null, totalResults: 0 }),
}))
