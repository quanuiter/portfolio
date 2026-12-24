'use client'

import { useEffect, useRef, useState } from 'react'
import { EPOCHS, INK, RAW, STAGES, fitCanvas } from '@/lib/night'

/** The same 30 seconds of wake EEG, unfiltered on the left of the handle and band-passed on the right. */
export function FilterWipe() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [split, setSplit] = useState(50)

  useEffect(() => {
    const paint = () => {
      const { ctx, w, h } = fitCanvas(canvas.current!)
      const x = (split / 100) * w
      ctx.fillStyle = '#DDE5F3'
      ctx.fillRect(0, 0, x, h)
      ctx.fillStyle = STAGES[0].color
      ctx.fillRect(x, 0, w - x, h)
      const count = Math.min(3000, Math.round(w * 2.4))
      const draw = (signal: number[], from: number, to: number) => {
        ctx.save()
        ctx.beginPath()
        ctx.rect(from, 0, to - from, h)
        ctx.clip()
        ctx.beginPath()
        for (let i = 0; i < count; i++) ctx.lineTo((i / (count - 1)) * w, h / 2 - signal[i] * (h / 230))
        ctx.strokeStyle = INK
        ctx.lineWidth = 1.5
        ctx.lineJoin = 'round'
        ctx.stroke()
        ctx.restore()
      }
      draw(RAW, 0, x)
      draw(EPOCHS[0], x, w)
      ctx.fillStyle = INK
      ctx.fillRect(x - 1.5, 0, 3, h)
    }
    paint()
    const sizes = new ResizeObserver(paint)
    sizes.observe(canvas.current!)
    return () => sizes.disconnect()
  }, [split])

  return (
    <div className="wipe">
      <div className="wipe-view">
        <canvas ref={canvas} aria-hidden="true" />
        <span className="wipe-handle" style={{ left: `${split}%` }} aria-hidden="true" />
        <input type="range" min={0} max={100} step={0.5} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-label="Share of the trace shown unfiltered" />
      </div>
      <p className="wipe-key">
        <span>Raw signal</span>
        <span>Filtered, 0.5 to 30 Hz</span>
      </p>
    </div>
  )
}
