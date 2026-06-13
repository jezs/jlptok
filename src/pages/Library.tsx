import { useNavigate } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useState } from 'react'
import { Header } from '../components/layout/Header'
import { GrammarCard } from '../components/grammar/GrammarCard'
import { GrammarSearch } from '../components/grammar/GrammarSearch'
import { useGrammarStore } from '../store/grammarStore'

type Tab = 'all' | 'favorites'

export function Library() {
  const navigate = useNavigate()
  const { filtered, favorites, patterns } = useGrammarStore()
  const [tab, setTab] = useState<Tab>('all')

  const displayPatterns =
    tab === 'favorites'
      ? patterns.filter((p) => favorites.has(p.id))
      : filtered()

  return (
    <div>
      <Header
        title="Grammar Library"
        subtitle={`${patterns.length} N1 patterns`}
      />

      <div className="px-4 pt-4 pb-4 space-y-4">
        {/* Tabs */}
        <div className="flex gap-1 bg-surface-1 p-1 rounded-xl">
          {(['all', 'favorites'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                tab === t
                  ? 'bg-surface-2 text-slate-200 shadow-sm'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {t === 'favorites' && <Heart size={13} fill={tab === 'favorites' ? 'currentColor' : 'none'} />}
              {t === 'all' ? 'All Patterns' : `Favorites (${favorites.size})`}
            </button>
          ))}
        </div>

        {tab === 'all' && <GrammarSearch />}

        {displayPatterns.length === 0 ? (
          <div className="text-center py-16 text-slate-600">
            <Heart size={32} className="mx-auto mb-2 opacity-30" strokeWidth={1.5} />
            <p className="text-sm">
              {tab === 'favorites' ? 'No favorites yet. Tap ♡ on any pattern.' : 'No results.'}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {displayPatterns.map((p) => (
              <GrammarCard
                key={p.id}
                pattern={p}
                onSelect={(id) => navigate(`/create?grammar=${id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
