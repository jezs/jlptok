import { useState, useRef, useEffect, useCallback } from 'react'
import { Play, Pause, Download, Layers, Sliders, Monitor } from 'lucide-react'
import { useEditorStore } from '../../store/editorStore'
import { useCanvasRenderer } from '../../hooks/useCanvasRenderer'
import { Timeline } from './Timeline'
import { LayerPanel } from './LayerPanel'
import { LayerProperties } from './LayerProperties'
import { Button } from '../ui/Button'
import type { VideoProject } from '../../types'

interface Props {
  project: VideoProject
  onExport?: () => void
}

type Panel = 'layers' | 'properties' | 'scene'

export function AdvancedEditor({ project, onExport }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef(0)
  const startTimeRef = useRef(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [elapsedMs, setElapsedMs] = useState(0)
  const [panel, setPanel] = useState<Panel>('layers')

  const { activeSceneId, setActiveScene } = useEditorStore()
  const { renderFrame } = useCanvasRenderer(canvasRef)

  const activeScene = project.scenes.find((s) => s.id === activeSceneId) ?? project.scenes[0]

  // Init active scene
  useEffect(() => {
    if (!activeSceneId && project.scenes[0]) setActiveScene(project.scenes[0].id)
  }, [activeSceneId, project.scenes, setActiveScene])

  // Render current frame when scene changes or not playing
  useEffect(() => {
    if (!isPlaying && activeScene) {
      renderFrame(activeScene, elapsedMs)
    }
  }, [activeScene, elapsedMs, isPlaying, renderFrame])

  const play = useCallback(() => {
    if (!activeScene) return
    setIsPlaying(true)
    startTimeRef.current = performance.now() - elapsedMs

    const loop = (now: number) => {
      const t = now - startTimeRef.current
      if (t >= activeScene.durationMs) {
        setElapsedMs(0)
        renderFrame(activeScene, 0)
        setIsPlaying(false)
        return
      }
      setElapsedMs(t)
      renderFrame(activeScene, t)
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
  }, [activeScene, elapsedMs, renderFrame])

  const pause = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    setIsPlaying(false)
  }, [])

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  const totalMs = activeScene?.durationMs ?? 3000
  const progressPct = (elapsedMs / totalMs) * 100

  return (
    <div className="flex flex-col h-full bg-surface">
      {/* Canvas Preview Area */}
      <div className="flex-1 flex items-center justify-center bg-black/40 relative overflow-hidden" style={{ minHeight: 280 }}>
        <canvas
          ref={canvasRef}
          width={1080}
          height={1920}
          className="h-full w-auto max-h-[280px] rounded-lg shadow-xl"
          style={{ aspectRatio: '9/16' }}
        />
        {/* Overlay controls */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5">
          <button
            onClick={isPlaying ? pause : play}
            className="text-white hover:text-accent transition-colors"
          >
            {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          </button>
          <div className="w-24 h-1 bg-white/20 rounded-full relative cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const ratio = (e.clientX - rect.left) / rect.width
              const t = ratio * totalMs
              setElapsedMs(t)
              if (activeScene) renderFrame(activeScene, t)
            }}
          >
            <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${progressPct}%` }} />
          </div>
          <span className="text-[10px] text-white/70 font-mono w-12">
            {(elapsedMs / 1000).toFixed(1)}s / {(totalMs / 1000).toFixed(1)}s
          </span>
        </div>
      </div>

      {/* Timeline */}
      <Timeline project={project} />

      {/* Panel Toggle */}
      <div className="flex border-b border-surface-2/40 bg-surface-1">
        {([
          { id: 'layers', icon: Layers, label: 'Layers' },
          { id: 'properties', icon: Sliders, label: 'Properties' },
          { id: 'scene', icon: Monitor, label: 'Scene' },
        ] as { id: Panel; icon: typeof Layers; label: string }[]).map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setPanel(id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium transition-colors border-b-2 ${
              panel === id
                ? 'text-accent border-accent'
                : 'text-slate-500 border-transparent hover:text-slate-300'
            }`}
          >
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      {/* Panel Content */}
      <div className="flex-1 overflow-hidden" style={{ minHeight: 160, maxHeight: 220 }}>
        {panel === 'layers' && activeScene && (
          <LayerPanel project={project} sceneId={activeScene.id} />
        )}
        {panel === 'properties' && activeScene && (
          <LayerProperties project={project} sceneId={activeScene.id} />
        )}
        {panel === 'scene' && activeScene && (
          <SceneProperties project={project} sceneId={activeScene.id} />
        )}
      </div>

      {/* Export bar */}
      <div className="px-3 py-2 border-t border-surface-2/40 flex items-center gap-2">
        <Button variant="primary" fullWidth icon={<Download size={15} />} onClick={onExport}>
          Export Video
        </Button>
      </div>
    </div>
  )
}

function SceneProperties({ project, sceneId }: { project: VideoProject; sceneId: string }) {
  const { updateScene, updateSceneBackground } = useEditorStore()
  const scene = project.scenes.find((s) => s.id === sceneId)
  if (!scene) return null

  return (
    <div className="p-3 space-y-3 overflow-y-auto h-full">
      <div className="space-y-1.5">
        <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Scene Label</label>
        <input
          value={scene.label}
          onChange={(e) => updateScene(project.id, sceneId, { label: e.target.value })}
          className="w-full bg-surface-1 border border-surface-2/50 rounded-lg px-3 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-accent/50"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Duration</label>
        <div className="flex items-center gap-2">
          <input
            type="range" min={500} max={15000} step={250} value={scene.durationMs}
            onChange={(e) => updateScene(project.id, sceneId, { durationMs: +e.target.value })}
            className="flex-1 accent-accent"
          />
          <span className="text-xs text-slate-400 w-12 text-right font-mono">
            {(scene.durationMs / 1000).toFixed(2)}s
          </span>
        </div>
      </div>

      {scene.background.type === 'gradient' && (
        <div className="space-y-1.5">
          <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Background</label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-slate-600">From</label>
              <input
                type="color" value={scene.background.from}
                onChange={(e) => updateSceneBackground(project.id, sceneId, { ...scene.background, from: e.target.value } as typeof scene.background)}
                className="mt-1 w-full h-8 rounded-lg border border-surface-2/50 bg-surface-1 cursor-pointer p-0.5"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-600">To</label>
              <input
                type="color" value={scene.background.to as string}
                onChange={(e) => updateSceneBackground(project.id, sceneId, { ...scene.background, to: e.target.value } as typeof scene.background)}
                className="mt-1 w-full h-8 rounded-lg border border-surface-2/50 bg-surface-1 cursor-pointer p-0.5"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
