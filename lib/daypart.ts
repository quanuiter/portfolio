import { useSyncExternalStore } from 'react'

const ASK = 'If you have a research problem, a job or a strange dataset, write to me.'

/** How the page ends at the visitor's own time of day. `stage` indexes STAGES and sets colour, EEG and depth in the nav. */
export const DAYPARTS = {
  morning: { stage: 0, greeting: 'Good morning', text: `You made it through the night. ${ASK}` },
  afternoon: { stage: 2, greeting: 'Good afternoon', text: `You slept past noon. ${ASK}` },
  evening: { stage: 4, greeting: 'Good evening', text: `You fit in a whole night before bedtime. ${ASK}` },
  night: {
    stage: 3,
    greeting: 'Good night',
    text: 'That was the practice run. Before the real one, if you have a research problem, a job or a strange dataset, write to me.',
  },
} as const

export type Daypart = keyof typeof DAYPARTS

export function daypartAt(hour: number): Daypart {
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 18) return 'afternoon'
  if (hour >= 18 && hour < 22) return 'evening'
  return 'night'
}

function subscribe(change: () => void) {
  const timer = setInterval(change, 60_000)
  document.addEventListener('visibilitychange', change)
  return () => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', change)
  }
}

/** The visitor's part of the day. The static HTML says morning, the browser corrects it on load. */
export const useDaypart = () =>
  useSyncExternalStore<Daypart>(
    subscribe,
    () => daypartAt(new Date().getHours()),
    () => 'morning',
  )
