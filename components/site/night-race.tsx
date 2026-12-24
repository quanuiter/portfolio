'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { HOT, INK, LEVEL_ORDER, MEDIAN, STAGES, clamp, fitCanvas, prefersCalm, runsOf } from '@/lib/night'

const COUNT = MEDIAN.expert.length
/** Measured on one i5-13500H thread, one fold model, for a 932-epoch night (manuscript, section 4.2). */
const seconds = (measured: number) => (measured * COUNT) / 932
const ROWS = [
  { key: 'expert', name: 'Expert', labels: MEDIAN.expert, time: 0, f1: '' },
  { key: 'sleeptcn', name: 'SleepTCN', labels: MEDIAN.sleeptcn, time: seconds(1.38), f1: '0.752' },
  { key: 'baseline', name: 'Baseline', labels: MEDIAN.baseline, time: seconds(4.31), f1: '0.737' },
].map((row) => ({ ...row, runs: runsOf(row.labels) }))
const LONGEST = Math.max(...ROWS.map((r) => r.time))
const code = (labels: Uint8Array, i: number) => STAGES[labels[i]].name

export function NightRace() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  const cursor = useRef<number | null>(null)
  const frame = useRef(0)
  const [clock, setClock] = useState(0)
  const [pick, setPick] = useState<number | null>(null)

  const paint = useCallback(() => {
    const { ctx, w, h } = fitCanvas(canvas.current!)
    ctx.clearRect(0, 0, w, h)
    const row = h / ROWS.length
    const step = (row * 0.7) / 5
    ROWS.forEach((r, k) => {
      const top = k * row + row * 0.06
      const done = r.time ? clamp(elapsed.current / r.time) * COUNT : COUNT
      ctx.fillStyle = '#D3DBEC'
      LEVEL_ORDER.forEach((_, level) => ctx.fillRect(0, Math.round(top + step * (level + 0.5)), w, 1))
      r.runs.forEach((run, i) => {
        if (run.from >= done) return
        const x0 = (run.from / COUNT) * w
        const x1 = (Math.min(run.to, done) / COUNT) * w
        const y = top + step * STAGES[run.stage].level
        ctx.fillStyle = STAGES[run.stage].color
        ctx.fillRect(x0, y + step * 0.14, Math.max(1, x1 - x0) + 0.2, step * 0.72)
        if (!i) return
        const a = top + step * (STAGES[r.runs[i - 1].stage].level + 0.5)
        const b = y + step * 0.5
        ctx.fillStyle = 'rgba(18,26,58,.25)'
        ctx.fillRect(x0 - 0.5, Math.min(a, b), 1, Math.abs(a - b))
      })
      if (!r.time) return
      ctx.fillStyle = HOT
      for (let i = 0; i < done; i++) if (r.labels[i] !== MEDIAN.expert[i]) ctx.fillRect((i / COUNT) * w, top + step * 5 + 3, Math.max(1, w / COUNT), row * 0.09)
      if (done < COUNT) {
        ctx.fillStyle = INK
        ctx.fillRect((done / COUNT) * w, top - 2, 2, step * 5 + 4)
      }
    })
    if (cursor.current !== null) {
      ctx.fillStyle = INK
      ctx.fillRect(((cursor.current + 0.5) / COUNT) * w - 1, 0, 2, h)
    }
  }, [])

  const run = useCallback(() => {
    cancelAnimationFrame(frame.current)
    if (prefersCalm()) {
      elapsed.current = LONGEST
      setClock(LONGEST)
      return paint()
    }
    const start = performance.now()
    const tick = (now: number) => {
      elapsed.current = Math.max(0, now - start) / 1000
      setClock(Math.min(elapsed.current, LONGEST))
      paint()
      if (elapsed.current < LONGEST) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [paint])

  useEffect(() => {
    const node = canvas.current!
    paint()
    const sizes = new ResizeObserver(paint)
    sizes.observe(node)
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        seen.disconnect()
        run()
      },
      { threshold: 0.6 },
    )
    seen.observe(node)
    return () => {
      cancelAnimationFrame(frame.current)
      sizes.disconnect()
      seen.disconnect()
    }
  }, [paint, run])

  const point = (i: number | null) => {
    cursor.current = i
    setPick(i)
    paint()
  }
  const follow = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    point(Math.round(clamp((e.clientX - r.left) / r.width) * (COUNT - 1)))
  }
  const finished = clock >= LONGEST
  const minutes = pick === null ? 0 : Math.floor(pick / 2)

  return (
    <div className="race">
      <div className="race-names">
        {ROWS.map((r) => (
          <div key={r.key}>
            <h4>{r.name}</h4>
            {r.time > 0 ? (
              <p>
                <b>{Math.min(clock, r.time).toFixed(2)} s</b>
                <span style={{ visibility: clock >= r.time ? 'visible' : 'hidden' }}>macro-F1 {r.f1}</span>
              </p>
            ) : (
              <p>by hand</p>
            )}
          </div>
        ))}
      </div>
      <canvas
        ref={canvas}
        role="slider"
        tabIndex={0}
        aria-label="Compare the three hypnograms epoch by epoch"
        aria-valuemin={1}
        aria-valuemax={COUNT}
        aria-valuenow={(pick ?? 0) + 1}
        aria-valuetext={pick === null ? 'No epoch selected' : `Epoch ${pick + 1}: expert ${code(MEDIAN.expert, pick)}, SleepTCN ${code(MEDIAN.sleeptcn, pick)}, baseline ${code(MEDIAN.baseline, pick)}`}
        onPointerMove={follow}
        onPointerDown={follow}
        onPointerLeave={() => point(null)}
        onKeyDown={(e) => {
          const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 20, PageDown: -20 }[e.key]
          if (!step) return
          e.preventDefault()
          point(clamp((pick ?? 0) + step, 0, COUNT - 1))
        }}
      />
      <div className="race-foot">
        <button type="button" className="button" onClick={run} disabled={!finished && clock > 0}>
          Score it again
        </button>
        <p>
          {pick === null ? (
            <>Point at or touch the night to compare any 30 seconds. Red ticks are disagreements with the expert.</>
          ) : (
            <>
              <b>
                {Math.floor(minutes / 60)} h {String(minutes % 60).padStart(2, '0')} min
              </b>{' '}
              Expert {code(MEDIAN.expert, pick)}, SleepTCN {code(MEDIAN.sleeptcn, pick)}, baseline {code(MEDIAN.baseline, pick)}
            </>
          )}
        </p>
      </div>
    </div>
  )
}
