import { Search, X, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { useGrammarStore } from '../../store/grammarStore'
import { categoryLabels } from '../../data/n1Grammar'
import type { GrammarCategory } from '../../types'

const CATEGORIES = Object.entries(categoryLabels) as [GrammarCategory, string][]

export function GrammarSearch() {
  const { query, setQuery, selectedCategory, setCategory } = useGrammarStore()
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search patterns, readings, meanings…"
          className="w-full bg-surface-1 border border-surface-2/50 rounded-xl pl-9 pr-10 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-colors"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowFilters((v) => !v)}
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-colors ${
            showFilters || selectedCategory
              ? 'bg-accent/10 border-accent/40 text-accent'
              : 'bg-surface-1 border-surface-2/50 text-slate-400 hover:text-slate-300'
          }`}
        >
          <SlidersHorizontal size={13} />
          Filter
          {selectedCategory && <span className="bg-accent text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center">1</span>}
        </button>

        {selectedCategory && (
          <button
            onClick={() => setCategory(null)}
            className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            <X size={12} /> Clear
          </button>
        )}
      </div>

      {showFilters && (
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map(([id, label]) => (
            <button
              key={id}
              onClick={() => setCategory(selectedCategory === id ? null : id)}
              className={`text-xs px-2.5 py-1 rounded-lg border transition-colors ${
                selectedCategory === id
                  ? 'bg-accent text-white border-accent'
                  : 'bg-surface-1 border-surface-2/50 text-slate-400 hover:border-surface-3 hover:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
