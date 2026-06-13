import { Smartphone, Info, Trash2, ExternalLink } from 'lucide-react'
import { Header } from '../components/layout/Header'
import { Card } from '../components/ui/Card'
import { useEditorStore } from '../store/editorStore'

export function Settings() {
  const { projects, deleteProject } = useEditorStore()

  const clearAll = () => {
    if (window.confirm('Delete all projects? This cannot be undone.')) {
      projects.forEach((p) => deleteProject(p.id))
    }
  }

  return (
    <div>
      <Header title="Settings" />

      <div className="px-4 pt-4 pb-4 space-y-5">
        {/* App info */}
        <Card className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center">
              <Smartphone size={22} className="text-white" />
            </div>
            <div>
              <p className="font-semibold text-slate-200">JLPTok</p>
              <p className="text-xs text-slate-500">v0.1.0 · JLPT N1 Video Creator</p>
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Create short-form study videos from JLPT N1 grammar patterns.
            All processing happens on your device — no data leaves your browser.
          </p>
        </Card>

        {/* Stats */}
        <Card className="p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Storage</p>
          <div className="space-y-2">
            <Row label="Total projects" value={String(projects.length)} />
            <Row label="Total scenes" value={String(projects.reduce((s, p) => s + p.scenes.length, 0))} />
          </div>
        </Card>

        {/* PWA install hint */}
        <Card className="p-4">
          <div className="flex items-start gap-2">
            <Info size={16} className="text-blue-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-slate-300 mb-1">Install as App</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                On iOS: tap the Share button in Safari → "Add to Home Screen."
                On Android: tap the browser menu → "Install app."
              </p>
            </div>
          </div>
        </Card>

        {/* Export note */}
        <Card className="p-4">
          <div className="flex items-start gap-2">
            <ExternalLink size={16} className="text-green-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-slate-300 mb-1">About Video Export</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                Videos are exported as WebM (VP9) — supported on Android and desktop.
                For maximum iOS/TikTok compatibility, re-encode with Handbrake or ffmpeg after download.
              </p>
            </div>
          </div>
        </Card>

        {/* Danger zone */}
        {projects.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-red-500 uppercase tracking-wider mb-2">Danger Zone</p>
            <button
              onClick={clearAll}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-red-800/40 bg-red-900/20 text-red-400 text-sm hover:bg-red-900/30 transition-colors"
            >
              <Trash2 size={14} /> Delete All Projects
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="text-slate-300 font-medium">{value}</span>
    </div>
  )
}
