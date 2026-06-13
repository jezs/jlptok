import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Zap, Sparkles } from 'lucide-react'
import { Header } from '../components/layout/Header'
import { BasicEditor } from '../components/editor/BasicEditor'
import type { EditorMode } from '../types'

export function Create() {
  const [params] = useSearchParams()
  const initialMode = (params.get('mode') as EditorMode | null) ?? 'basic'
  const [mode, setMode] = useState<EditorMode>(initialMode)

  return (
    <div className="min-h-screen flex flex-col">
      <Header title="Create Video" back />

      {/* Mode toggle */}
      <div className="px-4 pt-3">
        <div className="flex gap-1 bg-surface-1 p-1 rounded-xl">
          {([
            { id: 'basic', icon: Zap, label: 'Basic' },
            { id: 'advanced', icon: Sparkles, label: 'Advanced' },
          ] as { id: EditorMode; icon: typeof Zap; label: string }[]).map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setMode(id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === id
                  ? 'bg-accent text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-600 mt-2 text-center">
          {mode === 'basic'
            ? 'Choose a grammar pattern and template — video is built automatically.'
            : 'Full timeline editor with layers, custom timing, and animations.'}
        </p>
      </div>

      <div className="flex-1 px-4 pt-4 pb-4">
        {mode === 'basic' ? (
          <BasicEditor />
        ) : (
          <AdvancedCreatePrompt />
        )}
      </div>
    </div>
  )
}

function AdvancedCreatePrompt() {
  // Advanced mode starts by picking a grammar pattern, then goes to editor
  return (
    <div className="text-center py-8 space-y-3">
      <Sparkles size={40} className="text-purple-400 mx-auto" strokeWidth={1.5} />
      <h3 className="font-semibold text-slate-200">Advanced Editor</h3>
      <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
        The advanced editor opens after you select a grammar pattern. Use the Basic flow to get started, then switch modes inside the editor.
      </p>
      <p className="text-xs text-slate-600 italic">
        Tip: Create a project in Basic mode first, then switch to Advanced inside the editor for full control.
      </p>
    </div>
  )
}
