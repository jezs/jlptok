import { useState } from 'react'
import { ChevronDown, ChevronUp, Heart, BookOpen } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { GrammarPattern } from '../../types'
import { Badge } from '../ui/Badge'
import { categoryColors, categoryLabels } from '../../data/n1Grammar'
import { useGrammarStore } from '../../store/grammarStore'

interface Props {
  pattern: GrammarPattern
  onSelect?: (id: string) => void
}

export function GrammarCard({ pattern, onSelect }: Props) {
  const [expanded, setExpanded] = useState(false)
  const { favorites, toggleFavorite } = useGrammarStore()
  const isFav = favorites.has(pattern.id)

  return (
    <div
      className="bg-surface-1 border border-surface-2/50 rounded-2xl overflow-hidden"
    >
      <div
        className="px-4 py-3.5 flex items-start gap-3 cursor-pointer active:bg-surface-2/30 transition-colors"
        onClick={() => setExpanded((v) => !v)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-jp font-bold text-xl text-slate-100">{pattern.pattern}</span>
            <Badge className={categoryColors[pattern.category]}>
              {categoryLabels[pattern.category]}
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5 font-jp">{pattern.reading}</p>
          <p className="text-sm text-slate-300 mt-1 line-clamp-2">{pattern.meaning}</p>
        </div>
        <div className="flex items-center gap-1 ml-1 shrink-0">
          <button
            onClick={(e) => { e.stopPropagation(); toggleFavorite(pattern.id) }}
            className={`w-8 h-8 flex items-center justify-center rounded-xl transition-colors ${
              isFav ? 'text-accent' : 'text-slate-600 hover:text-slate-400'
            }`}
          >
            <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
          </button>
          <span className="text-slate-600">
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3 border-t border-surface-2/40 pt-3">
              {/* Formation */}
              <div>
                <p className="text-xs text-slate-500 mb-1">接続 Formation</p>
                <code className="text-xs bg-surface-2/60 text-accent px-2.5 py-1.5 rounded-lg block font-mono">
                  {pattern.formation}
                </code>
              </div>

              {/* Notes */}
              {pattern.notes && (
                <div className="text-xs text-slate-400 bg-surface-2/30 rounded-xl px-3 py-2.5 border-l-2 border-gold">
                  {pattern.notes}
                </div>
              )}

              {/* Examples */}
              <div>
                <p className="text-xs text-slate-500 mb-2">例文 Examples</p>
                <div className="space-y-3">
                  {pattern.examples.map((ex, i) => (
                    <div key={i} className="bg-surface-2/30 rounded-xl p-3 space-y-1.5">
                      <p className="text-sm font-jp text-slate-200 leading-relaxed">
                        {ex.japanese.split(ex.highlight).map((part, j, arr) => (
                          <span key={j}>
                            {part}
                            {j < arr.length - 1 && (
                              <mark className="bg-accent/20 text-accent px-0.5 rounded not-italic font-bold">
                                {ex.highlight}
                              </mark>
                            )}
                          </span>
                        ))}
                      </p>
                      <p className="text-xs text-slate-500 font-jp">{ex.reading}</p>
                      <p className="text-xs text-slate-400 italic">{ex.english}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {pattern.tags.map((tag) => (
                  <Badge key={tag} className="bg-surface-2/50 text-slate-500 text-[10px]">
                    #{tag}
                  </Badge>
                ))}
              </div>

              {/* Use in Editor */}
              {onSelect && (
                <button
                  onClick={() => onSelect(pattern.id)}
                  className="w-full mt-1 flex items-center justify-center gap-2 bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-colors rounded-xl py-2.5 text-sm font-medium"
                >
                  <BookOpen size={15} />
                  Create Video
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
