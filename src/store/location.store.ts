import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { City } from '@/types'

interface LocationState {
  selectedCity: City | null
  cityId: string
  isDetecting: boolean
  setCity: (city: City) => void
  setCityId: (id: string) => void
  setDetecting: (v: boolean) => void
  clearLocation: () => void
}

export const useLocationStore = create<LocationState>()(
  persist(
    (set) => ({
      selectedCity: null,
      cityId: 'riyadh',
      isDetecting: false,

      setCity: (city) => set({ selectedCity: city, cityId: city.id }),
      setCityId: (id) => set({ cityId: id }),
      setDetecting: (isDetecting) => set({ isDetecting }),
      clearLocation: () => set({ selectedCity: null, cityId: 'riyadh' }),
    }),
    { name: 'dalal-location' }
  )
)
