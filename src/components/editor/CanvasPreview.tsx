import { useRef, useEffect, useImperativeHandle, forwardRef } from 'react'
import type { Scene } from '../../types'
import { useCanvasRenderer } from '../../hooks/useCanvasRenderer'

export interface CanvasPreviewHandle {
  renderFrame: (scene: Scene, elapsedMs: number) => void
}

interface Props {
  scene?: Scene
  width?: number
  height?: number
  className?: string
}

export const CanvasPreview = forwardRef<CanvasPreviewHandle, Props>(
  ({ scene, width = 270, height = 480, className = '' }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const { renderFrame } = useCanvasRenderer(canvasRef)

    useImperativeHandle(ref, () => ({ renderFrame }), [renderFrame])

    // Draw current frame at t=0 when scene changes
    useEffect(() => {
      if (scene) renderFrame(scene, 0)
    }, [scene, renderFrame])

    return (
      <canvas
        ref={canvasRef}
        width={1080}
        height={1920}
        style={{ width, height }}
        className={`rounded-2xl object-contain ${className}`}
      />
    )
  },
)

CanvasPreview.displayName = 'CanvasPreview'
