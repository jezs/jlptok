import { useRef, useCallback } from 'react'
import type { Scene, TextLayer, BackgroundType } from '../types'

const FONT_MAP: Record<string, string> = {
  sans: 'Inter, system-ui, sans-serif',
  jp: '"Noto Sans JP", sans-serif',
  mono: '"JetBrains Mono", monospace',
}

export function useCanvasRenderer(canvasRef: React.RefObject<HTMLCanvasElement>) {
  const frameRef = useRef(0)

  const drawBackground = useCallback((ctx: CanvasRenderingContext2D, bg: BackgroundType, w: number, h: number) => {
    if (bg.type === 'color') {
      ctx.fillStyle = bg.value
      ctx.fillRect(0, 0, w, h)
    } else if (bg.type === 'gradient') {
      const rad = (bg.angle * Math.PI) / 180
      const gx1 = w / 2 - Math.cos(rad) * w / 2
      const gy1 = h / 2 - Math.sin(rad) * h / 2
      const gx2 = w / 2 + Math.cos(rad) * w / 2
      const gy2 = h / 2 + Math.sin(rad) * h / 2
      const grad = ctx.createLinearGradient(gx1, gy1, gx2, gy2)
      grad.addColorStop(0, bg.from)
      grad.addColorStop(1, bg.to)
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)
    } else if (bg.type === 'image') {
      // image drawing handled separately
    }
  }, [])

  const drawTextLayer = useCallback((ctx: CanvasRenderingContext2D, layer: TextLayer, w: number, h: number, elapsedMs: number) => {
    const { startMs, endMs, animation } = layer

    // Visibility check
    if (elapsedMs < startMs) return
    if (endMs !== -1 && elapsedMs > endMs) return

    let alpha = layer.opacity
    const animElapsed = elapsedMs - startMs

    if (animation.type === 'fadeIn') {
      alpha = Math.min(1, animElapsed / animation.duration) * layer.opacity
    }

    const slideOffset =
      animation.type === 'slideUp'
        ? Math.max(0, 1 - animElapsed / animation.duration) * 30
        : 0

    const bounceOffset = (() => {
      if (animation.type !== 'bounce') return 0
      const t = Math.min(1, animElapsed / animation.duration)
      return Math.sin(t * Math.PI * 2) * 10 * (1 - t)
    })()

    ctx.save()
    ctx.globalAlpha = alpha

    const px = layer.x * w
    const py = layer.y * h + slideOffset + bounceOffset
    const maxW = layer.width * w

    const weight = layer.fontWeight === 'bold' ? 'bold' : 'normal'
    const scaledSize = Math.round(layer.fontSize * (w / 1080))
    ctx.font = `${weight} ${scaledSize}px ${FONT_MAP[layer.fontFamily]}`
    ctx.fillStyle = layer.color
    ctx.textAlign = layer.align as CanvasTextAlign
    ctx.textBaseline = 'middle'

    // Typewriter effect
    let content = layer.content
    if (animation.type === 'typewriter') {
      const ratio = Math.min(1, animElapsed / animation.duration)
      content = layer.content.slice(0, Math.floor(layer.content.length * ratio))
    }

    wrapText(ctx, content, px, py, maxW, scaledSize * 1.4)

    ctx.restore()
  }, [])

  const renderFrame = useCallback((scene: Scene, elapsedMs: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { width: w, height: h } = canvas

    drawBackground(ctx, scene.background, w, h)

    for (const layer of scene.layers) {
      if (layer.type === 'text') {
        drawTextLayer(ctx, layer, w, h, elapsedMs)
      }
      // image / shape layers would go here
    }
  }, [drawBackground, drawTextLayer, canvasRef])

  const startPlayback = useCallback((scenes: Scene[], onComplete?: () => void) => {
    const canvas = canvasRef.current
    if (!canvas) return

    let sceneIdx = 0
    let sceneStart = performance.now()

    const loop = (now: number) => {
      const scene = scenes[sceneIdx]
      if (!scene) {
        onComplete?.()
        return
      }

      const elapsed = now - sceneStart
      renderFrame(scene, elapsed)

      if (elapsed >= scene.durationMs) {
        sceneIdx++
        sceneStart = now
      }

      frameRef.current = requestAnimationFrame(loop)
    }

    frameRef.current = requestAnimationFrame(loop)

    return () => cancelAnimationFrame(frameRef.current)
  }, [renderFrame, canvasRef])

  const stopPlayback = useCallback(() => {
    cancelAnimationFrame(frameRef.current)
  }, [])

  return { renderFrame, startPlayback, stopPlayback }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  lineH: number,
) {
  const lines: string[] = []
  const paragraphs = text.split('\n')

  for (const para of paragraphs) {
    if (!para) { lines.push(''); continue }
    const words = para.split(/(\s+)/)
    let line = ''
    for (const word of words) {
      const test = line + word
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line.trim())
        line = word
      } else {
        line = test
      }
    }
    if (line.trim()) lines.push(line.trim())
  }

  const totalH = lines.length * lineH
  const startY = y - totalH / 2

  lines.forEach((l, i) => {
    ctx.fillText(l, x, startY + i * lineH + lineH / 2, maxW)
  })
}
