import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  VideoProject,
  Scene,
  Layer,
  EditorMode,
  TemplateId,
  ProjectSettings,
  BackgroundType,
  TransitionType,
} from '../types'
import { nanoid } from '../lib/nanoid'

interface EditorStore {
  projects: VideoProject[]
  activeProjectId: string | null
  activeSceneId: string | null
  activeLayerId: string | null
  playheadMs: number
  isPlaying: boolean

  createProject: (grammarId: string, mode: EditorMode, templateId?: TemplateId, scenes?: Scene[]) => string
  deleteProject: (id: string) => void
  updateProjectTitle: (id: string, title: string) => void
  setActiveProject: (id: string | null) => void
  getActiveProject: () => VideoProject | undefined

  setActiveScene: (id: string | null) => void
  addScene: (projectId: string) => void
  deleteScene: (projectId: string, sceneId: string) => void
  updateScene: (projectId: string, sceneId: string, updates: Partial<Omit<Scene, 'id' | 'layers'>>) => void
  reorderScenes: (projectId: string, sceneIds: string[]) => void
  updateSceneBackground: (projectId: string, sceneId: string, bg: BackgroundType) => void
  updateSceneTransition: (projectId: string, sceneId: string, tr: TransitionType) => void
  duplicateScene: (projectId: string, sceneId: string) => void

  setActiveLayer: (id: string | null) => void
  addLayer: (projectId: string, sceneId: string, layer: Omit<Layer, 'id'>) => void
  deleteLayer: (projectId: string, sceneId: string, layerId: string) => void
  updateLayer: (projectId: string, sceneId: string, layerId: string, updates: Partial<Layer>) => void
  reorderLayers: (projectId: string, sceneId: string, layerIds: string[]) => void
  duplicateLayer: (projectId: string, sceneId: string, layerId: string) => void

  setPlayheadMs: (ms: number) => void
  setPlaying: (playing: boolean) => void
  setThumbnail: (projectId: string, dataUrl: string) => void
}

const DEFAULT_SETTINGS: ProjectSettings = {
  width: 1080,
  height: 1920,
  fps: 30,
  quality: 'medium',
}

function defaultScene(): Scene {
  return {
    id: nanoid(),
    label: 'Scene 1',
    durationMs: 3000,
    background: { type: 'gradient', from: '#0f172a', to: '#1e293b', angle: 135 },
    layers: [],
    transition: { type: 'cut' },
  }
}

function mutateScene(
  set: (fn: (s: EditorStore) => Partial<EditorStore>) => void,
  projectId: string,
  sceneId: string,
  transform: (sc: Scene) => Scene,
) {
  set((s: EditorStore) => ({
    projects: s.projects.map((p) =>
      p.id === projectId
        ? {
            ...p,
            scenes: p.scenes.map((sc) => (sc.id === sceneId ? transform(sc) : sc)),
            updatedAt: Date.now(),
          }
        : p,
    ),
  }))
}

