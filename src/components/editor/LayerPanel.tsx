import { Plus, Trash2, Eye, EyeOff, Type, Image, Square, Copy } from 'lucide-react'
import { useEditorStore } from '../../store/editorStore'
import type { Layer, TextLayer, VideoProject } from '../../types'

interface Props {
  project: VideoProject
  sceneId: string
}

const LAYER_ICONS = { text: Type, image: Image, shape: Square }

export function LayerPanel({ project, sceneId }: Props) {
  const { activeLayerId, setActiveLayer, addLayer, deleteLayer, duplicateLayer, updateLayer } = useEditorStore()
  const scene = project.scenes.find((s) => s.id === sceneId)
  if (!scene) return null

  const addTextLayer = () => {
    const newLayer: Omit<TextLayer, 'id'> = {
      type: 'text',
      content: 'New Text',
      x: 0.5, y: 0.5, width: 0.8,
      fontSize: 32, fontFamily: 'jp', color: '#f8fafc',
      fontWeight: 'normal', align: 'center', opacity: 1,
      animation: { type: 'fadeIn', duration: 400 },
      startMs: 0, endMs: -1,
    }
    addLayer(project.id, sceneId, newLayer)
  }

  const reversedLayers = [...scene.layers].reverse()

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-3 py-2 border-b border-surface-2/40">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Layers</span>
        <button
          onClick={addTextLayer}
          className="flex items-center gap-1 text-xs text-accent hover:text-accent-dim transition-colors font-medium"
        >
          <Plus size={13} /> Text
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {reversedLayers.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-2 text-slate-600 px-4 text-center">
            <Type size={24} strokeWidth={1.5} />
            <p className="text-xs">No layers yet</p>
            <button onClick={addTextLayer} className="text-xs text-accent hover:underline">Add text layer</button>
          </div>
        ) : (
          <div className="p-2 space-y-1">
            {reversedLayers.map((layer) => {
              const Icon = LAYER_ICONS[layer.type]
              const isActive = activeLayerId === layer.id
              return (
                <div
                  key={layer.id}
                  onClick={() => setActiveLayer(isActive ? null : layer.id)}
                  className={`flex items-center gap-2 px-2.5 py-2 rounded-xl cursor-pointer transition-all ${
                    isActive
                      ? 'bg-accent/15 border border-accent/40'
                      : 'hover:bg-surface-1 border border-transparent'
                  }`}
                >
                  <Icon size={13} className="text-slate-500 shrink-0" />
                  <span className="text-xs text-slate-300 flex-1 truncate min-w-0">
                    {layer.type === 'text' ? (layer as TextLayer).content : layer.type}
                  </span>
                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        updateLayer(project.id, sceneId, layer.id, {
                          opacity: (layer.opacity ?? 1) > 0 ? 0 : 1,
                        } as Partial<Layer>)
                      }}
                      className="w-6 h-6 flex items-center justify-center text-slate-600 hover:text-slate-300 rounded-md hover:bg-surface-2 transition-colors"
                    >
                      {(layer.opacity ?? 1) > 0 ? <Eye size={12} /> : <EyeOff size={12} />}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); duplicateLayer(project.id, sceneId, layer.id) }}
                      className="w-6 h-6 flex items-center justify-center text-slate-600 hover:text-slate-300 rounded-md hover:bg-surface-2 transition-colors"
                    >
                      <Copy size={12} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteLayer(project.id, sceneId, layer.id) }}
                      className="w-6 h-6 flex items-center justify-center text-slate-600 hover:text-red-400 rounded-md hover:bg-red-900/20 transition-colors"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
