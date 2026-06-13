import { Download, X, CheckCircle, AlertCircle, Share2 } from 'lucide-react'
import { Button } from '../ui/Button'
import { useVideoExport } from '../../hooks/useVideoExport'
import type { VideoProject } from '../../types'

interface Props {
  project: VideoProject
  onClose: () => void
}

export function ExportPanel({ project, onClose }: Props) {
  const { canvasRef, status, progress, blobUrl, startExport, cancelExport, downloadBlob } = useVideoExport(project)

  const filename = `${project.title.replace(/\s+/g, '_').toLowerCase()}_${Date.now()}.webm`

  return (
    <div className="p-5 space-y-5">
      {/* Hidden export canvas */}
      <canvas
        ref={canvasRef}
        width={project.settings.width}
        height={project.settings.height}
        className="hidden"
      />

      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-100">Export Video</h3>
        <button onClick={onClose} className="text-slate-500 hover:text-slate-300 transition-colors">
          <X size={18} />
        </button>
      </div>

      {/* Info */}
      <div className="bg-surface-2/30 rounded-xl p-3 space-y-1.5 text-xs">
        <Row label="Format" value="WebM (VP9)" />
        <Row label="Resolution" value={`${project.settings.width}×${project.settings.height}`} />
        <Row label="FPS" value={String(project.settings.fps)} />
        <Row label="Quality" value={project.settings.quality} />
        <Row label="Scenes" value={String(project.scenes.length)} />
        <Row
          label="Duration"
          value={`${(project.scenes.reduce((s, sc) => s + sc.durationMs, 0) / 1000).toFixed(1)}s`}
        />
      </div>

      {/* Progress */}
      {status === 'rendering' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Rendering…</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 bg-surface-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {status === 'done' && (
        <div className="flex items-center gap-2 bg-green-900/20 border border-green-800/40 rounded-xl px-3 py-2.5 text-sm text-green-400">
          <CheckCircle size={16} />
          Export complete!
        </div>
      )}

      {status === 'error' && (
        <div className="flex items-center gap-2 bg-red-900/20 border border-red-800/40 rounded-xl px-3 py-2.5 text-sm text-red-400">
          <AlertCircle size={16} />
          Export failed. Try again.
        </div>
      )}

      {/* Actions */}
      {status === 'idle' || status === 'error' ? (
        <Button variant="primary" fullWidth icon={<Download size={16} />} onClick={startExport}>
          Start Export
        </Button>
      ) : status === 'rendering' ? (
        <Button variant="danger" fullWidth onClick={cancelExport}>
          Cancel
        </Button>
      ) : (
        <div className="space-y-2">
          <Button variant="primary" fullWidth icon={<Download size={16} />} onClick={() => downloadBlob(filename)}>
            Download .webm
          </Button>
          {navigator.share && blobUrl && (
            <Button
              variant="secondary"
              fullWidth
              icon={<Share2 size={16} />}
              onClick={async () => {
                try {
                  const res = await fetch(blobUrl)
                  const blob = await res.blob()
                  const file = new File([blob], filename, { type: blob.type })
                  await navigator.share({ files: [file], title: project.title })
                } catch (_) {}
              }}
            >
              Share
            </Button>
          )}
          <Button variant="ghost" fullWidth onClick={() => { cancelExport(); startExport() }}>
            Re-export
          </Button>
        </div>
      )}
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-500">{label}</span>
      <span className="text-slate-300 capitalize">{value}</span>
    </div>
  )
}
