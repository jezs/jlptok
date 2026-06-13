import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Wand2, ChevronRight, BookOpen } from 'lucide-react'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Modal } from '../ui/Modal'
import { GrammarCard } from '../grammar/GrammarCard'
import { GrammarSearch } from '../grammar/GrammarSearch'
import { CanvasPreview } from './CanvasPreview'
import { templates, buildScenesFromTemplate } from '../../data/templates'
import { useGrammarStore } from '../../store/grammarStore'
import { useEditorStore } from '../../store/editorStore'
import type { TemplateId } from '../../types'

type Step = 'grammar' | 'template' | 'preview'

export function BasicEditor() {
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('grammar')
  const [grammarId, setGrammarId] = useState<string | null>(null)
  const [templateId, setTemplateId] = useState<TemplateId | null>(null)
  const [showGrammarModal, setShowGrammarModal] = useState(false)

  const { getById, filtered } = useGrammarStore()
  const { createProject } = useEditorStore()

  const selectedGrammar = grammarId ? getById(grammarId) : undefined
  const selectedTemplate = templates.find((t) => t.id === templateId)
  const previewScenes = selectedGrammar && templateId ? buildScenesFromTemplate(templateId, selectedGrammar) : []

  const handleCreate = () => {
    if (!grammarId || !templateId || !selectedGrammar) return
    const scenes = buildScenesFromTemplate(templateId, selectedGrammar)
    const id = createProject(grammarId, 'basic', templateId, scenes)
    navigate(`/editor/${id}`)
  }

  return (
    <div className="space-y-5">
      {/* Step indicator */}
      <div className="flex items-center gap-2">
        {(['grammar', 'template', 'preview'] as Step[]).map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step === s
                  ? 'bg-accent text-white'
                  : i < ['grammar', 'template', 'preview'].indexOf(step)
                  ? 'bg-surface-2 text-slate-300'
                  : 'bg-surface-1 text-slate-600 border border-surface-2/50'
              }`}
            >
              {i + 1}
            </div>
            <span className={`text-xs capitalize ${step === s ? 'text-slate-200' : 'text-slate-600'}`}>
              {s}
            </span>
            {i < 2 && <ChevronRight size={14} className="text-slate-700" />}
          </div>
        ))}
      </div>

      {/* Step: Choose Grammar */}
      {step === 'grammar' && (
        <motion.div key="grammar" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <div>
            <h2 className="font-semibold text-slate-100">Choose Grammar Pattern</h2>
            <p className="text-xs text-slate-500 mt-1">Select an N1 pattern to build your video around.</p>
          </div>

          {selectedGrammar ? (
            <Card className="p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-jp font-bold text-xl text-slate-100">{selectedGrammar.pattern}</p>
                  <p className="text-xs text-slate-500 font-jp">{selectedGrammar.reading}</p>
                  <p className="text-sm text-slate-300 mt-1">{selectedGrammar.meaning}</p>
                </div>
                <button
                  onClick={() => setGrammarId(null)}
                  className="text-xs text-accent hover:text-accent-dim transition-colors"
                >
                  Change
                </button>
              </div>
              <Button variant="primary" fullWidth onClick={() => setStep('template')}>
                Continue
              </Button>
            </Card>
          ) : (
            <Button variant="secondary" fullWidth icon={<BookOpen size={16} />} onClick={() => setShowGrammarModal(true)}>
              Browse Grammar Library
            </Button>
          )}
        </motion.div>
      )}

      {/* Step: Choose Template */}
      {step === 'template' && (
        <motion.div key="template" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <div>
            <h2 className="font-semibold text-slate-100">Choose Template</h2>
            <p className="text-xs text-slate-500 mt-1">Each template creates a different style of study video.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {templates.map((t) => (
              <button
                key={t.id}
                onClick={() => setTemplateId(t.id)}
                className={`relative p-3 rounded-2xl border text-left transition-all active:scale-95 ${
                  templateId === t.id
                    ? 'border-accent bg-accent/10 ring-1 ring-accent/40'
                    : 'border-surface-2/50 bg-surface-1 hover:border-surface-2'
                }`}
              >
                <div className={`w-full h-20 rounded-xl bg-gradient-to-br ${t.previewColor} mb-2.5 flex items-center justify-center text-2xl`}>
                  {t.icon}
                </div>
                <p className="text-xs font-semibold text-slate-200">{t.label}</p>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">{t.description}</p>
                <div className="flex gap-1.5 mt-1.5">
                  <span className="text-[9px] bg-surface-2/50 text-slate-500 px-1.5 py-0.5 rounded-md">
                    {t.sceneCount} scenes
                  </span>
                  <span className="text-[9px] bg-surface-2/50 text-slate-500 px-1.5 py-0.5 rounded-md">
                    {(t.totalDurationMs / 1000).toFixed(0)}s
                  </span>
                </div>
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setStep('grammar')}>Back</Button>
            <Button variant="primary" fullWidth disabled={!templateId} onClick={() => setStep('preview')}>
              Preview
            </Button>
          </div>
        </motion.div>
      )}

      {/* Step: Preview */}
      {step === 'preview' && selectedGrammar && templateId && (
        <motion.div key="preview" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          <div>
            <h2 className="font-semibold text-slate-100">Preview</h2>
            <p className="text-xs text-slate-500 mt-1">
              {selectedTemplate?.label} · {previewScenes.length} scenes
            </p>
          </div>

          {/* Scene strip */}
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
            {previewScenes.map((scene, i) => (
              <div key={scene.id} className="shrink-0 flex flex-col items-center gap-1.5">
                <div className="relative">
                  <CanvasPreview scene={scene} width={90} height={160} />
                  <div className="absolute top-1.5 left-1.5 bg-black/60 rounded-md px-1 py-0.5 text-[9px] text-white font-medium">
                    {i + 1}
                  </div>
                </div>
                <span className="text-[10px] text-slate-600">{(scene.durationMs / 1000).toFixed(1)}s</span>
              </div>
            ))}
          </div>

          <div className="bg-surface-1 border border-surface-2/50 rounded-xl p-3 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Pattern</span>
              <span className="font-jp font-bold text-accent">{selectedGrammar.pattern}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Template</span>
              <span className="text-slate-200">{selectedTemplate?.label}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Total length</span>
              <span className="text-slate-200">{(previewScenes.reduce((s, sc) => s + sc.durationMs, 0) / 1000).toFixed(1)}s</span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setStep('template')}>Back</Button>
            <Button variant="primary" fullWidth icon={<Wand2 size={16} />} onClick={handleCreate}>
              Create & Edit
            </Button>
          </div>
        </motion.div>
      )}

      {/* Grammar Picker Modal */}
      <Modal open={showGrammarModal} onClose={() => setShowGrammarModal(false)} title="Grammar Library">
        <div className="p-4 space-y-3 max-h-[70vh] overflow-y-auto">
          <GrammarSearch />
          <div className="space-y-2">
            {filtered().map((p) => (
              <GrammarCard
                key={p.id}
                pattern={p}
                onSelect={(id) => {
                  setGrammarId(id)
                  setShowGrammarModal(false)
                  setStep('template')
                }}
              />
            ))}
          </div>
        </div>
      </Modal>
    </div>
  )
}
