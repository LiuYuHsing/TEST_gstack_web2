import { create } from 'zustand'

interface UIState {
  viewMode: 'grid' | 'list'
  setViewMode: (mode: 'grid' | 'list') => void
  selectedCategory: string | null
  setSelectedCategory: (cat: string | null) => void
}

export const useUIStore = create<UIState>((set) => ({
  viewMode: 'grid',
  setViewMode: (mode) => set({ viewMode: mode }),
  selectedCategory: null,
  setSelectedCategory: (cat) => set({ selectedCategory: cat }),
}))
