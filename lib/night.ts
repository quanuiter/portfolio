import data from './data/night.json'

/** Sleep stages in the label order used by SleepTCN: 0 W, 1 N1, 2 N2, 3 N3, 4 REM. */
export const STAGES = [
  { code: 'W', name: 'Awake', color: '#F2B13B', onColor: '#121A3A', width: 78, level: 0, look: 'Eyes open, fast activity. Eyes closed, an 8 to 13 Hz alpha rhythm.' },
  { code: 'N1', name: 'N1', color: '#A3CDEB', onColor: '#121A3A', width: 90, level: 2, look: 'Alpha fades. Low, mixed waves, mostly 4 to 7 Hz. The stage human scorers agree on least.' },
  { code: 'N2', name: 'N2', color: '#4A90D9', onColor: '#121A3A', width: 100, level: 3, look: 'K-complexes and sleep spindles, short bursts at about 11 to 16 Hz.' },
  { code: 'N3', name: 'N3', color: '#1E3C84', onColor: '#FFFFFF', width: 125, level: 4, look: 'Deep sleep. Slow waves at 0.5 to 2 Hz, the tallest of the night.' },
  { code: 'REM', name: 'REM', color: '#B83A76', onColor: '#FFFFFF', width: 88, level: 1, look: 'Dreaming. The trace drops low again and looks a lot like N1.' },
] as const

export const INK = '#121A3A'
export const PAGE = '#F5F7FC'
export const HOT = '#E8431F'
export const LEVEL_ORDER = [0, 4, 1, 2, 3]

const RATE = 100
const SEAM = 50

const digits = (s: string) => Uint8Array.from(s, (c) => c.charCodeAt(0) - 48)
export type Run = { stage: number; from: number; to: number }
export function runsOf(labels: Uint8Array): Run[] {
  const runs: Run[] = []
  for (let i = 0; i < labels.length; i++) {
    const last = runs[runs.length - 1]
    if (last && last.stage === labels[i]) last.to = i + 1
    else runs.push({ stage: labels[i], from: i, to: i + 1 })
  }
  return runs
}

export const EPOCHS: number[][] = data.epochs
export const RAW: number[] = data.raw
export const RECORD = data.record
export const POSITIONS: number[] = data.positions
export const ENVELOPE: number[] = data.envelope
export const NIGHT = digits(data.night)
export const MEDIAN = {
  record: data.median.record,
  expert: digits(data.median.expert),
  sleeptcn: digits(data.median.sleeptcn),
  baseline: digits(data.median.baseline),
}

/** Microvolts at `seconds` into a stage's epoch, looping without a jump at the seam. */
export function sample(stage: number, seconds: number) {
  const e = EPOCHS[stage]
  const loop = e.length - SEAM
  const x = (((seconds * RATE) % loop) + loop) % loop
  const i = Math.floor(x)
  const f = x - i
  const at = (k: number) => {
    const n = k % loop
    return n < SEAM ? (e[n] * n + e[n + loop] * (SEAM - n)) / SEAM : e[n]
  }
  return at(i) * (1 - f) + at(i + 1) * f
}

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
export function mixColor(a: string, b: string, t: number) {
  const x = rgb(a)
  const y = rgb(b)
  return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], t))).join(',')})`
}

/** Matches the canvas backing store to its CSS box. Returns the size in CSS pixels. */
export function fitCanvas(canvas: HTMLCanvasElement) {
  const ratio = Math.min(2, window.devicePixelRatio || 1)
  const w = canvas.clientWidth
  const h = canvas.clientHeight
  if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
  }
  const ctx = canvas.getContext('2d')!
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  return { ctx, w, h }
}

export const prefersCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
