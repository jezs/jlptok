import { useEditorStore } from '../../store/editorStore'
import type { VideoProject, TextLayer } from '../../types'

interface Props {
  project: VideoProject
  sceneId: string
}

const FONTS = [
  { value: 'jp', label: 'Noto Sans JP' },
  { value: 'sans', label: 'Inter' },
  { value: 'mono', label: 'JetBrains Mono' },
]

const ANIMATIONS = [
  { value: 'none', label: 'None' },
  { value: 'fadeIn', label: 'Fade In' },
  { value: 'slideUp', label: 'Slide Up' },
  { value: 'typewriter', label: 'Typewriter' },
  { value: 'bounce', label: 'Bounce' },
]

export function LayerProperties({ project, sceneId }: Props) {
  const { activeLayerId, updateLayer } = useEditorStore()
  const scene = project.scenes.find((s) => s.id === sceneId)
  const layer = scene?.layers.find((l) => l.id === activeLayerId)

  if (!layer || layer.type !== 'text') {
    return (
      <div className="flex items-center justify-center h-full text-slate-600 text-sm p-4 text-center">
        Select a layer to edit properties
      </div>
    )
  }

  const text = layer as TextLayer
  const update = (patch: Partial<TextLayer>) => updateLayer(project.id, sceneId, layer.id, patch)

  return (
    <div className="p-3 space-y-4 overflow-y-auto h-full">
      {/* Content */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Content</label>
        <textarea
          value={text.content}
          onChange={(e) => update({ content: e.target.value })}
          rows={3}
          className="w-full bg-surface-1 border border-surface-2/50 rounded-xl px-3 py-2 text-sm text-slate-200 resize-none focus:outline-none focus:border-accent/50 font-jp"
        />
      </div>

      {/* Font */}
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Font</label>
          <select
            value={text.fontFamily}
            onChange={(e) => update({ fontFamily: e.target.value as TextLayer['fontFamily'] })}
            className="w-full bg-surface-1 border border-surface-2/50 rounded-lg px-2 py-1.5 text-xs text-slate-200 focus:outline-none"
          >
            {FONTS.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Size</label>
          <div className="flex items-center gap-1.5">
            <input
              type="range" min={10} max={120} value={text.fontSize}
              onChange={(e) => update({ fontSize: +e.target.value })}
              className="flex-1 accent-accent"
            />
            <span className="text-xs text-slate-400 w-7 text-right">{text.fontSize}</span>
          </div>
        </div>
      </div>

      {/* Color & Weight */}
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Color</label>
          <div className="flex items-center gap-2">
            <input
              type="color" value={text.color}
              onChange={(e) => update({ color: e.target.value })}
              className="w-8 h-8 rounded-lg border border-surface-2/50 bg-surface-1 cursor-pointer p-0.5"
            />
            <span className="text-xs text-slate-500 font-mono">{text.color}</span>
          </div>
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Weight</label>
          <div className="flex gap-1">
            {(['normal', 'bold'] as const).map((w) => (
              <button
                key={w}
                onClick={() => update({ fontWeight: w })}
                className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors ${
                  text.fontWeight === w
                    ? 'bg-accent/10 border-accent/40 text-accent'
                    : 'bg-surface-1 border-surface-2/50 text-slate-400'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Align */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Align</label>
        <div className="flex gap-1">
          {(['left', 'center', 'right'] as const).map((a) => (
            <button
              key={a}
              onClick={() => update({ align: a })}
              className={`flex-1 text-xs py-1.5 rounded-lg border transition-colors capitalize ${
                text.align === a
                  ? 'bg-accent/10 border-accent/40 text-accent'
                  : 'bg-surface-1 border-surface-2/50 text-slate-400'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      {/* Animation */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Animation</label>
        <select
          value={text.animation.type}
          onChange={(e) => {
            const type = e.target.value as TextLayer['animation']['type']
            update({ animation: type === 'none' ? { type: 'none' } : { type, duration: 500 } })
          }}
          className="w-full bg-surface-1 border border-surface-2/50 rounded-lg px-2 py-1.5 text-xs text-slate-200 focus:outline-none"
        >
          {ANIMATIONS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
        </select>
      </div>

      {/* Timing */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Timing</label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] text-slate-600">Start (ms)</label>
            <input
              type="number" min={0} step={100} value={text.startMs}
              onChange={(e) => update({ startMs: +e.target.value })}
              className="w-full mt-1 bg-surface-1 border border-surface-2/50 rounded-lg px-2 py-1.5 text-xs text-slate-200 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-[10px] text-slate-600">End (ms, -1=scene)</label>
            <input
              type="number" min={-1} step={100} value={text.endMs}
              onChange={(e) => update({ endMs: +e.target.value })}
              className="w-full mt-1 bg-surface-1 border border-surface-2/50 rounded-lg px-2 py-1.5 text-xs text-slate-200 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Opacity */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Opacity</label>
        <div className="flex items-center gap-2">
          <input
            type="range" min={0} max={1} step={0.05} value={text.opacity}
            onChange={(e) => update({ opacity: +e.target.value })}
            className="flex-1 accent-accent"
          />
          <span className="text-xs text-slate-400 w-8 text-right">{Math.round(text.opacity * 100)}%</span>
        </div>
      </div>
    </div>
  )
}
