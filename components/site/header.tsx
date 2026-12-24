'use client'

import { useEffect, useRef } from 'react'
import { DAYPARTS, useDaypart } from '@/lib/daypart'
import { STAGES } from '@/lib/night'

/** The navigation is a hypnogram of the page: each section sits at the depth of its sleep stage. */
const SECTIONS = [
  { id: 'sleeptcn', label: 'SleepTCN', level: 4, color: '#1E3C84' },
  { id: 'nli', label: 'NLI', level: 1, color: '#B83A76' },
  { id: 'career', label: 'Career', level: 3, color: '#4A90D9' },
  { id: 'work', label: 'More work', level: 4, color: '#1E3C84' },
  { id: 'about', label: 'About', level: 2, color: '#A3CDEB' },
]

export function Header() {
  const nav = useRef<HTMLElement>(null)
  const head = useRef<HTMLSpanElement>(null)
  const { level, color } = STAGES[DAYPARTS[useDaypart()].stage]
  const items = [...SECTIONS, { id: 'contact', label: 'Contact', level, color }]

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const links = Array.from(nav.current!.querySelectorAll('a'))
      const line = 64 + window.innerHeight * 0.3
      let x = 0
      let active = -1
      const levels = [0, ...SECTIONS.map((n) => n.level), level]
      const ids = [...SECTIONS.map((n) => n.id), 'contact']
      ids.forEach((id, i) => {
        const box = document.getElementById(id)?.getBoundingClientRect()
        if (!box || box.top > line) return
        active = i
        x = links[i].offsetLeft + links[i].offsetWidth * Math.min(1, (line - box.top) / box.height)
      })
      const end = document.documentElement.scrollHeight - window.innerHeight
      if (window.scrollY >= end - 2) {
        active = ids.length - 1
        x = nav.current!.offsetWidth
      }
      links.forEach((a, i) => (i === active ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')))
      head.current!.style.transform = `translate(${x}px, ${levels[active + 1] * (active < 0 ? 0 : 6)}px)`
    }
    const ask = () => (frame ||= requestAnimationFrame(update))
    update()
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', ask)
      window.removeEventListener('resize', ask)
    }
  }, [level])

  return (
    <header className="site-header">
      <a href="#top" className="brand">
        <span className="brand-long">Ngô Nhật Quân</span>
        <span className="brand-short">Quân</span>
      </a>
      <nav ref={nav} aria-label="Sections">
        {items.map((item, i) => {
          const before = items[i - 1]?.level ?? 0
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              style={{ '--level': item.level, '--rise': Math.min(before, item.level), '--drop': Math.abs(before - item.level), '--bar': item.color } as React.CSSProperties}
            >
              {item.id === 'work' ? (
                <>
                  <span className="nav-long">More </span>
                  <span className="nav-work">work</span>
                </>
              ) : (
                item.label
              )}
            </a>
          )
        })}
        <span ref={head} className="playhead" aria-hidden="true" />
      </nav>
    </header>
  )
}
