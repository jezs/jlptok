import { useRef, useState, useCallback } from 'react'
import type { VideoProject, ExportStatus } from '../types'
import { useCanvasRenderer } from './useCanvasRenderer'

export function useVideoExport(project: VideoProject | undefined) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const [status, setStatus] = useState<ExportStatus>('idle')
  const [progress, setProgress] = useState(0)
  const [blobUrl, setBlobUrl] = useState<string | null>(null)
  const { renderFrame } = useCanvasRenderer(canvasRef)

  const startExport = useCallback(async () => {
    const canvas = canvasRef.current
    if (!canvas || !project) return

    setStatus('rendering')
    setProgress(0)
    setBlobUrl(null)

    const chunks: Blob[] = []
    const stream = canvas.captureStream(project.settings.fps)

    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : 'video/webm'

    const mr = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: qualityBitrate(project.settings.quality) })
    mediaRecorderRef.current = mr

    mr.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data) }

    mr.onstop = () => {
      const blob = new Blob(chunks, { type: mimeType })
      const url = URL.createObjectURL(blob)
      setBlobUrl(url)
      setStatus('done')
      setProgress(100)
    }

    mr.start(100)

    // Render all scenes frame-by-frame at 30fps
    const totalMs = project.scenes.reduce((sum, s) => sum + s.durationMs, 0)
    const frameDurationMs = 1000 / project.settings.fps
    let currentMs = 0
    let sceneMs = 0
    let sceneIdx = 0

    while (currentMs <= totalMs) {
      const scene = project.scenes[sceneIdx]
      if (!scene) break

      renderFrame(scene, sceneMs)

      sceneMs += frameDurationMs
      currentMs += frameDurationMs
      setProgress(Math.round((currentMs / totalMs) * 100))

      if (sceneMs >= scene.durationMs) {
        sceneIdx++
        sceneMs = 0
      }

      // Yield to browser every 10 frames to avoid blocking
      if (currentMs % (frameDurationMs * 10) < frameDurationMs) {
        await new Promise<void>((r) => setTimeout(r, 0))
      }
    }

    mr.stop()
  }, [project, renderFrame])

  const cancelExport = useCallback(() => {
    mediaRecorderRef.current?.stop()
    setStatus('idle')
    setProgress(0)
  }, [])

  const downloadBlob = useCallback((filename: string) => {
    if (!blobUrl) return
    const a = document.createElement('a')
    a.href = blobUrl
    a.download = filename
    a.click()
  }, [blobUrl])

  return { canvasRef, status, progress, blobUrl, startExport, cancelExport, downloadBlob }
}

function qualityBitrate(quality: 'low' | 'medium' | 'high') {
  return { low: 2_000_000, medium: 5_000_000, high: 10_000_000 }[quality]
}
