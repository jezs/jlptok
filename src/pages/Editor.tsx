import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Download, Zap, Sparkles } from 'lucide-react'
import { Header, IconButton } from '../components/layout/Header'
import { AdvancedEditor } from '../components/editor/AdvancedEditor'
import { Modal } from '../components/ui/Modal'
import { ExportPanel } from '../components/editor/ExportPanel'
import { useEditorStore } from '../store/editorStore'
import type { EditorMode } from '../types'

export function Editor() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [showExport, setShowExport] = useState(false)

  const { projects } = useEditorStore()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-3 text-slate-500 px-6 text-center">
        <p>Project not found.</p>
        <button className="text-accent text-sm hover:underline" onClick={() => navigate('/')}>
          Go home
        </button>
      </div>
    )
  }

  const [mode, setMode] = useState<EditorMode>(project.mode)

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header
        title={project.title}
        back
        actions={
          <>
            <IconButton
              icon={<Download size={18} />}
              label="Export"
              onClick={() => setShowExport(true)}
            />
            <ModeToggle mode={mode} onChange={setMode} />
          </>
        }
      />

      <div className="flex-1 overflow-hidden">
        {mode === 'advanced' ? (
          <AdvancedEditor project={project} onExport={() => setShowExport(true)} />
        ) : (
          <div className="px-4 py-4">
            <div className="text-center py-6 text-slate-500 text-sm space-y-1">
              <p className="font-jp text-2xl text-accent font-bold">
                {project.title}
              </p>
              <p>This project has {project.scenes.length} scenes.</p>
              <p className="text-xs">Switch to Advanced mode to edit layers and timing.</p>
              <button
                onClick={() => setMode('advanced')}
                className="mt-3 text-accent text-sm flex items-center gap-1 mx-auto hover:underline"
              >
                <Sparkles size={14} /> Open Advanced Editor
              </button>
            </div>
          </div>
        )}
      </div>

      <Modal open={showExport} onClose={() => setShowExport(false)} title="Export">
        <ExportPanel project={project} onClose={() => setShowExport(false)} />
      </Modal>
    </div>
  )
}

function ModeToggle({ mode, onChange }: { mode: EditorMode; onChange: (m: EditorMode) => void }) {
  return (
    <div className="flex bg-surface-1 border border-surface-2/50 rounded-xl p-0.5 gap-0.5">
      <button
        onClick={() => onChange('basic')}
        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
          mode === 'basic' ? 'bg-surface-2 text-slate-200' : 'text-slate-500 hover:text-slate-300'
        }`}
      >
        <Zap size={12} /> Basic
      </button>
      <button
        onClick={() => onChange('advanced')}
        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
          mode === 'advanced' ? 'bg-surface-2 text-slate-200' : 'text-slate-500 hover:text-slate-300'
        }`}
      >
        <Sparkles size={12} /> Advanced
      </button>
    </div>
  )
}
