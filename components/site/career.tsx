'use client'

import { useEffect, useRef } from 'react'
import { INK, clamp, ease, fitCanvas, prefersCalm, sample } from '@/lib/night'

/** Earliest first. `stage` picks the colour of the step and the EEG that runs along its top. */
const STEPS = [
  { company: 'AI POWER', role: 'AI engineer intern', stage: 2, height: 0.4 },
  { company: 'Bosch', role: 'AI engineer intern', stage: 0, height: 0.68 },
]

/** The career as the end of a hypnogram: every job is a step closer to fully awake. */
export function Career() {
  const section = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const root = section.current!
    const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'))
    const calm = prefersCalm()
    let frame = 0
    let on = false

    const paint = (now: number) => {
      const { ctx, w, h } = fitCanvas(canvas.current!)
      const seen = calm ? 1 : clamp((window.innerHeight - root.getBoundingClientRect().top) / h)
      const tops = STEPS.map((step, i) => h * (1 - step.height * ease(clamp(seen * 1.9 - 0.35 - i * 0.5))))
      steps.forEach((el, i) => (el.style.height = `${h - tops[i]}px`))

      const turn = steps[1].offsetLeft
      const perSecond = Math.max(70, w / 10)
      const scale = Math.min(h * 0.0011, 0.9)
      const lift = h * 0.085
      ctx.clearRect(0, 0, w, h)
      ctx.beginPath()
      for (let x = 0; x <= w; x += 1.5) {
        const i = x < turn ? 0 : 1
        ctx.lineTo(x, tops[i] - lift - sample(STEPS[i].stage, now / 625 - (w - x) / perSecond) * scale)
      }
      ctx.strokeStyle = INK
      ctx.lineWidth = 2
      ctx.lineJoin = 'round'
      ctx.stroke()
      if (on) frame = requestAnimationFrame(paint)
    }

    if (calm) {
      const sizes = new ResizeObserver(() => paint(20000))
      sizes.observe(root)
      return () => sizes.disconnect()
    }
    const watcher = new IntersectionObserver(([entry]) => {
      on = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (on) frame = requestAnimationFrame(paint)
    })
    watcher.observe(root)
    return () => {
      on = false
      cancelAnimationFrame(frame)
      watcher.disconnect()
    }
  }, [])

  return (
    <section ref={section} id="career" className="career" aria-labelledby="career-title">
      <h2 id="career-title">Career</h2>
      <ol>
        {STEPS.map((step) => (
          <li key={step.company} data-step="" style={{ height: `${step.height * 100}%` }}>
            <h3>{step.company}</h3>
            <p>{step.role}</p>
          </li>
        ))}
      </ol>
      <canvas ref={canvas} aria-hidden="true" />
    </section>
  )
}
