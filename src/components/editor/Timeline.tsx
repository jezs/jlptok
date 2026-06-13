import { Plus, Trash2, Copy } from 'lucide-react'
import { useEditorStore } from '../../store/editorStore'
import type { VideoProject } from '../../types'

interface Props {
  project: VideoProject
}

const PIXELS_PER_SEC = 60

export function Timeline({ project }: Props) {
  const { activeSceneId, setActiveScene, addScene, deleteScene, duplicateScene } = useEditorStore()

  return (
    <div className="bg-surface border-t border-surface-2/40">
      {/* Scene Thumbnails Row */}
      <div className="flex items-center gap-1.5 px-3 py-2 overflow-x-auto">
        {project.scenes.map((scene, i) => {
          const w = Math.max(48, (scene.durationMs / 1000) * PIXELS_PER_SEC)
          return (
            <button
              key={scene.id}
              onClick={() => setActiveScene(scene.id)}
              style={{ minWidth: w }}
              className={`relative h-14 rounded-xl border flex-shrink-0 transition-all overflow-hidden ${
                activeSceneId === scene.id
                  ? 'border-accent ring-1 ring-accent/40'
                  : 'border-surface-2/50 hover:border-surface-2'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-surface-2 to-surface flex items-center justify-center">
                <span className="text-[10px] text-slate-500 font-medium">{i + 1}</span>
              </div>
              <div className="absolute bottom-1 left-1 right-1 bg-black/50 rounded-md px-1 py-0.5 text-[9px] text-slate-400 text-center truncate">
                {scene.label}
              </div>
            </button>
          )
        })}

        {/* Add Scene */}
        <button
          onClick={() => addScene(project.id)}
          className="h-14 w-12 rounded-xl border border-dashed border-surface-2/50 hover:border-accent/40 hover:bg-accent/5 flex items-center justify-center flex-shrink-0 transition-colors text-slate-600 hover:text-accent"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Scene Actions */}
      {activeSceneId && (
        <div className="flex items-center gap-2 px-3 pb-2">
          <span className="text-xs text-slate-500 flex-1">
            {project.scenes.find((s) => s.id === activeSceneId)?.label ?? ''}
            {' · '}
            {((project.scenes.find((s) => s.id === activeSceneId)?.durationMs ?? 0) / 1000).toFixed(1)}s
          </span>
          <button
            onClick={() => duplicateScene(project.id, activeSceneId)}
            className="text-slate-500 hover:text-slate-300 p-1.5 rounded-lg hover:bg-surface-1 transition-colors"
          >
            <Copy size={14} />
          </button>
          <button
            onClick={() => deleteScene(project.id, activeSceneId)}
            disabled={project.scenes.length <= 1}
            className="text-slate-600 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-900/20 transition-colors disabled:opacity-30"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </div>
  )
}
