'use client'

import { useEffect, useRef, useState } from 'react'
import { INK, fitCanvas, prefersCalm, sample } from '@/lib/night'

const EMAIL = 'ngonhatquan27@gmail.com'

export function Contact() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const node = canvas.current!
    let frame = 0
    let on = false
    const paint = (now: number) => {
      const { ctx, w, h } = fitCanvas(node)
      const perSecond = Math.max(70, w / 10)
      ctx.clearRect(0, 0, w, h)
      ctx.beginPath()
      for (let x = 0; x <= w; x += 1.5) ctx.lineTo(x, h / 2 - sample(0, now / 625 - (w - x) / perSecond) * (h / 200))
      ctx.strokeStyle = INK
      ctx.lineWidth = 2
      ctx.lineJoin = 'round'
      ctx.stroke()
      if (on) frame = requestAnimationFrame(paint)
    }
    if (prefersCalm()) {
      const sizes = new ResizeObserver(() => paint(20000))
      sizes.observe(node)
      return () => sizes.disconnect()
    }
    const seen = new IntersectionObserver(([entry]) => {
      on = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (on) frame = requestAnimationFrame(paint)
    })
    seen.observe(node)
    return () => {
      on = false
      cancelAnimationFrame(frame)
      seen.disconnect()
    }
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">Good morning</h2>
        <p className="lead">You made it through the night. If you have a research problem, a job or a strange dataset, write to me.</p>
        <p className="mail">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <p className="links">
          <button type="button" className="button solid" onClick={copy}>
            {copied ? 'Email copied' : 'Copy email'}
          </button>
          <a className="button" href="tel:+84348214118">
            +84 34 821 4118
          </a>
          <a className="button" href="https://github.com/quanuiter">
            GitHub
          </a>
        </p>
      </div>
      <canvas ref={canvas} aria-hidden="true" />
    </section>
  )
}
