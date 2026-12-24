'use client'

import { useEffect, useRef, useState } from 'react'
import { STAGES, INK, clamp, fitCanvas, mix, mixColor, prefersCalm, sample } from '@/lib/night'

const WORDS = ['Ngô', 'Nhật', 'Quân']
const STOPS = [62, 80, 100, 125]
const SPEED = 1.6
/** Seconds without input before each deeper stage. */
const FALL = [5, 8.5, 12]

const between = (table: number[], width: number) => {
  let i = 0
  while (i < STOPS.length - 2 && width > STOPS[i + 1]) i++
  return mix(table[i], table[i + 1], (width - STOPS[i]) / (STOPS[i + 1] - STOPS[i]))
}

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const [stage, setStage] = useState(0)

  useEffect(() => {
    const root = section.current!
    const heading = title.current!
    const letters = Array.from(heading.querySelectorAll<HTMLElement>('[data-letter]'))
    const calm = prefersCalm()

    let advances: number[][] = []
    let lines: number[][] = []
    let rest: number[] = []
    let space = 0
    let box = { w: 0, h: 0, stacked: false }
    let frame = 0
    let visible = true
    let last = performance.now()
    let quietSince = last
    let time = 0
    let depth = 0
    let shown = 0
    let pointer = { x: 0, y: 0, on: 0, to: 0 }
    let drawn = ''
    /** Depth of sleep over the last seconds of trace, newest last. */
    const history: { t: number; d: number }[] = []

    const measure = () => {
      const probe = document.createElement('span')
      probe.className = 'hero-probe'
      heading.appendChild(probe)
      const widthOf = (text: string, stop: number) => {
        probe.style.fontStretch = `${stop}%`
        probe.textContent = text
        return probe.getBoundingClientRect().width / 100
      }
      advances = letters.map((l) => STOPS.map((s) => widthOf(l.textContent!, s)))
      space = 0.2
      probe.remove()
    }

    const layout = () => {
      box = { w: heading.clientWidth, h: window.innerHeight, stacked: window.matchMedia('(max-width: 760px)').matches }
      let k = 0
      const words = WORDS.map((w) => Array.from(w, () => k++))
      lines = box.stacked ? words : [words.flat()]
      rest = []
      drawn = ''
      place(new Array(letters.length).fill(0), true)
    }

    /** Sets every letter's width so that each line always fills the measure exactly. */
    const place = (pull: number[], keep = false) => {
      const asleep = clamp(depth / 3)
      const base = mix(box.stacked ? 84 : 70, 125, asleep)
      const widths = letters.map((_, i) => mix(base, 125, pull[i] * (1 - asleep)))
      const cap = box.h * (box.stacked ? 0.13 : 0.36)
      const measureLine = (line: number[]) => line.reduce((sum, i) => sum + between(advances[i], widths[i]), box.stacked ? 0 : (WORDS.length - 1) * space)
      /* stacked lines are limited by height, so widen the letters until each line fills the measure */
      if (box.stacked) for (const line of lines) while (widths[line[0]] < 125 && measureLine(line) * cap < box.w) for (const i of line) widths[i] = Math.min(125, widths[i] + 1.5)
      const key = widths.map((w) => w.toFixed(1)).join() + box.w
      if (key === drawn) return
      drawn = key
      for (const line of lines) {
        const size = Math.min((box.w / measureLine(line)) * 0.995, cap)
        let x = 0
        for (const i of line) {
          letters[i].style.fontStretch = `${widths[i].toFixed(1)}%`
          letters[i].parentElement!.style.fontSize = `${size.toFixed(2)}px`
          const w = between(advances[i], widths[i]) * size
          if (keep) rest[i] = x + w / 2
          x += w
          if (!box.stacked && (i === 2 || i === 6)) x += space * size
        }
      }
    }

    const depthAt = (t: number) => {
      for (let i = history.length - 1; i >= 0; i--) if (history[i].t <= t) return history[i].d
      return history.length ? history[0].d : 0
    }
    const voltage = (t: number, d: number) => {
      const lo = Math.floor(d)
      return lo >= 3 ? sample(3, t) : mix(sample(lo, t), sample(lo + 1, t), d - lo)
    }

    const paint = () => {
      const { ctx, w, h } = fitCanvas(canvas.current!)
      const perSecond = Math.max(70, w / 10)
      const scale = Math.min(h * 0.0042, 1.5)
      const dark = clamp((depth - 2.2) * 2)
      root.style.backgroundColor = depth >= 3 ? STAGES[3].color : mixColor(STAGES[Math.floor(depth)].color, STAGES[Math.floor(depth) + 1].color, depth % 1)
      root.style.color = mixColor(INK, '#FFFFFF', dark)
      ctx.clearRect(0, 0, w, h)
      ctx.beginPath()
      for (let x = 0; x <= w; x += 1.5) {
        const t = time - (w - x) / perSecond
        const y = h / 2 - voltage(t, depthAt(t)) * scale
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
      }
      ctx.strokeStyle = mixColor(INK, '#FFFFFF', dark)
      ctx.lineWidth = 2
      ctx.lineJoin = 'round'
      ctx.stroke()
      letters.forEach((letter, i) => {
        const t = time - (w - rest[i]) / perSecond
        /* average a quarter second, so letters float on the slow part of the wave */
        let v = 0
        for (let k = -2; k <= 2; k++) v += voltage(t + k * 0.06, depthAt(t)) / 5
        letter.style.transform = calm ? '' : `translateY(${(-v * scale * 0.28).toFixed(2)}px)`
      })
    }

    const tick = (now: number) => {
      frame = visible ? requestAnimationFrame(tick) : 0
      const dt = clamp((now - last) / 1000, 0, 0.05)
      last = now
      time += dt * SPEED
      const quiet = (now - quietSince) / 1000
      const target = FALL.filter((s) => quiet > s).length
      if (target >= depth) depth = Math.min(target, depth + dt * 0.55)
      else {
        depth = Math.max(target, depth - dt * 7)
        for (const h of history) h.d = Math.min(h.d, depth)
      }
      history.push({ t: time, d: depth })
      if (history.length > 1500) history.shift()
      pointer.on += (pointer.to - pointer.on) * Math.min(1, dt * 9)
      if (pointer.on < 0.002) pointer.on = 0
      const reach = box.w * 0.11
      place(letters.map((_, i) => (box.stacked ? 0 : pointer.on * Math.exp(-(((rest[i] - pointer.x) / reach) ** 2)))))
      paint()
      const next = Math.round(depth)
      if (next !== shown) setStage((shown = next))
    }

    const wake = () => (quietSince = performance.now())
    const move = (e: PointerEvent) => {
      wake()
      if (e.pointerType !== 'mouse') return
      const r = heading.getBoundingClientRect()
      pointer.x += (e.clientX - r.left - pointer.x) * (pointer.on < 0.05 ? 1 : 0.5)
      pointer.to = e.clientY > r.top - 40 && e.clientY < r.bottom + 40 ? 1 : 0
    }

    let watcher: IntersectionObserver | undefined
    let alive = true
    const resize = () => {
      layout()
      if (calm) paint()
    }
    document.fonts.ready.then(() => {
      if (!alive) return
      measure()
      layout()
      heading.dataset.ready = 'true'
      history.push({ t: -100, d: 0 })
      window.addEventListener('resize', resize)
      if (calm) {
        time = 12
        return paint()
      }
      watcher = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        wake()
        last = performance.now()
        if (visible && !frame) frame = requestAnimationFrame(tick)
      })
      watcher.observe(root)
      window.addEventListener('pointermove', move)
      for (const type of ['pointerdown', 'keydown', 'scroll'] as const) window.addEventListener(type, wake, { passive: true })
    })
    return () => {
      alive = false
      visible = false
      cancelAnimationFrame(frame)
      watcher?.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      for (const type of ['pointerdown', 'keydown', 'scroll'] as const) window.removeEventListener(type, wake)
    }
  }, [])

  return (
    <section ref={section} id="top" className="hero">
      <dl className="hero-facts">
        <div>
          <dt>Experience</dt>
          <dd>AI engineer intern at Bosch and AI POWER</dd>
        </div>
        <div>
          <dt>Studying</dt>
          <dd>Information Systems at UIT, GPA 8.44</dd>
        </div>
        <div>
          <dt>Working on</dt>
          <dd>Machine learning research, data, full-stack web</dd>
        </div>
        <div>
          <dt>Based in</dt>
          <dd>Ho Chi Minh City</dd>
        </div>
      </dl>
      <h1 ref={title} aria-label={WORDS.join(' ')}>
        {WORDS.map((word) => (
          <span key={word} className="hero-word" aria-hidden="true">
            {Array.from(word, (letter, i) => (
              <span key={i} data-letter="">
                {letter}
              </span>
            ))}
          </span>
        ))}
      </h1>
      <div className="hero-trace">
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <div className="hero-foot">
        <div>
          <p className="lead">I build models that read brainwaves and Vietnamese, then I go looking for where they break.</p>
          <p className="links">
            <a className="button" href="#overview">
              The short version
            </a>
            <a className="button" href="#contact">
              Contact
            </a>
            <a className="button" href="https://github.com/quanuiter">
              GitHub
            </a>
          </p>
        </div>
        <p className="hero-note">
          <strong aria-hidden="true">{STAGES[stage].name}</strong>
          <span className="motion-only">Real EEG. Hold still for a few seconds and this page falls asleep.</span>
          <span className="calm-only">Real EEG from one night of sleep.</span>
        </p>
      </div>
    </section>
  )
}
