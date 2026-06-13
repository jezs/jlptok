// ─── Grammar ───────────────────────────────────────────────────────────────

export type GrammarCategory =
  | 'cause-reason'
  | 'contrast'
  | 'condition'
  | 'time'
  | 'obligation'
  | 'limitation'
  | 'emphasis'
  | 'manner'
  | 'purpose'
  | 'appearance'
  | 'listing'
  | 'scope'

export interface GrammarExample {
  japanese: string
  reading: string
  english: string
  highlight: string
}

export interface GrammarPattern {
  id: string
  pattern: string
  reading: string
  meaning: string
  formation: string
  notes?: string
  category: GrammarCategory
  examples: GrammarExample[]
  tags: string[]
}

// ─── Video Layers ───────────────────────────────────────────────────────────

export type LayerAnimation =
  | { type: 'none' }
  | { type: 'fadeIn'; duration: number }
  | { type: 'slideUp'; duration: number }
  | { type: 'typewriter'; duration: number }
  | { type: 'bounce'; duration: number }

export interface BaseLayer {
  id: string
  startMs: number
  endMs: number
}

export interface TextLayer extends BaseLayer {
  type: 'text'
  content: string
  x: number
  y: number
  width: number
  fontSize: number
  fontFamily: 'sans' | 'jp' | 'mono'
  color: string
  fontWeight: 'normal' | 'bold'
  align: 'left' | 'center' | 'right'
  opacity: number
  animation: LayerAnimation
  ruby?: string
}

export interface ImageLayer extends BaseLayer {
  type: 'image'
  url: string
  x: number
  y: number
  width: number
  height: number
  opacity: number
}

export interface ShapeLayer extends BaseLayer {
  type: 'shape'
  shape: 'rect' | 'circle' | 'line'
  x: number
  y: number
  width: number
  height: number
  fill: string
  stroke: string
  strokeWidth: number
  opacity: number
}

export type Layer = TextLayer | ImageLayer | ShapeLayer

// ─── Scene / Project ────────────────────────────────────────────────────────

export type BackgroundType =
  | { type: 'color'; value: string }
  | { type: 'gradient'; from: string; to: string; angle: number }
  | { type: 'image'; url: string }

export type TransitionType =
  | { type: 'cut' }
  | { type: 'fade'; duration: number }
  | { type: 'slide'; direction: 'left' | 'right' | 'up'; duration: number }

export interface Scene {
  id: string
  label: string
  durationMs: number
  background: BackgroundType
  layers: Layer[]
  transition: TransitionType
}

export type TemplateId =
  | 'flashcard'
  | 'sentence-breakdown'
  | 'fill-in-blank'
  | 'example-showcase'
  | 'pattern-drill'
  | 'comparison'

export interface ProjectSettings {
  width: number
  height: number
  fps: number
  quality: 'low' | 'medium' | 'high'
}

export type EditorMode = 'basic' | 'advanced'

export interface VideoProject {
  id: string
  title: string
  grammarId: string
  mode: EditorMode
  templateId?: TemplateId
  scenes: Scene[]
  settings: ProjectSettings
  createdAt: number
  updatedAt: number
  thumbnailDataUrl?: string
}

// ─── Template ───────────────────────────────────────────────────────────────

export interface Template {
  id: TemplateId
  label: string
  description: string
  icon: string
  previewColor: string
  sceneCount: number
  totalDurationMs: number
}

// ─── Export ─────────────────────────────────────────────────────────────────

export type ExportFormat = 'webm' | 'mp4-compat'
export type ExportStatus = 'idle' | 'rendering' | 'done' | 'error'

export interface ExportOptions {
  format: ExportFormat
  quality: 'low' | 'medium' | 'high'
  includeCaptions: boolean
}
