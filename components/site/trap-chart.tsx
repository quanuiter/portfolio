'use client'

import { useEffect, useRef, useState } from 'react'
import { ACCURACY, CHANCE } from '@/lib/nli'
import { clamp, ease, mix, prefersCalm } from '@/lib/night'

const TOP = 85
const BOTTOM = 15

/** Pushes labels apart so none is closer than `gap`, keeping their order. */
function spread(values: number[], gap: number) {
  const order = values.map((v, i) => [v, i]).sort((x, y) => x[0] - y[0])
  const ys = order.map(([v]) => v)
  for (let pass = 0; pass < 60; pass++)
    for (let i = 1; i < ys.length; i++) {
      const short = gap - (ys[i] - ys[i - 1])
      if (short > 0) {
        ys[i] += short / 2
        ys[i - 1] -= short / 2
      }
    }
  const out: number[] = []
  order.forEach(([, i], k) => (out[i] = ys[k]))
  return out
}

/** Every model's accuracy on ordinary pairs, dropping to its accuracy on trap pairs as you scroll. */
export function TrapChart() {
  const root = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 900, h: 560 })
  const [p, setP] = useState(1)

  useEffect(() => {
    const node = root.current!
    let frame = 0
    const update = () => {
      frame = 0
      const r = node.getBoundingClientRect()
      const view = window.innerHeight
      setP(prefersCalm() ? 1 : clamp((view * 0.78 - r.top) / (view * 0.62)))
    }
    const ask = () => (frame ||= requestAnimationFrame(update))
    const sizes = new ResizeObserver(() => {
      setSize({ w: node.clientWidth, h: node.clientHeight })
      ask()
    })
    sizes.observe(node)
    window.addEventListener('scroll', ask, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      window.removeEventListener('scroll', ask)
    }
  }, [])

  const { w, h } = size
  const small = w < 620
  const y = (v: number) => mix(28, h - 20, (TOP - v) / (TOP - BOTTOM))
  const x0 = small ? 126 : 190
  const x1 = w - (small ? 126 : 190)
  const gap = ((small ? 18 : 25) / (h - 48)) * (TOP - BOTTOM)
  const from = spread(ACCURACY.map((a) => a.plain), gap)
  const to = spread(ACCURACY.map((a) => a.trap), gap)

  return (
    <figure className="fall">
      <div className="fall-heads" aria-hidden="true">
        <span>Ordinary pairs</span>
        <span>Trap pairs</span>
      </div>
      <div ref={root} className="fall-plot">
        <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={ACCURACY.map((a) => `${a.model}: ${a.plain}% on ordinary pairs, ${a.trap}% on trap pairs`).join('. ')}>
          <rect x={0} y={y(CHANCE)} width={w} height={h - y(CHANCE)} className="fall-under" />
          <text x={w / 2} y={h - 34} textAnchor="middle" className="fall-chance">
            {small ? 'worse than guessing' : 'below 33.3%: worse than guessing'}
          </text>
          {ACCURACY.map((a, i) => {
            const t = ease(clamp(p * 1.7 - i * 0.12))
            const drop = t * t
            const cx = mix(x0, x1, t)
            const cy = mix(y(a.plain), y(a.trap), drop)
            const trail = Array.from({ length: 25 }, (_, k) => {
              const s = (k / 24) * t
              return `${k ? 'L' : 'M'}${mix(x0, x1, s).toFixed(1)} ${mix(y(a.plain), y(a.trap), s * s).toFixed(1)}`
            }).join('')
            const name = small ? a.model.replace('-7B', '') : a.model
            const me = a.model === 'PhoBERT'
            return (
              <g key={a.model} className={me ? 'fall-key' : undefined}>
                <path d={`M${x0 - 16} ${y(from[i])}L${x0} ${y(a.plain)}`} className="fall-lead" />
                <path d={trail} className="fall-line" />
                <circle cx={cx} cy={cy} r={small ? 5 : 7} />
                <text x={x0 - 22} y={y(from[i])} dy="0.35em" textAnchor="end">
                  {name} <tspan className="fall-value">{a.plain.toFixed(1)}</tspan>
                </text>
                <g style={{ opacity: clamp(t * 8 - 7) }}>
                  <path d={`M${x1 + 16} ${y(to[i])}L${x1} ${y(a.trap)}`} className="fall-lead" />
                  <text x={x1 + 22} y={y(to[i])} dy="0.35em">
                    <tspan className="fall-value">{a.trap.toFixed(1)}</tspan> {name}
                  </text>
                </g>
              </g>
            )
          })}
        </svg>
      </div>
      <figcaption>
        Accuracy in percent on XNLI (ordinary) and ViANLI (traps). TF-IDF, BiLSTM, PhoBERT and XLM-R were trained on ordinary pairs only; mDeBERTa and
        Qwen were used as released.
      </figcaption>
    </figure>
  )
}
