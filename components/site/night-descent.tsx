'use client'

import { useEffect, useRef } from 'react'
import { ENVELOPE, INK, LEVEL_ORDER, NIGHT, PAGE, POSITIONS, RECORD, STAGES, clamp, ease, fitCanvas, mix, prefersCalm, runsOf, sample } from '@/lib/night'

/** Panels on the paper strip: an opening one, then one per stage. */
const PANELS = [0, 0, 1, 2, 3, 4]
const PAN_END = 0.66
const ZOOM_END = 0.82
const FALL_END = 0.94
const RUNS = runsOf(NIGHT)
const COUNT = NIGHT.length
const REM = POSITIONS[4]

/**
 * One scroll through one night. The strip of EEG paper slides past the five stages, then the camera
 * backs away from the last epoch until the whole night fits, and the epochs drop into a hypnogram.
 */
export function NightDescent() {
  const section = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const outro = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = section.current!
    const words = Array.from(track.current!.querySelectorAll<HTMLElement>('[data-word]'))
    const family = getComputedStyle(root).fontFamily
    const calm = prefersCalm()
    let frame = 0
    let at = -1

    const paint = (p: number) => {
      const { ctx, w, h } = fitCanvas(canvas.current!)
      const small = w < 760
      const perSecond = small ? 62 : Math.max(96, w / 13)
      const mid = h * (small ? 0.7 : 0.68)
      const uv = Math.min(h * 0.00235, w * 0.0021)
      const pan = clamp(p / PAN_END) * (PANELS.length - 1)

      track.current!.style.transform = `translateX(${-pan * w}px)`
      words.forEach((word, i) => {
        const stage = STAGES[PANELS[i + 1]]
        word.style.fontStretch = `${mix(62, stage.width, ease(clamp(1.25 - Math.abs(pan - i - 1) * 1.25))).toFixed(1)}%`
      })
      const zoom = clamp((p - PAN_END) / (ZOOM_END - PAN_END))
      const fall = clamp((p - ZOOM_END) / (FALL_END - ZOOM_END))
      track.current!.style.opacity = String(clamp(1 - zoom * 7))
      track.current!.style.visibility = zoom > 0.15 ? 'hidden' : 'visible'
      outro.current!.style.opacity = String(clamp(fall * 2.4 - 1))
      outro.current!.style.visibility = fall > 0.4 ? 'visible' : 'hidden'

      if (zoom === 0) return strip(ctx, w, h, pan, perSecond, mid, uv)
      night(ctx, w, h, zoom, fall, perSecond, mid, uv, small)
    }

    const strip = (ctx: CanvasRenderingContext2D, w: number, h: number, pan: number, perSecond: number, mid: number, uv: number) => {
      const first = Math.floor(pan)
      const volt = (x: number) => {
        const i = clamp(Math.floor(x / w), 0, PANELS.length - 1)
        const local = x - i * w
        const v = sample(PANELS[i], (i === 0 ? local - w : local) / perSecond)
        const edge = 26
        if (local < edge && i > 1) return mix(sample(PANELS[i - 1], (local + w) / perSecond), v, local / edge)
        return v
      }
      const points: [number, number][] = []
      for (let x = 0; x <= w + 1; x += 1) points.push([x, mid - volt(x + pan * w) * uv])
      for (let i = first; i <= Math.min(first + 1, PANELS.length - 1); i++) {
        const stage = STAGES[PANELS[i]]
        const x = Math.round((i - pan) * w)
        ctx.save()
        ctx.beginPath()
        ctx.rect(x, 0, w + 1, h)
        ctx.clip()
        ctx.fillStyle = stage.color
        ctx.fillRect(x, 0, w + 1, h)
        line(ctx, points, stage.onColor, 2)
        ctx.restore()
      }
    }

    const line = (ctx: CanvasRenderingContext2D, points: [number, number][], color: string, width: number) => {
      ctx.beginPath()
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.lineJoin = 'round'
      ctx.stroke()
    }

    const night = (ctx: CanvasRenderingContext2D, w: number, h: number, zoom: number, fall: number, perSecond: number, mid: number, uv: number, small: boolean) => {
      const v0 = w / perSecond / 30
      const eased = ease(zoom)
      const span = v0 * Math.pow(COUNT / v0, eased)
      const k = (span - v0) / (COUNT - v0)
      const left = mix(REM, 0, k)
      const settle = ease(fall)
      const plotX = mix(0, small ? 52 : Math.max(96, w * 0.08), settle)
      const plotW = mix(w, w - (small ? 52 + 16 : Math.max(96, w * 0.08) + Math.max(28, w * 0.04)), settle)
      const top = h * (small ? 0.47 : 0.46)
      const gap = (h * (small ? 0.36 : 0.42)) / 5
      const bar = gap * 0.62
      const toX = (e: number) => plotX + ((e - left) / span) * plotW
      const tile = plotW / span

      ctx.fillStyle = PAGE
      ctx.fillRect(0, 0, w, h)
      if (fall > 0) {
        ctx.globalAlpha = clamp(fall * 3 - 1.4)
        ctx.fillStyle = '#D3DBEC'
        LEVEL_ORDER.forEach((_, level) => ctx.fillRect(plotX, Math.round(top + gap * level + bar / 2), plotW, 1))
        ctx.globalAlpha = 1
      }
      const drop = (e: number) => ease(clamp(fall * 1.9 - (e / COUNT) * 0.9))
      RUNS.forEach((run, i) => {
        const x0 = toX(run.from)
        const x1 = toX(run.to)
        if (x1 < 0 || x0 > w) return
        const stage = STAGES[run.stage]
        const d = drop(run.from)
        const y = mix(0, top + gap * stage.level, d)
        ctx.fillStyle = stage.color
        ctx.fillRect(x0, y, Math.max(1, x1 - x0) + (d < 1 ? 0.6 : 0.2), mix(h, bar, d))
        if (i && d > 0.98) {
          const a = top + gap * STAGES[RUNS[i - 1].stage].level + bar / 2
          const b = top + gap * stage.level + bar / 2
          ctx.fillStyle = 'rgba(18,26,58,.28)'
          ctx.fillRect(x0 - 0.5, Math.min(a, b), 1, Math.abs(a - b))
        }
      })
      if (tile > 5 && fall === 0) {
        ctx.fillStyle = `rgba(245,247,252,${clamp((tile - 5) / 30) * 0.55 * clamp(zoom * 12)})`
        for (let e = Math.max(0, Math.ceil(left)); e < left + span && e <= COUNT; e++) ctx.fillRect(toX(e) - 0.5, 0, 1, h)
      }
      /* the five epochs we have full resolution for, each in its true place in the night */
      const fine = clamp((tile - 14) / 60)
      if (fine > 0) {
        ctx.globalAlpha = fine
        POSITIONS.forEach((e, stage) => {
          const x0 = toX(e)
          if (x0 + tile < 0 || x0 > w) return
          const points: [number, number][] = []
          const from = Math.max(0, -x0)
          const to = Math.min(tile, w - x0)
          for (let x = from; x <= to; x += Math.max(0.5, tile / 3000)) points.push([x0 + x, mid - sample(stage, (x / tile) * 29.4) * uv])
          line(ctx, points, STAGES[stage].onColor, mix(1, 2, clamp(tile / w)))
        })
        ctx.globalAlpha = 1
      }
      /* the rest of the night as a minimum/maximum envelope */
      const coarse = clamp((zoom - 0.36) * 5) * mix(0.3, 0.85, clamp((zoom - 0.4) * 2)) * clamp(1 - fall * 2.6)
      if (coarse > 0) {
        const n = ENVELOPE.length / 2
        const shape = new Path2D()
        for (let i = 0; i < n; i++) shape.lineTo(toX(((i + 0.5) / n) * COUNT), mid - clamp(ENVELOPE[i * 2 + 1], -150, 150) * uv)
        for (let i = n - 1; i >= 0; i--) shape.lineTo(toX(((i + 0.5) / n) * COUNT), mid - clamp(ENVELOPE[i * 2], -150, 150) * uv)
        shape.closePath()
        for (const color of [INK, '#FFFFFF']) {
          ctx.save()
          ctx.beginPath()
          for (const run of RUNS) if (STAGES[run.stage].onColor === color) ctx.rect(toX(run.from), 0, toX(run.to) - toX(run.from), h)
          ctx.clip()
          ctx.globalAlpha = coarse
          ctx.fillStyle = color
          ctx.fill(shape)
          ctx.restore()
        }
      }
      if (fall > 0.6) {
        ctx.globalAlpha = clamp((fall - 0.6) * 3)
        ctx.fillStyle = INK
        ctx.textBaseline = 'middle'
        ctx.textAlign = 'right'
        ctx.font = `600 ${small ? 13 : 17}px ${family}`
        LEVEL_ORDER.forEach((s, level) => ctx.fillText(STAGES[s].name, plotX - (small ? 6 : 16), top + gap * level + bar / 2))
        ctx.textAlign = 'center'
        ctx.fillStyle = '#55608A'
        ctx.font = `500 ${small ? 12 : 15}px ${family}`
        for (let hour = 1; hour * 120 < COUNT; hour += 1) ctx.fillText(small ? `${hour} h` : `${hour} h`, toX(hour * 120), top + gap * 5 + 8)
        ctx.globalAlpha = 1
      }
    }

    const progress = () => {
      const box = root.getBoundingClientRect()
      return clamp((64 - box.top) / (box.height - (window.innerHeight - 64)))
    }
    const tick = () => {
      const to = progress()
      const next = at < 0 || calm || Math.abs(to - at) < 0.00004 ? to : at + (to - at) * 0.2
      if (next !== at) paint((at = next))
      frame = next === to ? 0 : requestAnimationFrame(tick)
    }
    const ask = () => (frame ||= requestAnimationFrame(tick))
    const resize = () => {
      at = -1
      ask()
    }
    ask()
    document.fonts.ready.then(resize)
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', ask)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section ref={section} className="descent" aria-labelledby="sleeptcn-title">
      <div className="descent-view">
        <canvas ref={canvas} aria-hidden="true" />
        <div ref={track} className="descent-track">
          <div className="descent-panel">
            <h2 id="sleeptcn-title">SleepTCN</h2>
            <p className="lead">A neural network that scores a whole night of sleep from a single EEG channel. Scroll to fall asleep.</p>
          </div>
          {STAGES.map((stage) => (
            <div key={stage.code} className="descent-panel" style={{ color: stage.onColor }}>
              <h3 data-word="" style={{ fontStretch: `${stage.width}%` }}>
                {stage.name}
              </h3>
              <p>{stage.look}</p>
            </div>
          ))}
        </div>
        <p className="descent-skip">
          <a className="button" href="#sleep-results">
            Skip to results
          </a>
          <a className="button" href="#nli">
            Skip to NLI
          </a>
        </p>
        <div ref={outro} className="descent-outro">
          <h3>One night is {COUNT} decisions</h3>
          <p>
            Someone trained has to label every 30 seconds of it by hand. SleepTCN reads a night in about 14 seconds on a laptop, no GPU.
            This one is recording {RECORD}, as an expert scored it.
          </p>
        </div>
      </div>
    </section>
  )
}
