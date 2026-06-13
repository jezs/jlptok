import { create } from 'zustand'
import type { GrammarPattern, GrammarCategory } from '../types'
import { n1GrammarPatterns } from '../data/n1Grammar'

interface GrammarStore {
  patterns: GrammarPattern[]
  query: string
  selectedCategory: GrammarCategory | null
  favorites: Set<string>

  setQuery: (q: string) => void
  setCategory: (cat: GrammarCategory | null) => void
  toggleFavorite: (id: string) => void
  getById: (id: string) => GrammarPattern | undefined
  filtered: () => GrammarPattern[]
}

export const useGrammarStore = create<GrammarStore>((set, get) => ({
  patterns: n1GrammarPatterns,
  query: '',
  selectedCategory: null,
  favorites: new Set(),

  setQuery: (query) => set({ query }),
  setCategory: (selectedCategory) => set({ selectedCategory }),

  toggleFavorite: (id) =>
    set((state) => {
      const favorites = new Set(state.favorites)
      favorites.has(id) ? favorites.delete(id) : favorites.add(id)
      return { favorites }
    }),

  getById: (id) => get().patterns.find((p) => p.id === id),

  filtered: () => {
    const { patterns, query, selectedCategory } = get()
    return patterns.filter((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false
      if (!query) return true
      const q = query.toLowerCase()
      return (
        p.pattern.includes(q) ||
        p.reading.includes(q) ||
        p.meaning.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q))
      )
    })
  },
}))