export const useEditorStore = create<EditorStore>()(
  persist<EditorStore>(
    (set, get) => ({
      projects: [],
      activeProjectId: null,
      activeSceneId: null,
      activeLayerId: null,
      playheadMs: 0,
      isPlaying: false,

      createProject: (grammarId, mode, templateId, scenes) => {
        const id = nanoid()
        const now = Date.now()
        const project: VideoProject = {
          id,
          title: 'Untitled Video',
          grammarId,
          mode,
          templateId,
          scenes: scenes ?? [defaultScene()],
          settings: DEFAULT_SETTINGS,
          createdAt: now,
          updatedAt: now,
        }
        set((s) => ({
          projects: [project, ...s.projects],
          activeProjectId: id,
          activeSceneId: project.scenes[0]?.id ?? null,
          activeLayerId: null,
        }))
        return id
      },

      deleteProject: (id) =>
        set((s) => ({
          projects: s.projects.filter((p) => p.id !== id),
          activeProjectId: s.activeProjectId === id ? null : s.activeProjectId,
        })),

      updateProjectTitle: (id, title) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id ? { ...p, title, updatedAt: Date.now() } : p,
          ),
        })),

      setActiveProject: (id) =>
        set((s) => {
          const project = s.projects.find((p) => p.id === id)
          return {
            activeProjectId: id,
            activeSceneId: project?.scenes[0]?.id ?? null,
            activeLayerId: null,
          }
        }),

      getActiveProject: () => {
        const { projects, activeProjectId } = get()
        return projects.find((p) => p.id === activeProjectId)
      },

      setActiveScene: (id) => set(() => ({ activeSceneId: id, activeLayerId: null })),

      addScene: (projectId) =>
        set((s) => {
          const scene = defaultScene()
          return {
            projects: s.projects.map((p) =>
              p.id === projectId
                ? { ...p, scenes: [...p.scenes, scene], updatedAt: Date.now() }
                : p,
            ),
            activeSceneId: scene.id,
          }
        }),

      deleteScene: (projectId, sceneId) =>
        set((s) => {
          const project = s.projects.find((p) => p.id === projectId)
          if (!project || project.scenes.length <= 1) return s
          const scenes = project.scenes.filter((sc) => sc.id !== sceneId)
          const nextSceneId =
            s.activeSceneId === sceneId ? (scenes[0]?.id ?? null) : s.activeSceneId
          return {
            projects: s.projects.map((p) =>
              p.id === projectId ? { ...p, scenes, updatedAt: Date.now() } : p,
            ),
            activeSceneId: nextSceneId,
          }
        }),

      updateScene: (projectId, sceneId, updates) =>
        mutateScene(set, projectId, sceneId, (sc) => ({ ...sc, ...updates })),

      reorderScenes: (projectId, sceneIds) =>
        set((s) => ({
          projects: s.projects.map((p) => {
            if (p.id !== projectId) return p
            const map = Object.fromEntries(p.scenes.map((sc) => [sc.id, sc]))
            return {
              ...p,
              scenes: sceneIds.map((id) => map[id]).filter((sc): sc is Scene => Boolean(sc)),
              updatedAt: Date.now(),
            }
          }),
        })),

      updateSceneBackground: (projectId, sceneId, bg) =>
        mutateScene(set, projectId, sceneId, (sc) => ({ ...sc, background: bg })),

      updateSceneTransition: (projectId, sceneId, tr) =>
        mutateScene(set, projectId, sceneId, (sc) => ({ ...sc, transition: tr })),

      duplicateScene: (projectId, sceneId) =>
        set((s) => {
          const project = s.projects.find((p) => p.id === projectId)
          const scene = project?.scenes.find((sc) => sc.id === sceneId)
          if (!scene || !project) return s
          const copy: Scene = {
            ...scene,
            id: nanoid(),
            label: `${scene.label} (copy)`,
            layers: scene.layers.map((l) => ({ ...l, id: nanoid() })),
          }
          const idx = project.scenes.findIndex((sc) => sc.id === sceneId)
          const scenes = [...project.scenes.slice(0, idx + 1), copy, ...project.scenes.slice(idx + 1)]
          return {
            projects: s.projects.map((p) =>
              p.id === projectId ? { ...p, scenes, updatedAt: Date.now() } : p,
            ),
            activeSceneId: copy.id,
          }
        }),

      setActiveLayer: (id) => set(() => ({ activeLayerId: id })),

      addLayer: (projectId, sceneId, layer) =>
        mutateScene(set, projectId, sceneId, (sc) => ({
          ...sc,
          layers: [...sc.layers, { ...layer, id: nanoid() } as Layer],
        })),

      deleteLayer: (projectId, sceneId, layerId) =>
        mutateScene(set, projectId, sceneId, (sc) => ({
          ...sc,
          layers: sc.layers.filter((l) => l.id !== layerId),
        })),

      updateLayer: (projectId, sceneId, layerId, updates) =>
        mutateScene(set, projectId, sceneId, (sc) => ({
          ...sc,
          layers: sc.layers.map((l) => (l.id === layerId ? ({ ...l, ...updates } as Layer) : l)),
        })),

      reorderLayers: (projectId, sceneId, layerIds) =>
        mutateScene(set, projectId, sceneId, (sc) => {
          const map = Object.fromEntries(sc.layers.map((l) => [l.id, l]))
          return {
            ...sc,
            layers: layerIds.map((id) => map[id]).filter((l): l is Layer => Boolean(l)),
          }
        }),

      duplicateLayer: (projectId, sceneId, layerId) =>
        mutateScene(set, projectId, sceneId, (sc) => {
          const layer = sc.layers.find((l) => l.id === layerId)
          if (!layer) return sc
          const copy = { ...layer, id: nanoid() }
          const idx = sc.layers.findIndex((l) => l.id === layerId)
          const layers = [...sc.layers.slice(0, idx + 1), copy, ...sc.layers.slice(idx + 1)]
          return { ...sc, layers }
        }),

      setPlayheadMs: (ms) => set(() => ({ playheadMs: ms })),
      setPlaying: (isPlaying) => set(() => ({ isPlaying })),
      setThumbnail: (projectId, thumbnailDataUrl) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId ? { ...p, thumbnailDataUrl } : p,
          ),
        })),
    }),
    { name: 'jlptok-editor', version: 1 },
  ),
)
