import { useEffect, useRef } from 'react'
import { useHeart } from '../state/HeartContext'

const W = 640
const H = 72

function hash(n: number) {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

export function ECG() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { condition, phaseRef, beatIndexRef } = useHeart()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let raf = 0

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#101820'
      ctx.fillRect(0, 0, w, h)

      ctx.strokeStyle = '#1c3344'
      ctx.lineWidth = 1
      for (let x = 0; x < w; x += 16) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = 0; y < h; y += 16) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      const mid = h * 0.58
      const beat = beatIndexRef.current
      const phase = phaseRef.current
      const cursor = ((beat + phase) * 118) % w

      ctx.beginPath()
      ctx.strokeStyle = '#3dba8b'
      ctx.lineWidth = 1.6
      ctx.moveTo(0, mid)

      const afib = condition.rhythm === 'afib'
      const mi = condition.infarct
      const lvh = condition.lvWall > 1.2

      for (let x = 0; x <= w; x += 2) {
        const t = x / 118
        const localBeat = Math.floor(t)
        const localPhase = t - localBeat
        let y = mid
        if (afib) {
          y += Math.sin(x * 0.9 + beat) * 1.6 + Math.sin(x * 2.3) * 1.1
          const spacing = 0.55 + hash(localBeat) * 0.7
          const p = (localPhase / spacing) % 1
          if (p > 0 && p < 0.12) {
            const u = p / 0.12
            if (u < 0.25) y += 8 * (u / 0.25)
            else if (u < 0.45) y -= 26 * ((u - 0.25) / 0.2)
            else if (u < 0.7) y += 10 * (1 - (u - 0.45) / 0.25)
          }
        } else if (localPhase > 0.84 && localPhase < 0.92) {
          y -= Math.sin(((localPhase - 0.84) / 0.08) * Math.PI) * 5
        } else if (localPhase >= 0 && localPhase < 0.12) {
          const u = localPhase / 0.12
          if (u < 0.2) y += 7 * (u / 0.2)
          else if (u < 0.42) y -= (lvh ? 32 : 24) * ((u - 0.2) / 0.22)
          else if (u < 0.7) y += 9 * (1 - (u - 0.42) / 0.28)
        } else if (localPhase >= 0.16 && localPhase < 0.34) {
          const u = (localPhase - 0.16) / 0.18
          y -= Math.sin(u * Math.PI) * (mi ? 11 : 7)
          if (mi) y -= 8
        }
        ctx.lineTo(x, y)
      }
      ctx.stroke()

      ctx.strokeStyle = '#e8eef4'
      ctx.globalAlpha = 0.35
      ctx.beginPath()
      ctx.moveTo(cursor, 0)
      ctx.lineTo(cursor, h)
      ctx.stroke()
      ctx.globalAlpha = 1

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [condition, beatIndexRef, phaseRef])

  return (
    <div className="ecg">
      <div className="ecg-meta">
        <span>ECG</span>
        <span>
          {condition.bpm} bpm
          {condition.rhythm === 'afib' ? ' · irregular' : ' · sinus'}
          {condition.infarct ? ' · ST elevation' : ''}
        </span>
      </div>
      <canvas ref={canvasRef} width={W} height={H} />
    </div>
  )
}
