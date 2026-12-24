'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MODELS, PAIRS, RELATIONS, relationLabel, type Relation } from '@/lib/nli'

const bare = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}%]/gu, '')

/** Pairs each word of B with the nearest unused copy in A: the overlap a shortcut-taking model leans on. */
function shared(a: string[], b: string[]) {
  const used = new Set<number>()
  const links: [number, number][] = []
  b.forEach((word, j) => {
    const key = bare(word)
    if (!key) return
    let best = -1
    a.forEach((other, i) => {
      if (used.has(i) || bare(other) !== key) return
      if (best < 0 || Math.abs(i - j) < Math.abs(best - j)) best = i
    })
    if (best < 0) return
    used.add(best)
    links.push([best, j])
  })
  return links
}

const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function TrapGame() {
  const [at, setAt] = useState(0)
  const [picks, setPicks] = useState<Relation[]>([])
  const [ribbons, setRibbons] = useState<string[]>([])
  const stage = useRef<HTMLDivElement>(null)
  const group = useRef<HTMLDivElement>(null)
  const next = useRef<HTMLButtonElement>(null)

  const pair = PAIRS[at]
  const pick = picks[at]
  const over = picks.length === PAIRS.length
  const a = pair.a.split(' ')
  const b = pair.b.split(' ')
  const links = shared(a, b)
  const inA = new Set(links.map(([i]) => i))
  const inB = new Set(links.map(([, j]) => j))

  const measure = useCallback(() => {
    const root = stage.current!
    const origin = root.getBoundingClientRect()
    const spot = (side: string, i: number, edge: 'top' | 'bottom') => {
      const r = root.querySelector(`[data-${side}="${i}"]`)!.getBoundingClientRect()
      return [r.left + r.width / 2 - origin.left, r[edge] - origin.top]
    }
    setRibbons(
      shared(PAIRS[at].a.split(' '), PAIRS[at].b.split(' ')).map(([i, j]) => {
        const [x0, y0] = spot('a', i, 'bottom')
        const [x1, y1] = spot('b', j, 'top')
        const bend = (y1 - y0) * 0.5
        return `M${x0.toFixed(1)} ${y0.toFixed(1)}C${x0.toFixed(1)} ${(y0 + bend).toFixed(1)} ${x1.toFixed(1)} ${(y1 - bend).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`
      }),
    )
  }, [at])

  useIsoLayout(() => {
    measure()
    const sizes = new ResizeObserver(measure)
    sizes.observe(stage.current!)
    document.fonts.ready.then(measure)
    return () => sizes.disconnect()
  }, [measure])

  const answer = (relation: Relation) => {
    if (pick) return
    setPicks([...picks, relation])
    requestAnimationFrame(() => next.current?.focus({ preventScroll: true }))
  }
  const turn = (to: number) => {
    if (to === 0) setPicks([])
    setAt(to)
    requestAnimationFrame(() => {
      group.current?.querySelector('button')?.focus({ preventScroll: true })
      if (stage.current!.getBoundingClientRect().top < 64) stage.current!.scrollIntoView({ block: 'start' })
    })
  }
  const score = (of: (i: number) => Relation) => picks.filter((_, i) => of(i) === PAIRS[i].gold).length
  const mine = score((i) => picks[i])

  return (
    <div className="game">
      <div ref={stage} key={at} className="game-pair" data-answered={pick ? '' : undefined}>
        <svg aria-hidden="true">
          {pick && ribbons.map((d, i) => <path key={i} d={d} pathLength={1} style={{ animationDelay: `${i * 55}ms` }} />)}
        </svg>
        <blockquote>
          <p lang="vi">
            {a.map((word, i) => (
              <span key={i}>
                <span data-a={i} className={inA.has(i) ? 'shared' : undefined}>
                  {word}
                </span>{' '}
              </span>
            ))}
          </p>
          <footer>{pair.aEn}</footer>
        </blockquote>
        <blockquote className="game-b">
          <p lang="vi">
            {b.map((word, i) => (
              <span key={i}>
                <span data-b={i} className={inB.has(i) ? 'shared' : undefined}>
                  {word}
                </span>{' '}
              </span>
            ))}
          </p>
          <footer>{pair.bEn}</footer>
        </blockquote>
      </div>

      <div className="game-ask">
        <p>If the first sentence is true, what about the second?</p>
        <div ref={group} role="group" aria-label="Your answer">
          {RELATIONS.map((r) => (
            <button
              key={r.key}
              type="button"
              className="button"
              disabled={!!pick}
              data-state={pick ? (r.key === pair.gold ? 'right' : r.key === pick ? 'wrong' : 'idle') : undefined}
              onClick={() => answer(r.key)}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="game-result" aria-live="polite">
        {pick ? (
          <>
            <p className="game-why">
              <strong>{pick === pair.gold ? 'Correct.' : `The answer is “${relationLabel(pair.gold)}”.`}</strong> {pair.why}
            </p>
            <ul key={at}>
              {MODELS.map((model, i) => (
                <li key={model} data-right={pair.answers[i] === pair.gold ? '' : undefined} style={{ animationDelay: `${350 + i * 90}ms` }}>
                  <b>{model}</b>
                  <span>{relationLabel(pair.answers[i])}</span>
                  <small>{pair.answers[i] === pair.gold ? 'right' : 'wrong'}</small>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="game-wait">Six models have already answered. You’ll see their answers after yours.</p>
        )}
      </div>

      <div className="game-foot">
        <p>
          Pair {at + 1} of {PAIRS.length}
          {picks.length > 0 && (
            <>
              . You {mine}
              {MODELS.map((m, k) => `, ${m} ${score((i) => PAIRS[i].answers[k])}`).join('')}
            </>
          )}
        </p>
        {pick &&
          (over && at === PAIRS.length - 1 ? (
            <button
              ref={next}
              type="button"
              className="button solid"
              onClick={() => turn(0)}
            >
              Play again
            </button>
          ) : (
            <button ref={next} type="button" className="button solid" onClick={() => turn(at + 1)}>
              Next pair
            </button>
          ))}
      </div>
    </div>
  )
}
